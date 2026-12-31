import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import cookieParser from 'cookie-parser';
import dotenv from 'dotenv';
import express, { type Request, type Response } from 'express';
import { z } from 'zod';
import {
  INITIAL_ARTICLES,
  INITIAL_CONTENT,
  INITIAL_FAQS,
  INITIAL_GALLERY,
  INITIAL_PACKAGES,
  INITIAL_SETTINGS,
  INITIAL_TESTIMONIALS,
} from './shared/seedData.ts';
import type {
  AdminDashboardPayload,
  BookingEnquiry,
  PublicSitePayload,
  SiteSettings,
  TravelPackage,
} from './shared/types.ts';
import {
  claimFirstRunAdmin,
  clearSessionCookie,
  createRateLimiter,
  createSessionToken,
  emitSessionCookie,
  extractRequestToken,
  getAdminSetupState,
  requireAdmin,
  verifyAdminCredentials,
  verifyCsrfOrigin,
  verifySessionToken,
  type AuthedRequest,
} from './server/auth.ts';
import {
  SHEET_TABS,
  bookingsToCsv,
  createBookingInSheets,
  createPackageInSheets,
  deleteBookingInSheets,
  deleteEntityInSheets,
  deletePackageInSheets,
  getSheetsConfigStatus,
  initializeAndSeedSheets,
  loadAllDataFromSheets,
  saveSettingsInSheets,
  updateBookingInSheets,
  updatePackageInSheets,
  upsertEntityInSheets,
} from './server/googleSheets.ts';

dotenv.config();

const app = express();
app.set('trust proxy', 1);
app.disable('x-powered-by');
app.use(express.json({ limit: '1mb' }));
app.use(cookieParser());

// Basic security headers (avoid X-Frame-Options so AI Studio preview iframe works)
app.use((_req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  next();
});

const loginLimiter = createRateLimiter({
  windowMs: 15 * 60 * 1000,
  maxRequests: 10,
  keyPrefix: 'admin-login',
});

const enquiryLimiter = createRateLimiter({
  windowMs: 10 * 60 * 1000,
  maxRequests: 15,
  keyPrefix: 'public-enquiry',
});

const BookingSchema = z.object({
  enquiryType: z.enum(['umrah', 'hajj', 'hajj_waitlist', 'contact']).default('umrah'),
  fullName: z.string().trim().min(2).max(140),
  phone: z.string().trim().min(6).max(40),
  whatsapp: z.string().trim().max(40).optional().default(''),
  email: z.string().trim().email().max(160).or(z.literal('')).default(''),
  nationality: z.string().trim().max(80).optional().default(''),
  residence: z.string().trim().max(120).optional().default(''),
  packageId: z.string().trim().max(120).optional().default(''),
  packageTitle: z.string().trim().max(180).optional().default(''),
  preferredPeriod: z.string().trim().max(120).optional().default(''),
  totalPilgrims: z.coerce.number().int().min(1).max(100).default(1),
  adults: z.coerce.number().int().min(1).max(100).default(1),
  children: z.coerce.number().int().min(0).max(50).default(0),
  accommodationRequest: z.string().trim().max(500).optional().default(''),
  additionalRequests: z.string().trim().max(1500).optional().default(''),
  consentGiven: z.boolean().refine((v) => v === true, {
    message: 'Please confirm consent to be contacted.',
  }),
  // Spam honeypot field — must stay empty
  company_website: z.string().max(0).optional().default(''),
});

const PackageSchema = z.object({
  id: z.string().trim().min(1).max(120).optional(),
  slug: z.string().trim().min(2).max(140),
  type: z.enum(['umrah', 'hajj']),
  titleEn: z.string().trim().min(2).max(180),
  titleAr: z.string().trim().min(1).max(180),
  travelPeriodEn: z.string().trim().max(120),
  travelPeriodAr: z.string().trim().max(120),
  priceNgn: z.number().nonnegative().nullable(),
  priceNoteEn: z.string().trim().max(240),
  priceNoteAr: z.string().trim().max(240),
  summaryEn: z.string().trim().max(1500),
  summaryAr: z.string().trim().max(1500),
  inclusionsEn: z.array(z.string().trim().max(240)).max(30),
  inclusionsAr: z.array(z.string().trim().max(240)).max(30),
  imageUrl: z.string().trim().max(600),
  status: z.enum(['active', 'needs_verification', 'sold_out', 'unpublished', 'archived']),
  featured: z.boolean(),
  needsConfirmationLabel: z.boolean(),
  departureDate: z.string().trim().max(40),
});

