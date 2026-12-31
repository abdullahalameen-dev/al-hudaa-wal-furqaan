import crypto from 'node:crypto';
import type {
  AnnouncementItem,
  BookingEnquiry,
  FAQItem,
  GalleryItem,
  GuideArticle,
  SiteSettings,
  Testimonial,
  TravelPackage,
} from '../shared/types.ts';
import {
  INITIAL_ARTICLES,
  INITIAL_CONTENT,
  INITIAL_FAQS,
  INITIAL_GALLERY,
  INITIAL_PACKAGES,
  INITIAL_SETTINGS,
  INITIAL_TESTIMONIALS,
} from '../shared/seedData.ts';

export const SHEET_TABS = {
  bookings: 'Bookings',
  packages: 'Packages',
  content: 'WebsiteContent',
  testimonials: 'Testimonials',
  gallery: 'Gallery',
  faqs: 'FAQs',
  articles: 'Articles',
  settings: 'Settings',
} as const;

type SheetTabName = (typeof SHEET_TABS)[keyof typeof SHEET_TABS];

const TAB_HEADERS: Record<SheetTabName, string[]> = {
  Bookings: [
    'id',
    'reference',
    'enquiryType',
    'fullName',
    'phone',
    'whatsapp',
    'email',
    'nationality',
    'residence',
    'packageId',
    'packageTitle',
    'preferredPeriod',
    'totalPilgrims',
    'adults',
    'children',
    'accommodationRequest',
    'additionalRequests',
    'consentGiven',
    'status',
    'internalNotes',
    'createdAt',
    'updatedAt',
  ],
  Packages: [
    'id',
    'slug',
    'type',
    'titleEn',
    'titleAr',
    'travelPeriodEn',
    'travelPeriodAr',
    'priceNgn',
    'priceNoteEn',
    'priceNoteAr',
    'summaryEn',
    'summaryAr',
    'inclusionsEn',
    'inclusionsAr',
    'imageUrl',
    'status',
    'featured',
    'needsConfirmationLabel',
    'departureDate',
    'updatedAt',
  ],
  WebsiteContent: ['id', 'key', 'textEn', 'textAr', 'updatedAt'],
  Testimonials: [
    'id',
    'name',
    'context',
    'quoteEn',
    'quoteAr',
    'published',
    'sortOrder',
  ],
  Gallery: [
    'id',
    'titleEn',
    'titleAr',
    'category',
    'imageUrl',
    'captionEn',
    'captionAr',
    'isOfficialGroupPhoto',
    'published',
    'sortOrder',
  ],
  FAQs: [
    'id',
    'questionEn',
    'questionAr',
    'answerEn',
    'answerAr',
    'category',
    'published',
    'sortOrder',
  ],
  Articles: [
    'id',
    'slug',
    'category',
    'titleEn',
    'titleAr',
    'summaryEn',
    'summaryAr',
    'sectionsEn',
    'sectionsAr',
    'published',
    'updatedAt',
  ],
  Settings: ['key', 'value', 'updatedAt'],
};

interface SheetsCredentials {
  spreadsheetId: string;
  clientEmail: string;
  privateKey: string;
}

