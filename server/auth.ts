import crypto from 'node:crypto';
import bcrypt from 'bcryptjs';
import type { NextFunction, Request, Response } from 'express';
import { getSheetsConfigStatus, readSettingValue, upsertSettingValue } from './googleSheets.ts';

const EPHEMERAL_SECRET = crypto.randomBytes(32).toString('hex');
export const SESSION_COOKIE_NAME = 'ahf_admin_session';
const SESSION_TTL_MS = 8 * 60 * 60 * 1000; // 8 hours

// In-memory claimed fallback hash ONLY when ADMIN_PASSWORD_HASH env var is unset
let memoryAdminEmail: string | null = null;
let memoryAdminHash: string | null = null;

function getAuthSecret(): string {
  return process.env.AUTH_SECRET?.trim() || EPHEMERAL_SECRET;
}

export async function getAdminSetupState(): Promise<{
  envConfigured: boolean;
  claimed: boolean;
  adminEmailHint: string;
}> {
  const envHash = (process.env.ADMIN_PASSWORD_HASH || '').trim();
  const envEmail = (process.env.ADMIN_EMAIL || '').trim();
  if (envHash && envEmail) {
    return {
      envConfigured: true,
      claimed: true,
      adminEmailHint: maskEmail(envEmail),
    };
  }

  if (memoryAdminHash && memoryAdminEmail) {
    return {
      envConfigured: false,
      claimed: true,
      adminEmailHint: maskEmail(memoryAdminEmail),
    };
  }

  if (getSheetsConfigStatus().configured) {
    const sheetHash = await readSettingValue('_admin_password_hash');
    const sheetEmail = await readSettingValue('_admin_email');
    if (sheetHash && sheetEmail) {
      memoryAdminHash = sheetHash;
      memoryAdminEmail = sheetEmail;
      return {
        envConfigured: false,
        claimed: true,
        adminEmailHint: maskEmail(sheetEmail),
      };
    }
  }

  return {
    envConfigured: false,
    claimed: false,
    adminEmailHint: '',
  };
}

function maskEmail(email: string): string {
  const [local, domain] = email.split('@');
  if (!domain) return '***';
  const prefix = local.slice(0, Math.min(2, local.length));
  return `${prefix}***@${domain}`;
}

export async function claimFirstRunAdmin(
  email: string,
  password: string
): Promise<{ ok: boolean; error?: string }> {
  const state = await getAdminSetupState();
  if (state.envConfigured) {
    return { ok: false, error: 'Administrator credentials are already configured via environment variables.' };
  }
  if (state.claimed) {
    return { ok: false, error: 'An administrator account has already been initialized. Please sign in.' };
  }

  const normalizedEmail = email.trim().toLowerCase();
  const hash = await bcrypt.hash(password, 12);
  memoryAdminEmail = normalizedEmail;
  memoryAdminHash = hash;

  if (getSheetsConfigStatus().configured) {
    try {
      await upsertSettingValue('_admin_email', normalizedEmail);
      await upsertSettingValue('_admin_password_hash', hash);
    } catch {
      // Keeps in-memory claim active even if sheet write fails transiently
    }
  }

  return { ok: true };
}

export async function verifyAdminCredentials(
  email: string,
  password: string
): Promise<{ ok: boolean; adminEmail?: string }> {
  const normalized = email.trim().toLowerCase();
  const envHash = (process.env.ADMIN_PASSWORD_HASH || '').trim();
  const envEmail = (process.env.ADMIN_EMAIL || '').trim().toLowerCase();

  if (envHash && envEmail) {
    if (normalized !== envEmail) {
      // Perform dummy compare to avoid timing hints
      await bcrypt.compare(password, '$2a$12$CwTycUXWue0Thq9StjUM0uJ8lR6l6sE8G7K3mX0Q9V5rH4t2N1z6e');
      return { ok: false };
    }
    const valid = await bcrypt.compare(password, envHash);
    return valid ? { ok: true, adminEmail: envEmail } : { ok: false };
  }

  const state = await getAdminSetupState();
  if (!state.claimed || !memoryAdminHash || !memoryAdminEmail) {
    return { ok: false };
  }

  if (normalized !== memoryAdminEmail) {
    await bcrypt.compare(password, '$2a$12$CwTycUXWue0Thq9StjUM0uJ8lR6l6sE8G7K3mX0Q9V5rH4t2N1z6e');
    return { ok: false };
  }

  const valid = await bcrypt.compare(password, memoryAdminHash);
  return valid ? { ok: true, adminEmail: memoryAdminEmail } : { ok: false };
}