function safeHttpOrRelativeUrl(url: string): boolean {
  if (!url) return true;
  if (url.startsWith('/')) return true;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function generateBookingReference(): string {
  const random = crypto.randomBytes(3).toString('hex').toUpperCase();
  const year = new Date().getFullYear().toString().slice(-2);
  return `AHF-${year}${random}`;
}

async function getPublicPayload(): Promise<PublicSitePayload> {
  const config = getSheetsConfigStatus();
  if (config.configured) {
    try {
      const data = await loadAllDataFromSheets();
      return {
        settings: data.settings,
        packages: data.packages.filter((p) => p.status === 'active' || p.status === 'sold_out'),
        testimonials: data.testimonials.filter((t) => t.published),
        faqs: data.faqs.filter((f) => f.published),
        gallery: data.gallery.filter((g) => g.published),
        articles: data.articles.filter((a) => a.published),
        content: data.content,
        storageConfigured: true,
        storageMode: data.missingTabs.length === 0 ? 'google_sheets' : 'reference_seed',
      };
    } catch (err) {
      console.error('Failed to read from Google Sheets:', err instanceof Error ? err.message : err);
    }
  }

  return {
    settings: INITIAL_SETTINGS,
    packages: INITIAL_PACKAGES.filter((p) => p.status === 'active' || p.status === 'sold_out'),
    testimonials: INITIAL_TESTIMONIALS.filter((t) => t.published),
    faqs: INITIAL_FAQS.filter((f) => f.published),
    gallery: INITIAL_GALLERY.filter((g) => g.published),
    articles: INITIAL_ARTICLES.filter((a) => a.published),
    content: INITIAL_CONTENT,
    storageConfigured: config.configured,
    storageMode: 'reference_seed',
  };
}

// SEO endpoints
app.get('/robots.txt', (req: Request, res: Response) => {
  const baseUrl = (
    process.env.APP_URL ||
    `https://${req.headers['x-forwarded-host'] || req.headers.host || 'alhudaawalfurqaantravels.com.ng'}`
  ).replace(/\/$/, '');
  res.type('text/plain').send(
    `User-agent: *\nAllow: /\nDisallow: /admin/\nDisallow: /api/admin/\nSitemap: ${baseUrl}/sitemap.xml\n`
  );
});

app.get('/sitemap.xml', (req: Request, res: Response) => {
  const baseUrl = (
    process.env.APP_URL ||
    `https://${req.headers['x-forwarded-host'] || req.headers.host || 'alhudaawalfurqaantravels.com.ng'}`
  ).replace(/\/$/, '');
  const routes = [
    '/',
    '/about',
    '/umrah',
    '/hajj',
    '/services',
    '/hajj-guide',
    '/umrah-guide',
    '/resources',
    '/gallery',
    '/faq',
    '/contact',
    '/book',
    '/policies/privacy',
    '/policies/terms',
    '/policies/booking',
    '/policies/cancellation',
  ];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${routes
    .map(
      (r) =>
        `  <url><loc>${baseUrl}${r}</loc><lastmod>${new Date()
          .toISOString()
          .slice(0, 10)}</lastmod></url>`
    )
    .join('\n')}\n</urlset>`;
  res.type('application/xml').send(xml);
});

// Public Data Route
app.get('/api/public/data', async (_req: Request, res: Response) => {
  const payload = await getPublicPayload();
  res.json(payload);
});

// Public Booking & Contact Enquiry Route — Honest Persistence (Never fakes a save!)
app.post('/api/enquiries', enquiryLimiter, async (req: Request, res: Response) => {
  if (!verifyCsrfOrigin(req)) {
    res.status(403).json({ ok: false, error: 'Invalid request origin.' });
    return;
  }

  const parsed = BookingSchema.safeParse(req.body);
  if (!parsed.success) {
    // Check honeypot specifically
    if (req.body?.company_website) {
      res.status(400).json({ ok: false, error: 'Submission rejected.' });
      return;
    }
    res.status(400).json({
      ok: false,
      error: 'Please check your required fields and try again.',
      details: parsed.error.flatten().fieldErrors,
    });
    return;
  }

  const input = parsed.data;
  const reference = generateBookingReference();
  const now = new Date().toISOString();

  const enquiry: BookingEnquiry = {
    id: crypto.randomUUID(),
    reference,
    enquiryType: input.enquiryType,
    fullName: input.fullName,
    phone: input.phone,
    whatsapp: input.whatsapp || input.phone,
    email: input.email,
    nationality: input.nationality,
    residence: input.residence,
    packageId: input.packageId,
    packageTitle: input.packageTitle,
    preferredPeriod: input.preferredPeriod,
    totalPilgrims: input.totalPilgrims,
    adults: input.adults,
    children: input.children,
    accommodationRequest: input.accommodationRequest,
    additionalRequests: input.additionalRequests,
    consentGiven: input.consentGiven,
    status: 'new',
    internalNotes: '',
    createdAt: now,
    updatedAt: now,
  };

  const config = getSheetsConfigStatus();
  if (!config.configured) {
    res.status(503).json({
      ok: false,
      savedTo: null,
      storageConfigured: false,
      reference,
      error:
        'Google Sheets database is not yet connected on this deployment. Your enquiry has not been recorded in the database. Please use the WhatsApp button below with your draft reference to reach our Osogbo office directly.',
    });
    return;
  }

  try {
    await createBookingInSheets(enquiry);
    res.status(201).json({
      ok: true,
      savedTo: 'google_sheets',
      storageConfigured: true,
      reference,
      createdAt: now,
    });
  } catch (err) {
    console.error('Google Sheets booking write failed:', err instanceof Error ? err.message : err);
    res.status(502).json({
      ok: false,
      savedTo: null,
      storageConfigured: true,
      reference,
      error:
        'We could not save your enquiry to our Google Sheets database right now. Your submission was NOT saved. Please contact us on WhatsApp or call +234 816 393 9441.',
    });
  }
});

// Admin Auth Routes
app.get('/api/admin/auth/status', async (req: Request, res: Response) => {
  const setup = await getAdminSetupState();
  const token = extractRequestToken(req);
  const session = verifySessionToken(token);
  res.json({
    authenticated: Boolean(session),
    adminEmail: session?.email || null,
    envConfigured: setup.envConfigured,
    authSecretConfigured: Boolean((process.env.AUTH_SECRET || '').trim()),
    claimed: setup.claimed,
    adminEmailHint: setup.adminEmailHint,
  });
});

app.post('/api/admin/bootstrap', loginLimiter, async (req: Request, res: Response) => {
  if (!verifyCsrfOrigin(req)) {
    res.status(403).json({ ok: false, error: 'Invalid request origin.' });
    return;
  }

  const schema = z.object({
    email: z.string().trim().email().max(160),
    password: z.string().min(10, 'Password must be at least 10 characters.').max(128),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({
      ok: false,
      error: parsed.error.issues[0]?.message || 'Invalid email or password.',
    });
    return;
  }

  const result = await claimFirstRunAdmin(parsed.data.email, parsed.data.password);
  if (!result.ok) {
    res.status(409).json({ ok: false, error: result.error });
    return;
  }

  const token = createSessionToken(parsed.data.email.trim().toLowerCase());
  emitSessionCookie(res, token);
  res.json({
    ok: true,
    adminEmail: parsed.data.email.trim().toLowerCase(),
  });
});

app.post('/api/admin/login', loginLimiter, async (req: Request, res: Response) => {
  if (!verifyCsrfOrigin(req)) {
    res.status(403).json({ ok: false, error: 'Invalid request origin.' });
    return;
  }

  const schema = z.object({
    email: z.string().trim().email().max(160),
    password: z.string().min(1).max(128),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ ok: false, error: 'Please enter a valid email and password.' });
    return;
  }

  const verified = await verifyAdminCredentials(parsed.data.email, parsed.data.password);
  if (!verified.ok || !verified.adminEmail) {
    res.status(401).json({ ok: false, error: 'Invalid administrator credentials.' });
    return;
  }

  const token = createSessionToken(verified.adminEmail);
  emitSessionCookie(res, token);
  res.json({ ok: true, adminEmail: verified.adminEmail });
});

app.post('/api/admin/logout', (_req: Request, res: Response) => {
  clearSessionCookie(res);
  res.json({ ok: true });
});

// Protected Admin Data & Management Routes
app.get('/api/admin/dashboard', requireAdmin, async (_req: AuthedRequest, res: Response) => {
  const config = getSheetsConfigStatus();
  if (!config.configured) {
    const payload: AdminDashboardPayload = {
      settings: INITIAL_SETTINGS,
      packages: INITIAL_PACKAGES.filter((p) => p.status === 'active' || p.status === 'sold_out'),
      allPackages: INITIAL_PACKAGES,
      bookings: [],
      testimonials: INITIAL_TESTIMONIALS,
      faqs: INITIAL_FAQS,
      gallery: INITIAL_GALLERY,
      articles: INITIAL_ARTICLES,
      content: INITIAL_CONTENT,
      storageConfigured: false,
      storageMode: 'reference_seed',
      sheetsStatus: {
        configured: false,
        connected: false,
        spreadsheetIdSet: config.spreadsheetIdSet,
        serviceEmailSet: config.serviceEmailSet,
        privateKeySet: config.privateKeySet,
      },
    };
    res.json(payload);
    return;
  }

  try {
    const data = await loadAllDataFromSheets();
    const payload: AdminDashboardPayload = {
      settings: data.settings,
      packages: data.packages.filter((p) => p.status === 'active' || p.status === 'sold_out'),
      allPackages: data.packages,
      bookings: data.bookings,
      testimonials: data.testimonials,
      faqs: data.faqs,
      gallery: data.gallery,
      articles: data.articles,
      content: data.content,
      storageConfigured: true,
      storageMode: 'google_sheets',
      sheetsStatus: {
        configured: true,
        connected: true,
        spreadsheetIdSet: config.spreadsheetIdSet,
        serviceEmailSet: config.serviceEmailSet,
        privateKeySet: config.privateKeySet,
        missingTabs: data.missingTabs,
      },
    };
    res.json(payload);
  } catch (err) {
    res.status(502).json({
      ok: false,
      error: err instanceof Error ? err.message : 'Unable to connect to Google Sheets.',
    });
  }
});

app.post('/api/admin/sheets/init', requireAdmin, async (_req: AuthedRequest, res: Response) => {
  try {
    const result = await initializeAndSeedSheets();
    res.json({ ok: true, ...result });
  } catch (err) {
    res.status(502).json({
      ok: false,
      error: err instanceof Error ? err.message : 'Google Sheets initialization failed.',
    });
  }
});

// Admin Bookings CRUD + CSV Export
app.get('/api/admin/bookings/export', requireAdmin, async (_req: AuthedRequest, res: Response) => {
  if (!getSheetsConfigStatus().configured) {
    res.status(503).json({ ok: false, error: 'Google Sheets is not connected yet.' });
    return;
  }
  try {
    const data = await loadAllDataFromSheets();
    const csv = bookingsToCsv(data.bookings);
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="ahf-bookings.csv"');
    res.send(csv);
  } catch (err) {
    res.status(502).json({
      ok: false,
      error: err instanceof Error ? err.message : 'Failed to export bookings.',
    });
  }
});

app.patch('/api/admin/bookings/:id', requireAdmin, async (req: AuthedRequest, res: Response) => {
  if (!getSheetsConfigStatus().configured) {
    res.status(503).json({ ok: false, error: 'Google Sheets must be connected to edit bookings.' });
    return;
  }
  const schema = z.object({
    status: z.enum(['new', 'pending', 'contacted', 'confirmed', 'completed', 'cancelled']),
    internalNotes: z.string().max(3000),
  });
  const parsed = schema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ ok: false, error: 'Invalid status or notes.' });
    return;
  }

  try {
    const data = await loadAllDataFromSheets();
    const existing = data.bookings.find((b) => b.id === req.params.id);
    if (!existing) {
      res.status(404).json({ ok: false, error: 'Booking enquiry not found.' });
      return;
    }
    const updated: BookingEnquiry = {
      ...existing,
      status: parsed.data.status,
      internalNotes: parsed.data.internalNotes,
      updatedAt: new Date().toISOString(),
    };
    await updateBookingInSheets(updated);
    res.json({ ok: true, booking: updated });
  } catch (err) {
    res.status(502).json({
      ok: false,
      error: err instanceof Error ? err.message : 'Failed to update booking.',
    });
  }
});

app.delete('/api/admin/bookings/:id', requireAdmin, async (req: AuthedRequest, res: Response) => {
  if (!getSheetsConfigStatus().configured) {
    res.status(503).json({ ok: false, error: 'Google Sheets must be connected to delete bookings.' });
    return;
  }
  try {
    const deleted = await deleteBookingInSheets(req.params.id);
    if (!deleted) {
      res.status(404).json({ ok: false, error: 'Booking enquiry not found.' });
      return;
    }
    res.json({ ok: true });
  } catch (err) {
    res.status(502).json({
      ok: false,
      error: err instanceof Error ? err.message : 'Failed to delete booking.',
    });
  }
});

// Admin Packages CRUD
app.post('/api/admin/packages', requireAdmin, async (req: AuthedRequest, res: Response) => {
  if (!getSheetsConfigStatus().configured) {
    res.status(503).json({ ok: false, error: 'Google Sheets must be connected to save packages.' });
    return;
  }
  const parsed = PackageSchema.safeParse(req.body);
  if (!parsed.success || !safeHttpOrRelativeUrl(parsed.data.imageUrl)) {
    res.status(400).json({ ok: false, error: 'Invalid package data or image URL.' });
    return;
  }
  const pkg: TravelPackage = {
    ...parsed.data,
    id: parsed.data.id || `pkg-${crypto.randomUUID().slice(0, 8)}`,
    updatedAt: new Date().toISOString(),
  };
  try {
    await createPackageInSheets(pkg);
    res.status(201).json({ ok: true, package: pkg });
  } catch (err) {
    res.status(502).json({
      ok: false,
      error: err instanceof Error ? err.message : 'Failed to create package.',
    });
  }
});

app.put('/api/admin/packages/:id', requireAdmin, async (req: AuthedRequest, res: Response) => {
  if (!getSheetsConfigStatus().configured) {
    res.status(503).json({ ok: false, error: 'Google Sheets must be connected to update packages.' });
    return;
  }
  const parsed = PackageSchema.safeParse(req.body);
  if (!parsed.success || !safeHttpOrRelativeUrl(parsed.data.imageUrl)) {
    res.status(400).json({ ok: false, error: 'Invalid package data or image URL.' });
    return;
  }
  const pkg: TravelPackage = {
    ...parsed.data,
    id: req.params.id,
    updatedAt: new Date().toISOString(),
  };
  try {
    const ok = await updatePackageInSheets(pkg);
    if (!ok) {
      await createPackageInSheets(pkg);
    }
    res.json({ ok: true, package: pkg });
  } catch (err) {
    res.status(502).json({
      ok: false,
      error: err instanceof Error ? err.message : 'Failed to update package.',
    });
  }
});

app.delete('/api/admin/packages/:id', requireAdmin, async (req: AuthedRequest, res: Response) => {
  if (!getSheetsConfigStatus().configured) {
    res.status(503).json({ ok: false, error: 'Google Sheets must be connected to delete packages.' });
    return;
  }
  try {
    await deletePackageInSheets(req.params.id);
    res.json({ ok: true });
  } catch (err) {
    res.status(502).json({
      ok: false,
      error: err instanceof Error ? err.message : 'Failed to delete package.',
    });
  }
});

// Generic Admin Content Entity Upsert/Delete (Testimonials, FAQs, Gallery, Articles, WebsiteContent)
const ALLOWED_TABS = new Set(['testimonials', 'faqs', 'gallery', 'articles', 'content']);

app.post('/api/admin/entity/:tab', requireAdmin, async (req: AuthedRequest, res: Response) => {
  const tabKey = req.params.tab;
  if (!ALLOWED_TABS.has(tabKey)) {
    res.status(400).json({ ok: false, error: 'Unknown content collection.' });
    return;
  }
  if (!getSheetsConfigStatus().configured) {
    res.status(503).json({ ok: false, error: 'Google Sheets must be connected to save changes.' });
    return;
  }
  const body = req.body as Record<string, unknown>;
  if (typeof body !== 'object' || !body) {
    res.status(400).json({ ok: false, error: 'Invalid payload.' });
    return;
  }
  if (typeof body.imageUrl === 'string' && !safeHttpOrRelativeUrl(body.imageUrl)) {
    res.status(400).json({ ok: false, error: 'Invalid image URL scheme.' });
    return;
  }
  const id = typeof body.id === 'string' && body.id.trim() ? body.id.trim() : `${tabKey}-${crypto.randomUUID().slice(0, 8)}`;
  const item = { ...body, id, updatedAt: new Date().toISOString() };
  try {
    await upsertEntityInSheets(SHEET_TABS[tabKey as keyof typeof SHEET_TABS], item);
    res.json({ ok: true, item });
  } catch (err) {
    res.status(502).json({
      ok: false,
      error: err instanceof Error ? err.message : 'Failed to save item.',
    });
  }
});

app.delete('/api/admin/entity/:tab/:id', requireAdmin, async (req: AuthedRequest, res: Response) => {
  const tabKey = req.params.tab;
  if (!ALLOWED_TABS.has(tabKey)) {
    res.status(400).json({ ok: false, error: 'Unknown content collection.' });
    return;
  }
  if (!getSheetsConfigStatus().configured) {
    res.status(503).json({ ok: false, error: 'Google Sheets must be connected to delete items.' });
    return;
  }
  try {
    await deleteEntityInSheets(SHEET_TABS[tabKey as keyof typeof SHEET_TABS], req.params.id);
    res.json({ ok: true });
  } catch (err) {
    res.status(502).json({
      ok: false,
      error: err instanceof Error ? err.message : 'Failed to delete item.',
    });
  }
});

// Admin Settings Save
app.put('/api/admin/settings', requireAdmin, async (req: AuthedRequest, res: Response) => {
  if (!getSheetsConfigStatus().configured) {
    res.status(503).json({ ok: false, error: 'Google Sheets must be connected to save settings.' });
    return;
  }
  const incoming = req.body as Partial<SiteSettings>;
  if (incoming.logoUrl && !safeHttpOrRelativeUrl(incoming.logoUrl)) {
    res.status(400).json({ ok: false, error: 'Logo URL must be http(s) or relative.' });
    return;
  }
  const sanitized: SiteSettings = { ...INITIAL_SETTINGS };
  (Object.keys(INITIAL_SETTINGS) as (keyof SiteSettings)[]).forEach((key) => {
    if (key in incoming && incoming[key] !== undefined) {
      (sanitized as unknown as Record<string, unknown>)[key] = incoming[key];
    }
  });
  try {
    await saveSettingsInSheets(sanitized);
    res.json({ ok: true, settings: sanitized });
  } catch (err) {
    res.status(502).json({
      ok: false,
      error: err instanceof Error ? err.message : 'Failed to save settings.',
    });
  }
});

// Mount Vite in dev, static dist/ in production
const PORT = Number(process.env.PORT || 3000);
const isProduction = process.env.NODE_ENV === 'production';

async function start() {
  if (!isProduction) {
    const { createServer } = await import('vite');
    const vite = await createServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    if (fs.existsSync(distDir)) {
      app.use(express.static(distDir));
      app.get('*', (req: Request, res: Response) => {
        if (req.path.startsWith('/api/')) {
          res.status(404).json({ ok: false, error: 'API route not found.' });
          return;
        }
        res.sendFile(path.join(distDir, 'index.html'));
      });
    }
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