function normalizeSpreadsheetId(raw: string): string {
  const trimmed = raw.trim().replace(/^["']|["']$/g, '');
  const urlMatch = trimmed.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
  return urlMatch ? urlMatch[1] : trimmed;
}

export function getSheetsConfigStatus() {
  const spreadsheetId = normalizeSpreadsheetId(process.env.GOOGLE_SHEETS_ID || '');
  const clientEmail = (process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL || '')
    .trim()
    .replace(/^["']|["']$/g, '');
  const rawKey = (process.env.GOOGLE_PRIVATE_KEY || '')
    .trim()
    .replace(/^["']|["']$/g, '');
  const privateKey = rawKey.replace(/\\n/g, '\n').trim();

  return {
    spreadsheetIdSet: Boolean(spreadsheetId),
    serviceEmailSet: Boolean(clientEmail),
    privateKeySet: Boolean(privateKey && privateKey.includes('PRIVATE KEY')),
    configured: Boolean(
      spreadsheetId &&
        clientEmail &&
        privateKey &&
        privateKey.includes('PRIVATE KEY')
    ),
    credentials:
      spreadsheetId && clientEmail && privateKey
        ? ({ spreadsheetId, clientEmail, privateKey } satisfies SheetsCredentials)
        : null,
  };
}

let cachedToken: { token: string; expiresAt: number } | null = null;

function base64UrlEncode(input: string | Buffer): string {
  return Buffer.from(input)
    .toString('base64')
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/g, '');
}

async function getAccessToken(creds: SheetsCredentials): Promise<string> {
  const nowSec = Math.floor(Date.now() / 1000);
  if (cachedToken && cachedToken.expiresAt > nowSec + 60) {
    return cachedToken.token;
  }

  const header = { alg: 'RS256', typ: 'JWT' };
  const payload = {
    iss: creds.clientEmail,
    scope: 'https://www.googleapis.com/auth/spreadsheets',
    aud: 'https://oauth2.googleapis.com/token',
    iat: nowSec,
    exp: nowSec + 3600,
  };

  const signingInput = `${base64UrlEncode(JSON.stringify(header))}.${base64UrlEncode(
    JSON.stringify(payload)
  )}`;

  const signer = crypto.createSign('RSA-SHA256');
  signer.update(signingInput);
  signer.end();
  const signature = signer.sign(creds.privateKey);
  const jwt = `${signingInput}.${base64UrlEncode(signature)}`;

  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: jwt,
    }),
  });

  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Google OAuth token exchange failed (${res.status}): ${body.slice(0, 200)}`);
  }

  const data = (await res.json()) as { access_token: string; expires_in: number };
  cachedToken = {
    token: data.access_token,
    expiresAt: nowSec + (data.expires_in || 3600),
  };
  return data.access_token;
}

function formatGoogleError(rawBody: string): string {
  try {
    const parsed = JSON.parse(rawBody) as {
      error?: { message?: string; status?: string };
      error_description?: string;
    };
    const msg = parsed.error?.message || parsed.error_description;
    if (msg) {
      return parsed.error?.status ? `${parsed.error.status} — ${msg}` : msg;
    }
  } catch {
    // Fallback to compact whitespace-collapsed text
  }
  return rawBody.replace(/\s+/g, ' ').trim().slice(0, 260);
}

async function sheetsFetch<T>(
  creds: SheetsCredentials,
  path: string,
  options: RequestInit = {}
): Promise<T> {
  const token = await getAccessToken(creds);
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${encodeURIComponent(
    creds.spreadsheetId
  )}${path}`;

  const res = await fetch(url, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Google Sheets API error (${res.status}): ${formatGoogleError(errText)}`);
  }

  if (res.status === 204) {
    return {} as T;
  }
  return (await res.json()) as T;
}

function sheetRange(tab: string, a1: string): string {
  const escapedTab = tab.replace(/'/g, "''");
  return `'${escapedTab}'!${a1}`;
}

async function listExistingSheetTitles(creds: SheetsCredentials): Promise<Set<string>> {
  const meta = await sheetsFetch<{
    sheets?: { properties?: { title?: string } }[];
  }>(creds, '?fields=sheets.properties.title');
  return new Set((meta.sheets || []).map((s) => s.properties?.title || '').filter(Boolean));
}

async function ensureTabsAndHeaders(creds: SheetsCredentials): Promise<void> {
  const meta = await sheetsFetch<{
    sheets?: { properties?: { sheetId?: number; title?: string } }[];
  }>(creds, '?fields=sheets.properties');

  const existingTitles = new Set(
    (meta.sheets || []).map((s) => s.properties?.title || '')
  );

  const tabsToAdd = Object.values(SHEET_TABS).filter(
    (t) => !existingTitles.has(t)
  );

  if (tabsToAdd.length > 0) {
    await sheetsFetch(creds, ':batchUpdate', {
      method: 'POST',
      body: JSON.stringify({
        requests: tabsToAdd.map((title) => ({
          addSheet: { properties: { title } },
        })),
      }),
    });
  }

  for (const tab of Object.values(SHEET_TABS)) {
    const range = encodeURIComponent(sheetRange(tab, 'A1:Z1'));
    const existing = await sheetsFetch<{ values?: string[][] }>(
      creds,
      `/values/${range}`
    );
    const firstRow = existing.values?.[0] || [];
    if (firstRow.length === 0) {
      await sheetsFetch(
        creds,
        `/values/${range}?valueInputOption=RAW`,
        {
          method: 'PUT',
          body: JSON.stringify({ values: [TAB_HEADERS[tab]] }),
        }
      );
    }
  }
}

function rowsArrayToObjects(rows: string[][]): { rowIndex: number; record: Record<string, string> }[] {
  if (rows.length <= 1) return [];
  const headers = rows[0];
  return rows.slice(1).map((row, idx) => {
    const obj: Record<string, string> = {};
    headers.forEach((h, cIdx) => {
      obj[h] = row[cIdx] ?? '';
    });
    return { rowIndex: idx + 2, record: obj };
  });
}

async function readRowsAsObjects(
  creds: SheetsCredentials,
  tab: SheetTabName
): Promise<{ rowIndex: number; record: Record<string, string> }[]> {
  const existingTitles = await listExistingSheetTitles(creds);
  if (!existingTitles.has(tab)) return [];
  const range = encodeURIComponent(sheetRange(tab, 'A1:Z5000'));
  const data = await sheetsFetch<{ values?: string[][] }>(
    creds,
    `/values/${range}`
  );
  return rowsArrayToObjects(data.values || []);
}

async function getSheetIdByTitle(
  creds: SheetsCredentials,
  tab: SheetTabName
): Promise<number | null> {
  const meta = await sheetsFetch<{
    sheets?: { properties?: { sheetId?: number; title?: string } }[];
  }>(creds, '?fields=sheets.properties');
  const found = (meta.sheets || []).find((s) => s.properties?.title === tab);
  return found?.properties?.sheetId ?? null;
}

function serializeRecord(tab: SheetTabName, obj: Record<string, unknown>): string[] {
  return TAB_HEADERS[tab].map((key) => {
    const val = obj[key];
    if (val === null || val === undefined) return '';
    if (typeof val === 'string') return val;
    if (typeof val === 'boolean' || typeof val === 'number') return String(val);
    return JSON.stringify(val);
  });
}

function safeJsonParse<T>(raw: string, fallback: T): T {
  if (!raw) return fallback;
  try {
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function escapeCsvCell(value: unknown): string {
  const str = String(value ?? '');
  // Guard against spreadsheet formula injection
  const neutralized = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  return `"${neutralized.replace(/"/g, '""')}"`;
}

