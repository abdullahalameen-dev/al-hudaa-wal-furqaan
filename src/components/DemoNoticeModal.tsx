import { useEffect } from 'react';
import { ExternalLink, Globe, X } from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { OFFICIAL_WEBSITE_URL, UI_COPY } from '../lib/i18n.ts';

function IslamicStarPattern() {
  return (
    <svg
      aria-hidden="true"
      className="absolute inset-0 h-full w-full opacity-[0.16] pointer-events-none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <defs>
        <pattern
          id="ahf-demo-star-pattern"
          width="56"
          height="56"
          patternUnits="userSpaceOnUse"
        >
          <g fill="none" stroke="#C6A15B" strokeWidth="0.9">
            <rect x="14" y="14" width="28" height="28" />
            <rect x="14" y="14" width="28" height="28" transform="rotate(45 28 28)" />
            <circle cx="28" cy="28" r="4" />
          </g>
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill="url(#ahf-demo-star-pattern)" />
    </svg>
  );
}

export function DemoNoticeModal() {
  const { lang, demoModalOpen, closeDemoModal } = useApp();
  const t = UI_COPY[lang];
  const isRtl = lang === 'ar';

  useEffect(() => {
    if (!demoModalOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeDemoModal();
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [demoModalOpen, closeDemoModal]);

  if (!demoModalOpen) return null;

  return (
    <div
      className="demo-backdrop-in fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-[#022C22]/75 backdrop-blur-sm"
      onClick={closeDemoModal}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="demo-modal-title"
        dir={isRtl ? 'rtl' : 'ltr'}
        onClick={(e) => e.stopPropagation()}
        className="demo-modal-in relative w-full max-w-lg rounded-xl bg-white shadow-2xl border border-[#C6A15B]/35 overflow-hidden text-[#202824]"
      >
        {/* Decorative Islamic Geometric Header */}
        <div className="relative bg-[#022C22] px-6 sm:px-8 pt-7 pb-6 text-[#FAF8F1] overflow-hidden">
          <IslamicStarPattern />
          <div className="relative flex items-start justify-between gap-3 sm:gap-4">
            <div className="flex items-center gap-3 min-w-0">
              <div className="h-10 w-10 sm:h-11 sm:w-11 rounded-lg bg-[#064E3B] border border-[#C6A15B]/50 flex items-center justify-center shrink-0">
                <Globe className="w-5 h-5 text-[#C6A15B]" strokeWidth={1.75} />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-medium tracking-wider text-[#C6A15B]">
                  {isRtl ? 'الهدى والفرقان' : 'AL-HUDAA WAL-FURQAAN'}
                </p>
                <h2
                  id="demo-modal-title"
                  className="font-display text-xl sm:text-[28px] font-semibold leading-snug text-[#FAF8F1] break-words"
                >
                  {t.demoModalTitle}
                </h2>
              </div>
            </div>

            <button
              type="button"
              onClick={closeDemoModal}
              aria-label={t.demoModalCloseBtn}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#FAF8F1]/75 hover:text-[#FAF8F1] hover:bg-[#FAF8F1]/10 transition-colors shrink-0 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="gold-rule mt-5 opacity-70" />
        </div>

        {/* Body Content */}
        <div className="px-6 sm:px-8 py-6 sm:py-7 space-y-5">
          <div className="space-y-3.5 text-sm sm:text-[15px] text-[#202824]/85 leading-relaxed">
            {t.demoModalParagraphs.map((paragraph, idx) => (
              <p key={idx} className={idx === 0 ? 'font-medium text-[#022C22]' : ''}>
                {paragraph}
              </p>
            ))}
          </div>

          <div className="rounded-lg bg-[#FAF8F1] border border-[#C6A15B]/35 px-4 py-3 text-center">
            <a
              href={OFFICIAL_WEBSITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              dir="ltr"
              className="inline-block text-xs sm:text-sm font-medium text-[#064E3B] hover:text-[#022C22] hover:underline break-all"
            >
              {OFFICIAL_WEBSITE_URL}
            </a>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
            <a
              href={OFFICIAL_WEBSITE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-[#064E3B] hover:bg-[#022C22] text-[#FAF8F1] text-sm font-semibold shadow-sm transition-colors"
            >
              <span>{t.demoModalVisitBtn}</span>
              <ExternalLink className="w-4 h-4 shrink-0" />
            </a>
            <button
              type="button"
              onClick={closeDemoModal}
              className="sm:w-auto px-6 py-3.5 rounded-lg border border-[#202824]/20 hover:bg-[#FAF8F1] text-[#202824] text-sm font-medium transition-colors cursor-pointer"
            >
              {t.demoModalCloseBtn}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
