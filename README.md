# AL-HUDAA WAL-FURQAAN HAJJ AND UMRAH SERVICES

Bilingual (English & Arabic RTL) Hajj and Umrah pilgrimage travel agency website, online booking enquiry system, Google Sheets server-side database integration, and protected single-administrator dashboard.

**Company Details (Official Reference Data)**
- Legal Name: AL-HUDAA WAL-FURQAAN HAJJ AND UMRAH SERVICES
- CAC Registration Number: RC 9965595
- Head Office: 44B, Ita Olookan Street, Osogbo, Osun State, Nigeria
- Branch Office: No. 2, Sasa-Elere Community, Oke-Baale, Osogbo, Osun State, Nigeria
- Main Telephone: +234 816 393 9441
- Additional Lines: +234 703 024 1644, +234 905 206 9560, +234 810 457 8107
- WhatsApp: +234 803 859 9210 (`https://wa.me/2348038599210`)
- Email: `info@alhudaawalfurqaantravels.com.ng`
- Business Hours: Monday–Friday, 8:00 a.m.–6:00 p.m.

> **Portfolio Demonstration Mode:** This site is configured to deploy directly to **Vercel** as a static frontend portfolio demonstration. Visitors can browse the full bilingual (English & Arabic RTL) website, packages, guides, gallery, testimonials, FAQs, and contact pages with realistic demonstration data—**no Google Sheets setup or environment variables are required**. Bookings and payments are intentionally non-operational in demo mode, and forms never show fake confirmations.
>
> **Full-Stack Option:** The Express server (`server.ts`), bcrypt administrator authentication, and Google Sheets API v4 integration remain preserved in the repository for future full-stack Node hosting.

---

## Deploying as a Portfolio Demo on Vercel