export function bookingsToCsv(bookings: BookingEnquiry[]): string {
  const cols = TAB_HEADERS.Bookings;
  const headerLine = cols.map(escapeCsvCell).join(',');
  const bodyLines = bookings.map((b) =>
    cols
      .map((col) => escapeCsvCell((b as unknown as Record<string, unknown>)[col]))
      .join(',')
  );
  return [headerLine, ...bodyLines].join('\n');
}

export async function initializeAndSeedSheets(): Promise<{
  seededTabs: string[];
  alreadyPopulatedTabs: string[];
}> {
  const status = getSheetsConfigStatus();
  if (!status.credentials) {
    throw new Error(
      'Google Sheets credentials are not configured in server environment variables.'
    );
  }
  const creds = status.credentials;
  await ensureTabsAndHeaders(creds);

  const seededTabs: string[] = [];
  const alreadyPopulatedTabs: string[] = [];

  const maybeSeed = async (
    tab: SheetTabName,
    records: Record<string, unknown>[]
  ) => {
    const existing = await readRowsAsObjects(creds, tab);
    if (existing.length > 0) {
      alreadyPopulatedTabs.push(tab);
      return;
    }
    if (records.length === 0) return;
    const values = records.map((r) => serializeRecord(tab, r));
    await sheetsFetch(
      creds,
      `/values/${encodeURIComponent(`${tab}!A2`)}:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`,
      {
        method: 'POST',
        body: JSON.stringify({ values }),
      }
    );
    seededTabs.push(tab);
  };

  await maybeSeed(
    SHEET_TABS.packages,
    INITIAL_PACKAGES as unknown as Record<string, unknown>[]
  );
  await maybeSeed(
    SHEET_TABS.testimonials,
    INITIAL_TESTIMONIALS as unknown as Record<string, unknown>[]
  );
  await maybeSeed(
    SHEET_TABS.faqs,
    INITIAL_FAQS as unknown as Record<string, unknown>[]
  );
  await maybeSeed(
    SHEET_TABS.gallery,
    INITIAL_GALLERY as unknown as Record<string, unknown>[]
  );
  await maybeSeed(
    SHEET_TABS.articles,
    INITIAL_ARTICLES as unknown as Record<string, unknown>[]
  );
  await maybeSeed(
    SHEET_TABS.content,
    INITIAL_CONTENT as unknown as Record<string, unknown>[]
  );

  const now = new Date().toISOString();
  const settingRecords = Object.entries(INITIAL_SETTINGS).map(([key, value]) => ({
    key,
    value: typeof value === 'string' ? value : JSON.stringify(value),
    updatedAt: now,
  }));
  await maybeSeed(SHEET_TABS.settings, settingRecords);

  return { seededTabs, alreadyPopulatedTabs };
}