interface SessionPayload {
  email: string;
  iat: number;
  exp: number;
  jti: string;
}

function signPayload(payloadB64: string): string {
  return crypto
    .createHmac('sha256', getAuthSecret())
    .update(payloadB64)
    .digest('base64url');
}

export function createSessionToken(email: string): string {
  const now = Date.now();
  const payload: SessionPayload = {
    email,
    iat: now,
    exp: now + SESSION_TTL_MS,
    jti: crypto.randomUUID(),
  };
  const payloadB64 = Buffer.from(JSON.stringify(payload)).toString('base64url');
  const sig = signPayload(payloadB64);
  return `${payloadB64}.${sig}`;
}

export function verifySessionToken(token: string | undefined): SessionPayload | null {
  if (!token || !token.includes('.')) return null;
  const parts = token.split('.');
  if (parts.length !== 2) return null;
  const [payloadB64, providedSig] = parts;
  const expectedSig = signPayload(payloadB64);

  const a = Buffer.from(providedSig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return null;
  }

  try {
    const payload = JSON.parse(
      Buffer.from(payloadB64, 'base64url').toString('utf8')
    ) as SessionPayload;
    if (!payload.email || typeof payload.exp !== 'number' || payload.exp < Date.now()) {
      return null;
    }
    return payload;
  } catch {
    return null;
  }
}

export function emitSessionCookie(res: Response, token: string): void {
  const maxAgeSec = Math.floor(SESSION_TTL_MS / 1000);
  res.setHeader(
    'Set-Cookie',
    `${SESSION_COOKIE_NAME}=${encodeURIComponent(
      token
    )}; Path=/; HttpOnly; Secure; SameSite=None; Partitioned; Max-Age=${maxAgeSec}`
  );
}

export function clearSessionCookie(res: Response): void {
  res.setHeader(
    'Set-Cookie',
    `${SESSION_COOKIE_NAME}=; Path=/; HttpOnly; Secure; SameSite=None; Partitioned; Max-Age=0`
  );
}

export function extractRequestToken(req: Request): string | undefined {
  const authHeader = req.headers.authorization;
  if (authHeader && authHeader.startsWith('Bearer ')) {
    return authHeader.slice(7).trim();
  }
  const cookies = (req as Request & { cookies?: Record<string, string> }).cookies;
  if (cookies && cookies[SESSION_COOKIE_NAME]) {
    return cookies[SESSION_COOKIE_NAME];
  }
  return undefined;
}

export interface AuthedRequest extends Request {
  adminEmail?: string;
}

export function verifyCsrfOrigin(req: Request): boolean {
  const method = req.method.toUpperCase();
  if (['GET', 'HEAD', 'OPTIONS'].includes(method)) return true;

  // Custom request header provides strong CSRF protection for XHR/fetch
  if (req.headers['x-requested-with'] === 'XMLHttpRequest') {
    return true;
  }

  const origin = req.headers.origin;
  const host = (req.headers['x-forwarded-host'] || req.headers.host || '').toString();
  if (!origin || !host) return false;
  try {
    const parsedOrigin = new URL(origin);
    return parsedOrigin.host === host.split(',')[0].trim();
  } catch {
    return false;
  }
}

export function requireAdmin(req: AuthedRequest, res: Response, next: NextFunction): void {
  if (!verifyCsrfOrigin(req)) {
    res.status(403).json({ ok: false, error: 'Invalid request origin.' });
    return;
  }
  const token = extractRequestToken(req);
  const payload = verifySessionToken(token);
  if (!payload) {
    res.status(401).json({ ok: false, error: 'Administrator sign-in required.' });
    return;
  }
  req.adminEmail = payload.email;
  next();
}

// Simple sliding-window in-memory rate limiter
const rateBuckets = new Map<string, number[]>();

export function createRateLimiter(options: {
  windowMs: number;
  maxRequests: number;
  keyPrefix: string;
}) {
  return (req: Request, res: Response, next: NextFunction): void => {
    const forwarded = (req.headers['x-forwarded-for'] || '').toString();
    const ip = forwarded.split(',')[0].trim() || req.socket.remoteAddress || 'unknown';
    const key = `${options.keyPrefix}:${ip}`;
    const now = Date.now();
    const history = (rateBuckets.get(key) || []).filter((t) => now - t < options.windowMs);

    if (history.length >= options.maxRequests) {
      res.status(429).json({
        ok: false,
        error: 'Too many requests. Please wait a few minutes before trying again.',
      });
      return;
    }

    history.push(now);
    rateBuckets.set(key, history);
    next();
  };
}