1. Push this project to a GitHub repository (confirm no `.env` files or service-account `.json` keys are included; `.gitignore` already excludes them).
2. Sign in to [Vercel](https://vercel.com/) and click **Add New → Project**.
3. Import your GitHub repository. Vercel automatically detects `vercel.json`:
   - **Framework Preset:** `Vite`
   - **Install Command:** `npm install --include=dev`
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. **Environment Variables:** Leave empty for portfolio demo deployment. Do **not** upload `GOOGLE_PRIVATE_KEY`, `ADMIN_PASSWORD_HASH`, `AUTH_SECRET`, or other backend secrets to a static demo deployment.
5. Click **Deploy**.
6. Once live, verify:
   - Homepage, About, Umrah, Hajj, Services, Guides, Resources, Gallery, FAQ, Contact, and Booking pages load properly (including direct URL refreshes).
   - English ↔ Arabic RTL toggle switches layout direction and copy cleanly.
   - Images under `/src/assets/images/` render.
   - Submitting the Booking or Contact form clearly displays the **Portfolio Demonstration** notice instead of a fake booking confirmation.

---

## 1. Required Environment Variables

Create a `.env` file locally (never commit it) or configure these secrets in your hosting dashboard:

```env
GOOGLE_SHEETS_ID=
GOOGLE_SERVICE_ACCOUNT_EMAIL=
GOOGLE_PRIVATE_KEY=
ADMIN_EMAIL=
ADMIN_PASSWORD_HASH=
AUTH_SECRET=
APP_URL=
```

Generate a bcrypt hash for `ADMIN_PASSWORD_HASH`:

```bash
node -e "import('bcryptjs').then(b => b.default.hash('YOUR_STRONG_PASSWORD', 12).then(console.log))"
```

Generate a random `AUTH_SECRET`:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

> If `ADMIN_PASSWORD_HASH` is left unset in a fresh preview environment, `/admin/login` displays a one-time First-Run Setup screen that hashes your chosen password with bcrypt and locks itself once claimed.

---

## 2. Google Sheets Database Setup

1. Open [Google Cloud Console](https://console.cloud.google.com/) and create a project.
2. Go to **APIs & Services → Library**, search for **Google Sheets API**, and click **Enable**.
3. Go to **APIs & Services → Credentials → Create Credentials → Service Account**.
4. Open the created service account → **Keys → Add Key → Create new key → JSON** and download it securely.
   - Copy `client_email` into `GOOGLE_SERVICE_ACCOUNT_EMAIL`.
   - Copy `private_key` into `GOOGLE_PRIVATE_KEY` (preserve `\n` line breaks inside quotes).
5. Create a new **private** Google Sheet (do **not** make it public).
   - Copy the spreadsheet ID from the URL (`https://docs.google.com/spreadsheets/d/<ID>/edit`) into `GOOGLE_SHEETS_ID`.
   - Click **Share** on the Google Sheet and grant **Editor** access to `GOOGLE_SERVICE_ACCOUNT_EMAIL`.
6. Start the server, sign in at `/admin/login`, open `/admin/dashboard`, and click **Initialize & Seed Tabs**. This automatically creates all 8 tabs with headers and seeds initial verified content:
   - `Bookings`
   - `Packages`
   - `WebsiteContent`
   - `Testimonials`
   - `Gallery`
   - `FAQs`
   - `Articles`
   - `Settings`

No row numbers are used as permanent record identifiers; every row carries a stable unique `id`.

---

## 3. Local Development & Production Build

```bash
npm install
npm run dev     # Starts Express + Vite middleware on http://localhost:3000
npm run lint    # Type-checks TypeScript
npm run build   # Builds frontend into dist/ and bundles server.ts into dist/server.js
npm start       # Runs production server
```

---

## 4. Exporting, GitHub & Hosting Deployment

1. Export or download the source code from Google AI Studio.
2. Confirm `.env` and any service-account `.json` keys are NOT present before committing (`.gitignore` excludes them).
3. Create a private GitHub repository and push:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Al-Hudaa Wal-Furqaan Hajj and Umrah website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
4. Connect the GitHub repository to your Node host (such as Cloud Run, Render, Railway, or a Vercel project adapted with serverless `/api` routes).
5. Add all environment variables listed in Section 1 to the host's Environment / Secrets settings.
6. Deploy and verify:
   - Homepage, About, Umrah, Hajj, Services, Guides, Resources, Gallery, FAQ, Contact, Policies
   - English ↔ Arabic RTL toggle
   - Submit a test enquiry at `/book` and verify a new row appears in the `Bookings` Google Sheet tab with a unique `AHF-XXXXXX` reference
   - Sign in at `/admin/login`, update booking status & internal notes, export CSV, edit a package, and verify changes appear on the public site.

---

## 5. Remaining Items for the Agency to Confirm / Supply

1. **Google Sheets credentials & Admin password hash**: Add `GOOGLE_SHEETS_ID`, `GOOGLE_SERVICE_ACCOUNT_EMAIL`, `GOOGLE_PRIVATE_KEY`, `ADMIN_EMAIL`, `ADMIN_PASSWORD_HASH`, and `AUTH_SECRET` in production.
2. **Package verification**: Confirm exact departure dates, pricing, and availability for **December 2026** (currently held in `needs_verification`), **January 2027**, **Ramadan 2027**, and **June–October 2027** Umrah packages inside the admin dashboard.
3. **Bank transfer details**: Supply official Bank Name, Account Name, and Account Number in Admin → Settings once approved for publication.
4. **Agency group photographs**: Replace or supplement illustrative architectural images in the `Gallery` tab with official agency-owned group photographs labeled `isOfficialGroupPhoto: true`.
5. **Policy review**: Review and approve the draft Privacy Policy, Terms & Conditions, Booking Policy, and Cancellation & Refund Policy prior to public launch.
6. **Social media links**: Add official Facebook, Instagram, X, and YouTube URLs in Admin → Settings if desired.
7. **Logo file**: Confirm the retrieved agency logo URL renders correctly or upload a high-resolution PNG/SVG replacement URL in Admin → Settings.