function rowToPackage(r: Record<string, string>): TravelPackage {
  return {
    id: r.id,
    slug: r.slug,
    type: r.type === 'hajj' ? 'hajj' : 'umrah',
    titleEn: r.titleEn,
    titleAr: r.titleAr,
    travelPeriodEn: r.travelPeriodEn,
    travelPeriodAr: r.travelPeriodAr,
    priceNgn: r.priceNgn === '' ? null : Number(r.priceNgn),
    priceNoteEn: r.priceNoteEn,
    priceNoteAr: r.priceNoteAr,
    summaryEn: r.summaryEn,
    summaryAr: r.summaryAr,
    inclusionsEn: safeJsonParse<string[]>(r.inclusionsEn, []),
    inclusionsAr: safeJsonParse<string[]>(r.inclusionsAr, []),
    imageUrl: r.imageUrl,
    status: (['active', 'needs_verification', 'sold_out', 'unpublished', 'archived'].includes(
      r.status
    )
      ? r.status
      : 'needs_verification') as TravelPackage['status'],
    featured: r.featured === 'true',
    needsConfirmationLabel: r.needsConfirmationLabel !== 'false',
    departureDate: r.departureDate,
    updatedAt: r.updatedAt,
  };
}

function rowToBooking(r: Record<string, string>): BookingEnquiry {
  return {
    id: r.id,
    reference: r.reference,
    enquiryType: (['umrah', 'hajj', 'hajj_waitlist', 'contact'].includes(r.enquiryType)
      ? r.enquiryType
      : 'umrah') as BookingEnquiry['enquiryType'],
    fullName: r.fullName,
    phone: r.phone,
    whatsapp: r.whatsapp,
    email: r.email,
    nationality: r.nationality,
    residence: r.residence,
    packageId: r.packageId,
    packageTitle: r.packageTitle,
    preferredPeriod: r.preferredPeriod,
    totalPilgrims: Number(r.totalPilgrims || 1),
    adults: Number(r.adults || 1),
    children: Number(r.children || 0),
    accommodationRequest: r.accommodationRequest,
    additionalRequests: r.additionalRequests,
    consentGiven: r.consentGiven === 'true',
    status: (['new', 'pending', 'contacted', 'confirmed', 'completed', 'cancelled'].includes(
      r.status
    )
      ? r.status
      : 'new') as BookingEnquiry['status'],
    internalNotes: r.internalNotes,
    createdAt: r.createdAt,
    updatedAt: r.updatedAt,
  };
}

