import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  ExternalLink,
  Globe,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import {
  OFFICIAL_WEBSITE_URL,
  UI_COPY,
  buildMapsUrl,
  buildWhatsAppUrl,
  normalizeDigits,
} from '../lib/i18n.ts';
import { DemoNoticeModal } from './DemoNoticeModal.tsx';

function BrandMark({ logoUrl, shortName }: { logoUrl: string; shortName: string }) {
  const [logoFailed, setLogoFailed] = useState(false);

  return (
    <span className="flex items-center gap-2 sm:gap-2.5 min-w-0 max-w-full">
      {!logoFailed && logoUrl ? (
        <img
          src={logoUrl}
          alt={shortName}
          referrerPolicy="no-referrer"
          onError={() => setLogoFailed(true)}
          className="h-8 w-8 sm:h-9 sm:w-9 object-contain shrink-0 rounded-sm"
        />
      ) : (
        <span
          aria-hidden="true"
          className="inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-sm bg-[#064E3B] text-[#C6A15B] font-display text-base sm:text-lg font-semibold shrink-0"
        >
          AF
        </span>
      )}
      <span className="font-display text-base sm:text-xl font-semibold tracking-tight text-[#022C22] leading-tight truncate min-w-0">
        {shortName}
      </span>
    </span>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  const { lang, toggleLang, path, navigate, site, getContentText } = useApp();
  const t = UI_COPY[lang];
  const [mobileOpen, setMobileOpen] = useState(false);
  const [guidesOpen, setGuidesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const announcement = getContentText(
    'announcement_bar',
    site.settings.announcementEn,
    site.settings.announcementAr
  );

  const whatsappHref = buildWhatsAppUrl(
    site.settings.whatsappNumber,
    lang === 'ar'
      ? 'السلام عليكم، أود الاستفسار عن باقات الحج والعمرة لدى الهدى والفرقان.'
      : 'Assalamu Alaikum, I would like to enquire about Hajj and Umrah services with AL-HUDAA WAL-FURQAAN.'
  );

  useEffect(() => {
    setMobileOpen(false);
    setGuidesOpen(false);
  }, [path]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setGuidesOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, []);

  const linkClass = (target: string) =>
    `whitespace-nowrap shrink-0 text-sm font-medium transition-colors py-1 border-b ${
      path === target
        ? 'text-[#064E3B] border-[#C6A15B]'
        : 'text-[#202824]/80 border-transparent hover:text-[#064E3B] hover:border-[#C6A15B]/50'
    }`;

  const guidesActive = ['/hajj-guide', '/umrah-guide', '/resources', '/faq'].includes(path);

  return (
    <div className="min-h-screen w-full flex flex-col bg-[#FAF8F1] text-[#202824]">
      {/* Top Announcement Bar — clean agency info, scrolls away naturally */}
      <div className="w-full bg-[#022C22] text-[#FAF8F1] text-xs">
        <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-3">
          <p className="min-w-0 flex-1 truncate font-normal tracking-wide text-[#FAF8F1]/90">
            {announcement}
          </p>
          <a
            href={OFFICIAL_WEBSITE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-1.5 text-[#C6A15B] hover:text-[#FAF8F1] transition-colors whitespace-nowrap shrink-0"
          >
            <span>{t.officialWebsite}</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>
      </div>

      {/* Primary Header — responsive single-row layout across 320px to desktop */}
      <header className="sticky top-0 z-40 w-full bg-[#FFFFFF]/95 backdrop-blur-sm border-b border-[#202824]/10">
        <div className="w-full max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-2 sm:gap-4">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => navigate('/')}
            className="text-start cursor-pointer focus-visible:outline-[#C6A15B] min-w-0 flex-1 xl:flex-none"
            aria-label={site.settings.companyName}
          >
            <BrandMark logoUrl={site.settings.logoUrl} shortName={t.brandShort} />
          </button>

          {/* Zone 2: Primary Nav Links (xl+ avoids crowding 1024px tablets/laptops) */}
          <nav
            aria-label="Primary"
            className="hidden xl:flex items-center gap-5 2xl:gap-7 shrink-0"
          >
            <button type="button" onClick={() => navigate('/about')} className={linkClass('/about')}>
              {t.navAbout}
            </button>
            <button type="button" onClick={() => navigate('/umrah')} className={linkClass('/umrah')}>
              {t.navUmrah}
            </button>
            <button type="button" onClick={() => navigate('/hajj')} className={linkClass('/hajj')}>
              {t.navHajj}
            </button>
            <button type="button" onClick={() => navigate('/services')} className={linkClass('/services')}>
              {t.navServices}
            </button>

            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setGuidesOpen((v) => !v)}
                aria-expanded={guidesOpen}
                className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 text-sm font-medium transition-colors py-1 border-b ${
                  guidesActive
                    ? 'text-[#064E3B] border-[#C6A15B]'
                    : 'text-[#202824]/80 border-transparent hover:text-[#064E3B]'
                }`}
              >
                <span>{t.navGuides}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform ${guidesOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {guidesOpen && (
                <div className="absolute top-full mt-2 start-0 min-w-[190px] bg-white border border-[#202824]/12 shadow-lg py-1.5 z-50">
                  {[
                    { path: '/umrah-guide', label: t.navUmrahGuide },
                    { path: '/hajj-guide', label: t.navHajjGuide },
                    { path: '/resources', label: t.navResources },
                    { path: '/faq', label: t.navFaq },
                  ].map((item) => (
                    <button
                      key={item.path}
                      type="button"
                      onClick={() => {
                        navigate(item.path);
                        setGuidesOpen(false);
                      }}
                      className="w-full text-start px-4 py-2 text-sm text-[#202824] hover:bg-[#FAF8F1] hover:text-[#064E3B] transition-colors whitespace-nowrap"
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button type="button" onClick={() => navigate('/gallery')} className={linkClass('/gallery')}>
              {t.navGallery}
            </button>
            <button type="button" onClick={() => navigate('/contact')} className={linkClass('/contact')}>
              {t.navContact}
            </button>
          </nav>

          {/* Zone 3: Language Switcher + Primary Action + Mobile Toggle */}
          <div className="flex items-center gap-1.5 sm:gap-3 shrink-0">
            <button
              type="button"
              onClick={toggleLang}
              className="inline-flex items-center gap-1 sm:gap-1.5 px-2 sm:px-2.5 py-2 text-xs font-medium text-[#064E3B] hover:bg-[#FAF8F1] border border-[#202824]/15 rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              aria-label="Switch language"
            >
              <Globe className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
              <span>{lang === 'en' ? 'العربية' : 'EN'}</span>
            </button>

            <button
              type="button"
              onClick={() => navigate('/book')}
              className="hidden md:inline-flex items-center justify-center px-4 lg:px-5 py-2.5 text-sm font-medium bg-[#064E3B] text-[#FAF8F1] hover:bg-[#022C22] rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              {t.bookJourney}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="xl:hidden inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 text-[#022C22] hover:bg-[#FAF8F1] rounded-sm shrink-0 cursor-pointer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile & Tablet Drawer */}
        {mobileOpen && (
          <div className="xl:hidden w-full bg-white border-t border-[#202824]/10 max-h-[82vh] overflow-y-auto">
            <nav aria-label="Mobile" className="px-4 py-4 flex flex-col divide-y divide-[#202824]/8">
              {[
                { to: '/', label: t.navHome },
                { to: '/about', label: t.navAbout },
                { to: '/umrah', label: t.navUmrah },
                { to: '/hajj', label: t.navHajj },
                { to: '/services', label: t.navServices },
                { to: '/hajj-guide', label: t.navHajjGuide },
                { to: '/umrah-guide', label: t.navUmrahGuide },
                { to: '/resources', label: t.navResources },
                { to: '/gallery', label: t.navGallery },
                { to: '/faq', label: t.navFaq },
                { to: '/contact', label: t.navContact },
              ].map((item) => (
                <button
                  key={item.to}
                  type="button"
                  onClick={() => navigate(item.to)}
                  className={`w-full text-start py-3 text-base font-medium ${
                    path === item.to ? 'text-[#064E3B]' : 'text-[#202824]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-4 flex flex-col gap-3">
                <button
                  type="button"
                  onClick={() => navigate('/book')}
                  className="w-full py-3 text-center text-sm font-semibold bg-[#064E3B] text-[#FAF8F1] rounded-sm"
                >
                  {t.bookJourney}
                </button>
                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 text-center text-sm font-medium border border-[#064E3B] text-[#064E3B] rounded-sm inline-flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{t.chatWhatsApp}</span>
                </a>
              </div>
            </nav>
          </div>
        )}
      </header>

      <main className="flex-1 w-full min-w-0">{children}</main>

      {/* Quiet Editorial Footer */}
      <footer className="w-full bg-[#022C22] text-[#FAF8F1] mt-20">
        <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16 pb-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-12 border-b border-[#FAF8F1]/12">
            {/* Brand Column */}
            <div className="space-y-4 min-w-0">
              <p className="font-display text-2xl font-semibold text-[#FAF8F1] leading-tight">
                {lang === 'ar' ? site.settings.companyNameAr : site.settings.companyName}
              </p>
              <p className="text-sm text-[#FAF8F1]/75 leading-relaxed">
                {lang === 'ar' ? site.settings.taglineAr : site.settings.taglineEn}
              </p>
              <p className="text-xs text-[#C6A15B] tracking-wide tabular-nums">
                {t.cacLabel} {site.settings.cacNumber}
              </p>
            </div>

            {/* Navigation Column */}
            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-[#C6A15B] tracking-wide">
                {lang === 'ar' ? 'روابط سريعة' : 'Navigation'}
              </h3>
              <ul className="space-y-2 text-sm text-[#FAF8F1]/80">
                {[
                  { to: '/about', label: t.navAbout },
                  { to: '/umrah', label: t.navUmrah },
                  { to: '/hajj', label: t.navHajj },
                  { to: '/services', label: t.navServices },
                  { to: '/umrah-guide', label: t.navUmrahGuide },
                  { to: '/hajj-guide', label: t.navHajjGuide },
                  { to: '/resources', label: t.navResources },
                  { to: '/gallery', label: t.navGallery },
                  { to: '/faq', label: t.navFaq },
                ].map((item) => (
                  <li key={item.to}>
                    <button
                      type="button"
                      onClick={() => navigate(item.to)}
                      className="hover:text-[#C6A15B] transition-colors cursor-pointer"
                    >
                      {item.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Offices Column */}
            <div className="space-y-4 min-w-0">
              <h3 className="text-sm font-semibold text-[#C6A15B] tracking-wide">
                {lang === 'ar' ? 'مكاتبنا في أوسوجبو' : 'Offices in Osogbo'}
              </h3>
              <div className="space-y-1 text-sm text-[#FAF8F1]/80 leading-relaxed">
                <p className="text-[#FAF8F1] font-medium">{t.headOffice}</p>
                <p>{site.settings.headOfficeAddress}</p>
                <a
                  href={buildMapsUrl(site.settings.headOfficeAddress)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-[#C6A15B] hover:underline"
                >
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span>{t.directions}</span>
                </a>
              </div>
              <div className="space-y-1 text-sm text-[#FAF8F1]/80 leading-relaxed">
                <p className="text-[#FAF8F1] font-medium">{t.branchOffice}</p>
                <p>{site.settings.branchOfficeAddress}</p>
                <a
                  href={buildMapsUrl(site.settings.branchOfficeAddress)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-[#C6A15B] hover:underline"
                >
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span>{t.directions}</span>
                </a>
              </div>
            </div>

            {/* Contact Column */}
            <div className="space-y-3 text-sm text-[#FAF8F1]/80 min-w-0">
              <h3 className="text-sm font-semibold text-[#C6A15B] tracking-wide">
                {t.navContact}
              </h3>
              <div className="space-y-1.5 tabular-nums">
                <a
                  href={`tel:${normalizeDigits(site.settings.mainPhone)}`}
                  className="flex items-center gap-2 hover:text-[#C6A15B] transition-colors"
                >
                  <Phone className="w-4 h-4 text-[#C6A15B] shrink-0" />
                  <span>{site.settings.mainPhone}</span>
                </a>
                {site.settings.additionalPhones.map((num) => (
                  <a
                    key={num}
                    href={`tel:${normalizeDigits(num)}`}
                    className="block ps-6 hover:text-[#C6A15B] transition-colors"
                  >
                    {num}
                  </a>
                ))}
              </div>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-wrap items-center gap-2 text-[#C6A15B] hover:text-[#FAF8F1] transition-colors tabular-nums min-w-0"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span className="min-w-0 break-words">WhatsApp: {site.settings.whatsappNumber}</span>
              </a>
              {site.settings.email && (
                <a
                  href={`mailto:${site.settings.email}`}
                  className="flex items-start gap-2 hover:text-[#C6A15B] transition-colors min-w-0"
                >
                  <Mail className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
                  <span className="min-w-0 break-all">{site.settings.email}</span>
                </a>
              )}
              <p className="text-xs text-[#FAF8F1]/70 pt-1">
                {lang === 'ar' ? site.settings.businessHoursAr : site.settings.businessHoursEn}
              </p>
              <a
                href={OFFICIAL_WEBSITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 inline-flex items-center gap-2 px-4 py-2 rounded-sm border border-[#C6A15B]/55 text-[#C6A15B] hover:bg-[#C6A15B] hover:text-[#022C22] text-xs font-semibold transition-colors"
              >
                <Globe className="w-3.5 h-3.5 shrink-0" />
                <span>{t.officialWebsite}</span>
                <ExternalLink className="w-3 h-3 shrink-0" />
              </a>
              {(() => {
                const links = [
                  { label: 'Facebook', url: site.settings.socialFacebook },
                  { label: 'Instagram', url: site.settings.socialInstagram },
                  { label: 'X', url: site.settings.socialX },
                  { label: 'YouTube', url: site.settings.socialYouTube },
                ].filter((l) => /^https?:\/\//i.test((l.url || '').trim()));
                if (links.length === 0) return null;
                return (
                  <div className="flex flex-wrap gap-3 pt-2 text-xs text-[#C6A15B]">
                    {links.map((l) => (
                      <a
                        key={l.label}
                        href={l.url.trim()}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#FAF8F1] hover:underline"
                      >
                        {l.label}
                      </a>
                    ))}
                  </div>
                );
              })()}
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#FAF8F1]/65">
            <div className="space-y-1">
              <p>
                © {new Date().getFullYear()} {site.settings.companyName}.
              </p>
              <p className="text-[#FAF8F1]/55">
                {t.footerDemoNotice}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <a
                href={OFFICIAL_WEBSITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[#C6A15B] hover:text-[#FAF8F1] font-medium transition-colors"
              >
                <span>{t.officialWebsite}</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <button
                type="button"
                onClick={() => navigate('/policies/privacy')}
                className="hover:text-[#C6A15B] cursor-pointer"
              >
                {t.privacyPolicy}
              </button>
              <button
                type="button"
                onClick={() => navigate('/policies/terms')}
                className="hover:text-[#C6A15B] cursor-pointer"
              >
                {t.termsConditions}
              </button>
              <button
                type="button"
                onClick={() => navigate('/policies/booking')}
                className="hover:text-[#C6A15B] cursor-pointer"
              >
                {t.bookingPolicy}
              </button>
              <button
                type="button"
                onClick={() => navigate('/policies/cancellation')}
                className="hover:text-[#C6A15B] cursor-pointer"
              >
                {t.cancellationPolicy}
              </button>
              <button
                type="button"
                onClick={() => navigate('/admin/login')}
                className="text-[#C6A15B]/80 hover:text-[#C6A15B] cursor-pointer"
              >
                {t.adminPortal}
              </button>
            </div>
          </div>
        </div>
      </footer>

      <DemoNoticeModal />
    </div>
  );
}