function rowToSettings(rows: { record: Record<string, string> }[]): SiteSettings {
  const merged: Record<string, unknown> = { ...INITIAL_SETTINGS };
  for (const { record } of rows) {
    const key = record.key;
    if (!key || !(key in INITIAL_SETTINGS)) continue;
    const defaultVal = INITIAL_SETTINGS[key as keyof SiteSettings];
    if (typeof defaultVal === 'boolean') {
      merged[key] = record.value === 'true';
    } else if (Array.isArray(defaultVal)) {
      merged[key] = safeJsonParse<string[]>(record.value, defaultVal);
    } else {
      merged[key] = record.value;
    }
  }
  return merged as unknown as SiteSettings;
}

export async function readSettingValue(key: string): Promise<string | null> {
  const status = getSheetsConfigStatus();
  if (!status.credentials) return null;
  try {
    const rows = await readRowsAsObjects(status.credentials, SHEET_TABS.settings);
    const match = rows.find((r) => r.record.key === key);
    return match ? match.record.value : null;
  } catch {
    return null;
  }
}

export async function upsertSettingValue(key: string, value: string): Promise<void> {
  const status = getSheetsConfigStatus();
  if (!status.credentials) {
    throw new Error('Google Sheets is not configured.');
  }
  const creds = status.credentials;
  await ensureTabsAndHeaders(creds);
  const rows = await readRowsAsObjects(creds, SHEET_TABS.settings);
  const now = new Date().toISOString();
  const match = rows.find((r) => r.record.key === key);
  const rowData = [key, value, now];
  if (match) {
    const range = encodeURIComponent(`${SHEET_TABS.settings}!A${match.rowIndex}:C${match.rowIndex}`);
    await sheetsFetch(creds, `/values/${range}?valueInputOption=RAW`, {
      method: 'PUT',
      body: JSON.stringify({ values: [rowData] }),
    });
  } else {
    const range = encodeURIComponent(`${SHEET_TABS.settings}!A2`);
    await sheetsFetch(
      creds,
      `/values/${range}:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`,
      {
        method: 'POST',
        body: JSON.stringify({ values: [rowData] }),
      }
    );
  }
}

async function appendRecord(tab: SheetTabName, record: Record<string, unknown>): Promise<void> {
  const status = getSheetsConfigStatus();
  if (!status.credentials) {
    throw new Error('Google Sheets is not configured.');
  }
  const creds = status.credentials;
  await ensureTabsAndHeaders(creds);
  const values = [serializeRecord(tab, record)];
  await sheetsFetch(
    creds,
    `/values/${encodeURIComponent(`${tab}!A2`)}:append?valueInputOption=RAW&insertDataOption=INSERT_ROWS`,
    {
      method: 'POST',
      body: JSON.stringify({ values }),
    }
  );
}

async function updateRecordById(
  tab: SheetTabName,
  id: string,
  record: Record<string, unknown>
): Promise<boolean> {
  const status = getSheetsConfigStatus();
  if (!status.credentials) {
    throw new Error('Google Sheets is not configured.');
  }
  const creds = status.credentials;
  const rows = await readRowsAsObjects(creds, tab);
  const match = rows.find((r) => r.record.id === id);
  if (!match) return false;
  const lastCol = String.fromCharCode(64 + TAB_HEADERS[tab].length);
  const range = encodeURIComponent(`${tab}!A${match.rowIndex}:${lastCol}${match.rowIndex}`);
  await sheetsFetch(creds, `/values/${range}?valueInputOption=RAW`, {
    method: 'PUT',
    body: JSON.stringify({ values: [serializeRecord(tab, record)] }),
  });
  return true;
}

async function deleteRecordById(tab: SheetTabName, id: string): Promise<boolean> {
  const status = getSheetsConfigStatus();
  if (!status.credentials) {
    throw new Error('Google Sheets is not configured.');
  }
  const creds = status.credentials;
  const rows = await readRowsAsObjects(creds, tab);
  const match = rows.find((r) => r.record.id === id);
  if (!match) return false;
  const sheetId = await getSheetIdByTitle(creds, tab);
  if (sheetId === null) return false;
  await sheetsFetch(creds, ':batchUpdate', {
    method: 'POST',
    body: JSON.stringify({
      requests: [
        {
          deleteDimension: {
            range: {
              sheetId,
              dimension: 'ROWS',
              startIndex: match.rowIndex - 1,
              endIndex: match.rowIndex,
            },
          },
        },
      ],
    }),
  });
  return true;
}

// High-level Repository API
export async function loadAllDataFromSheets(): Promise<{
  settings: SiteSettings;
  packages: TravelPackage[];
  bookings: BookingEnquiry[];
  testimonials: Testimonial[];
  faqs: FAQItem[];
  gallery: GalleryItem[];
  articles: GuideArticle[];
  content: AnnouncementItem[];
  missingTabs: string[];
}> {
  const status = getSheetsConfigStatus();
  if (!status.credentials) {
    throw new Error('Google Sheets is not configured.');
  }
  const creds = status.credentials;

  const existingTitles = await listExistingSheetTitles(creds);
  const allTabs = Object.values(SHEET_TABS);
  const missingTabs = allTabs.filter((t) => !existingTitles.has(t));
  const presentTabs = allTabs.filter((t) => existingTitles.has(t));

  const rowsByTab = new Map<SheetTabName, { rowIndex: number; record: Record<string, string> }[]>();
  if (presentTabs.length > 0) {
    const rangesQuery = presentTabs
      .map((t) => `ranges=${encodeURIComponent(sheetRange(t, 'A1:Z5000'))}`)
      .join('&');
    const batch = await sheetsFetch<{
      valueRanges?: { range?: string; values?: string[][] }[];
    }>(creds, `/values:batchGet?${rangesQuery}`);

    const valueRanges = batch.valueRanges || [];
    presentTabs.forEach((tab, idx) => {
      rowsByTab.set(tab, rowsArrayToObjects(valueRanges[idx]?.values || []));
    });
  }

  const settingsRows = rowsByTab.get(SHEET_TABS.settings) || [];
  const pkgRows = rowsByTab.get(SHEET_TABS.packages) || [];
  const bookingRows = rowsByTab.get(SHEET_TABS.bookings) || [];
  const testRows = rowsByTab.get(SHEET_TABS.testimonials) || [];
  const faqRows = rowsByTab.get(SHEET_TABS.faqs) || [];
  const galRows = rowsByTab.get(SHEET_TABS.gallery) || [];
  const artRows = rowsByTab.get(SHEET_TABS.articles) || [];
  const cntRows = rowsByTab.get(SHEET_TABS.content) || [];

  const settings = settingsRows.length > 0 ? rowToSettings(settingsRows) : { ...INITIAL_SETTINGS };
  const packages = pkgRows.length > 0 ? pkgRows.map((r) => rowToPackage(r.record)) : [...INITIAL_PACKAGES];
  const bookings = bookingRows.map((r) => rowToBooking(r.record)).sort((a, b) =>
    b.createdAt.localeCompare(a.createdAt)
  );
  const testimonials =
    testRows.length > 0
      ? testRows
          .map((r) => ({
            id: r.record.id,
            name: r.record.name,
            context: r.record.context,
            quoteEn: r.record.quoteEn,
            quoteAr: r.record.quoteAr,
            published: r.record.published !== 'false',
            sortOrder: Number(r.record.sortOrder || 0),
          }))
          .sort((a, b) => a.sortOrder - b.sortOrder)
      : [...INITIAL_TESTIMONIALS];

  const faqs =
    faqRows.length > 0
      ? faqRows
          .map((r) => ({
            id: r.record.id,
            questionEn: r.record.questionEn,
            questionAr: r.record.questionAr,
            answerEn: r.record.answerEn,
            answerAr: r.record.answerAr,
            category: r.record.category,
            published: r.record.published !== 'false',
            sortOrder: Number(r.record.sortOrder || 0),
          }))
          .sort((a, b) => a.sortOrder - b.sortOrder)
      : [...INITIAL_FAQS];

  const gallery =
    galRows.length > 0
      ? galRows
          .map((r) => ({
            id: r.record.id,
            titleEn: r.record.titleEn,
            titleAr: r.record.titleAr,
            category: (['makkah', 'madinah', 'architecture', 'accommodation', 'preparation', 'groups'].includes(
              r.record.category
            )
              ? r.record.category
              : 'makkah') as GalleryItem['category'],
            imageUrl: r.record.imageUrl,
            captionEn: r.record.captionEn,
            captionAr: r.record.captionAr,
            isOfficialGroupPhoto: r.record.isOfficialGroupPhoto === 'true',
            published: r.record.published !== 'false',
            sortOrder: Number(r.record.sortOrder || 0),
          }))
          .sort((a, b) => a.sortOrder - b.sortOrder)
      : [...INITIAL_GALLERY];

  const articles =
    artRows.length > 0
      ? artRows.map((r) => ({
          id: r.record.id,
          slug: r.record.slug,
          category: (['umrah', 'hajj', 'preparation', 'resources'].includes(r.record.category)
            ? r.record.category
            : 'umrah') as GuideArticle['category'],
          titleEn: r.record.titleEn,
          titleAr: r.record.titleAr,
          summaryEn: r.record.summaryEn,
          summaryAr: r.record.summaryAr,
          sectionsEn: safeJsonParse<{ heading: string; body: string }[]>(r.record.sectionsEn, []),
          sectionsAr: safeJsonParse<{ heading: string; body: string }[]>(r.record.sectionsAr, []),
          published: r.record.published !== 'false',
          updatedAt: r.record.updatedAt,
        }))
      : [...INITIAL_ARTICLES];

  const content =
    cntRows.length > 0
      ? cntRows.map((r) => ({
          id: r.record.id,
          key: r.record.key,
          textEn: r.record.textEn,
          textAr: r.record.textAr,
          updatedAt: r.record.updatedAt,
        }))
      : [...INITIAL_CONTENT];

  return {
    settings,
    packages,
    bookings,
    testimonials,
    faqs,
    gallery,
    articles,
    content,
    missingTabs,
  };
}

export async function createBookingInSheets(booking: BookingEnquiry): Promise<void> {
  await appendRecord(SHEET_TABS.bookings, booking as unknown as Record<string, unknown>);
}

export async function updateBookingInSheets(booking: BookingEnquiry): Promise<boolean> {
  return updateRecordById(
    SHEET_TABS.bookings,
    booking.id,
    booking as unknown as Record<string, unknown>
  );
}

export async function deleteBookingInSheets(id: string): Promise<boolean> {
  return deleteRecordById(SHEET_TABS.bookings, id);
}

export async function createPackageInSheets(pkg: TravelPackage): Promise<void> {
  await appendRecord(SHEET_TABS.packages, pkg as unknown as Record<string, unknown>);
}

export async function updatePackageInSheets(pkg: TravelPackage): Promise<boolean> {
  return updateRecordById(SHEET_TABS.packages, pkg.id, pkg as unknown as Record<string, unknown>);
}

export async function deletePackageInSheets(id: string): Promise<boolean> {
  return deleteRecordById(SHEET_TABS.packages, id);
}

export async function upsertEntityInSheets<T extends { id: string }>(
  tab: SheetTabName,
  item: T
): Promise<void> {
  const updated = await updateRecordById(tab, item.id, item as unknown as Record<string, unknown>);
  if (!updated) {
    await appendRecord(tab, item as unknown as Record<string, unknown>);
  }
}

export async function deleteEntityInSheets(tab: SheetTabName, id: string): Promise<boolean> {
  return deleteRecordById(tab, id);
}

export async function saveSettingsInSheets(settings: SiteSettings): Promise<void> {
  for (const [key, value] of Object.entries(settings)) {
    const serialized = typeof value === 'string' ? value : JSON.stringify(value);
    await upsertSettingValue(key, serialized);
  }
}
