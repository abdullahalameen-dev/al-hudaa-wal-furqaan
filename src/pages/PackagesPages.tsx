import { ArrowLeft, Calendar, Check, MessageCircle } from 'lucide-react';
import { IMAGE_PATHS } from '../../shared/seedData.ts';
import { SafeImage } from '../components/SafeImage.tsx';
import { useApp } from '../context/AppContext.tsx';
import { UI_COPY, buildWhatsAppUrl, formatNaira } from '../lib/i18n.ts';

export function UmrahPackagesPage() {
  const { lang, navigate, site, getContentText, openDemoModal } = useApp();
  const t = UI_COPY[lang];
  const umrahPackages = site.packages.filter((p) => p.type === 'umrah');

  const disclaimer = getContentText(
    'package_disclaimer',
    'Final flights, visa arrangements, accommodation, feeding, baggage and Ziyaarah arrangements are subject to the final written itinerary and applicable travel requirements. Confirmed inclusions and payment conditions will be provided before payment.',
    'تخضع الرحلات النهائية وترتيبات التأشيرة والإقامة والوجبات والأمتعة والزيارات للبرنامج المكتوب النهائي ومتطلبات السفر المعمول بها. سيتم تقديم التفاصيل المؤكدة وشروط السداد قبل الدفع.'
  );

  return (
    <div>
      <section className="bg-[#022C22] text-[#FAF8F1] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <h1 className="font-display text-3xl sm:text-5xl font-semibold">
              {lang === 'ar' ? 'باقات العمرة' : 'Umrah Packages'}
            </h1>
          <p className="text-base text-[#FAF8F1]/82 leading-relaxed">
            {lang === 'ar'
              ? 'استعرض باقات العمرة المنشورة وأرسل استفسارك لتأكيد التوفر والأسعار النهائية والبرنامج المكتوب.'
              : 'Review published Umrah packages below and send an enquiry to confirm current availability, departure schedule, and written inclusions.'}
          </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
        {umrahPackages.length === 0 ? (
          <div className="p-10 bg-white border border-[#202824]/10 text-center space-y-4">
            <h2 className="font-display text-2xl font-semibold text-[#022C22]">
              {lang === 'ar'
                ? 'لا توجد باقات عمرة نشطة حالياً'
                : 'No Active Umrah Packages Published Yet'}
            </h2>
            <p className="text-sm text-[#202824]/75">
              {lang === 'ar'
                ? 'يرجى التواصل معنا عبر الاستفسار أو واتساب لمعرفة المواعيد القادمة.'
                : 'Please submit a general enquiry or contact our team on WhatsApp for upcoming departures.'}
            </p>
            <button
              type="button"
              onClick={openDemoModal}
              className="px-6 py-3 bg-[#064E3B] text-[#FAF8F1] text-sm font-semibold rounded-sm cursor-pointer"
            >
              {t.applyForUmrah}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-10">
            {umrahPackages.map((pkg) => {
              const inclusions = lang === 'ar' ? pkg.inclusionsAr : pkg.inclusionsEn;
              const waLink = buildWhatsAppUrl(
                site.settings.whatsappNumber,
                lang === 'ar'
                  ? `السلام عليكم، أرغب في الاستفسار عن باقة ${pkg.titleAr} (${formatNaira(pkg.priceNgn, lang)}).`
                  : `Assalamu Alaikum, I would like to enquire about the ${pkg.titleEn} package (${formatNaira(pkg.priceNgn, lang)}).`
              );

              return (
                <article
                  key={pkg.id}
                  className="grid grid-cols-1 lg:grid-cols-12 bg-white border border-[#202824]/10 overflow-hidden"
                >
                  <div className="lg:col-span-5 aspect-[4/3] lg:aspect-auto min-h-[240px] bg-[#022C22] min-w-0">
                    <SafeImage
                      src={pkg.imageUrl}
                      alt={lang === 'ar' ? pkg.titleAr : pkg.titleEn}
                      fallbackTitle={lang === 'ar' ? pkg.titleAr : pkg.titleEn}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="lg:col-span-7 p-5 sm:p-8 flex flex-col justify-between gap-6 min-w-0">
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#202824]/65">
                        <span>{lang === 'ar' ? pkg.travelPeriodAr : pkg.travelPeriodEn}</span>
                        {pkg.needsConfirmationLabel && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{t.referenceScheduleNote}</span>
                          </>
                        )}
                        {pkg.status === 'sold_out' && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-semibold text-[#991B1B]">{t.soldOut}</span>
                          </>
                        )}
                      </div>
                      <h2 className="font-display text-3xl font-semibold text-[#022C22]">
                        {lang === 'ar' ? pkg.titleAr : pkg.titleEn}
                      </h2>
                      <p className="text-sm text-[#202824]/80 leading-relaxed">
                        {lang === 'ar' ? pkg.summaryAr : pkg.summaryEn}
                      </p>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 pt-2">
                        {inclusions.slice(0, 6).map((inc) => (
                          <li key={inc} className="flex items-start gap-2 text-sm text-[#202824]/80">
                            <Check className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-5 border-t border-[#202824]/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <p className="text-3xl font-semibold text-[#064E3B] tabular-nums">
                          {formatNaira(pkg.priceNgn, lang)}
                        </p>
                        <p className="text-xs text-[#202824]/60">
                          {lang === 'ar' ? pkg.priceNoteAr : pkg.priceNoteEn}
                        </p>
                      </div>
                      <div className="flex flex-wrap gap-2.5 sm:gap-3">
                        <button
                          type="button"
                          onClick={() => navigate(`/packages/${pkg.slug}`)}
                          className="px-4 py-2.5 border border-[#064E3B] text-[#064E3B] hover:bg-[#FAF8F1] text-sm font-medium rounded-sm cursor-pointer"
                        >
                          {t.viewDetails}
                        </button>
                        <button
                          type="button"
                          disabled={pkg.status === 'sold_out'}
                          onClick={openDemoModal}
                          className="px-5 py-2.5 bg-[#064E3B] text-[#FAF8F1] hover:bg-[#022C22] disabled:opacity-50 text-sm font-semibold rounded-sm cursor-pointer"
                        >
                          {pkg.status === 'sold_out' ? t.soldOut : t.bookNow}
                        </button>
                        <a
                          href={waLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 sm:px-4 py-2.5 text-sm font-medium text-[#064E3B] hover:text-[#C6A15B]"
                        >
                          <MessageCircle className="w-4 h-4 shrink-0" />
                          <span>WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <div className="p-6 bg-white border border-[#202824]/12 space-y-2">
          <h3 className="text-sm font-semibold text-[#022C22]">{t.packageDisclaimerTitle}</h3>
          <p className="text-sm text-[#202824]/75 leading-relaxed">{disclaimer}</p>
        </div>
      </section>
    </div>
  );
}

export function HajjPackagesPage() {
  const { lang, navigate, site, openDemoModal } = useApp();
  const t = UI_COPY[lang];
  const hajjPackages = site.packages.filter((p) => p.type === 'hajj');
  const waHajj = buildWhatsAppUrl(
    site.settings.whatsappNumber,
    lang === 'ar'
      ? 'السلام عليكم، أرجو إشعاري عند فتح باب التسجيل لباقات الحج.'
      : 'Assalamu Alaikum, please notify me when Hajj package registration reopens.'
  );

  return (
    <div>
      <section className="relative bg-[#022C22] text-[#FAF8F1] py-20 lg:py-24 overflow-hidden">
        <div className="absolute inset-0 opacity-25">
          <SafeImage
            src={IMAGE_PATHS.heroKaabah}
            alt="Masjid al-Haram in Makkah"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-5">
            <p className="text-xs text-[#C6A15B] font-medium inline-flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 shrink-0" />
              <span>{lang === 'ar' ? 'الحج' : 'Hajj Pilgrimage'}</span>
            </p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold">
            {site.settings.hajjRegistrationOpen
              ? lang === 'ar'
                ? 'باقات الحج'
                : 'Hajj Packages'
              : t.hajjClosedTitle}
          </h1>
          <p className="text-base text-[#FAF8F1]/85 leading-relaxed">
            {lang === 'ar' ? site.settings.hajjNoticeAr : site.settings.hajjNoticeEn}
          </p>
          <div className="pt-2 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => navigate('/book?type=hajj_waitlist')}
              className="px-6 py-3 bg-[#C6A15B] text-[#022C22] hover:bg-[#d4b26f] text-sm font-semibold rounded-sm cursor-pointer"
            >
              {t.notifyHajj}
            </button>
            <a
              href={waHajj}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 border border-[#FAF8F1]/40 text-[#FAF8F1] hover:bg-[#FAF8F1]/10 text-sm font-medium rounded-sm"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{t.chatWhatsApp}</span>
            </a>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-8">
        {hajjPackages.length > 0 && site.settings.hajjRegistrationOpen ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {hajjPackages.map((pkg) => (
              <div key={pkg.id} className="bg-white border border-[#202824]/10 p-6 space-y-4">
                <h2 className="font-display text-2xl font-semibold text-[#022C22]">
                  {lang === 'ar' ? pkg.titleAr : pkg.titleEn}
                </h2>
                <p className="text-sm text-[#202824]/75">
                  {lang === 'ar' ? pkg.summaryAr : pkg.summaryEn}
                </p>
                <p className="text-2xl font-semibold text-[#064E3B] tabular-nums">
                  {formatNaira(pkg.priceNgn, lang)}
                </p>
                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => navigate(`/packages/${pkg.slug}`)}
                    className="px-4 py-2.5 border border-[#064E3B] text-[#064E3B] text-sm font-medium rounded-sm cursor-pointer"
                  >
                    {t.viewDetails}
                  </button>
                  <button
                    type="button"
                    onClick={openDemoModal}
                    className="px-5 py-2.5 bg-[#064E3B] text-[#FAF8F1] text-sm font-semibold rounded-sm cursor-pointer"
                  >
                    {t.applyForHajj}
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="max-w-3xl space-y-4">
            <h2 className="font-display text-3xl font-semibold text-[#022C22]">
              {lang === 'ar'
                ? 'استعد مبكراً بينما التسجيل مغلق'
                : 'Prepare Early While Registration Is Closed'}
            </h2>
            <p className="text-sm sm:text-base text-[#202824]/80 leading-relaxed">
              {lang === 'ar'
                ? 'لا نعرض حالياً أي أسعار غير مؤكدة للحج. يمكنك الاطلاع على دليل الحج لدينا لفهم المناسك الأساسية أو تسجيل اهتمامك ليتواصل معك فريقنا فور إعادة فتح التسجيل.'
                : 'We do not publish unconfirmed Hajj pricing. While registration is closed, you may read our Hajj preparation guide or submit an enquiry so our team can notify you as soon as future registration details are released.'}
            </p>
            <button
              type="button"
              onClick={() => navigate('/hajj-guide')}
              className="px-5 py-2.5 border border-[#064E3B] text-[#064E3B] hover:bg-white text-sm font-medium rounded-sm cursor-pointer"
            >
              {t.navHajjGuide}
            </button>
          </div>
        )}
      </section>
    </div>
  );
}

export function PackageDetailPage({ slug }: { slug: string }) {
  const { lang, navigate, site, getContentText, openDemoModal } = useApp();
  const t = UI_COPY[lang];
  const pkg = site.packages.find((p) => p.slug === slug);

  const disclaimer = getContentText(
    'package_disclaimer',
    'Final flights, visa arrangements, accommodation, feeding, baggage and Ziyaarah arrangements are subject to the final written itinerary and applicable travel requirements. Confirmed inclusions and payment conditions will be provided before payment.',
    'تخضع الرحلات النهائية وترتيبات التأشيرة والإقامة والوجبات والأمتعة والزيارات للبرنامج المكتوب النهائي ومتطلبات السفر المعمول بها. سيتم تقديم التفاصيل المؤكدة وشروط السداد قبل الدفع.'
  );

  if (!pkg) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center space-y-5">
        <h1 className="font-display text-3xl font-semibold text-[#022C22]">
          {lang === 'ar' ? 'الباقة غير متوفرة' : 'Package Not Available'}
        </h1>
        <p className="text-sm text-[#202824]/75">
          {lang === 'ar'
            ? 'قد تكون هذه الباقة قيد المراجعة أو غير منشورة حالياً.'
            : 'This package may currently be awaiting verification or has been archived.'}
        </p>
        <button
          type="button"
          onClick={() => navigate('/umrah')}
          className="px-6 py-3 bg-[#064E3B] text-[#FAF8F1] text-sm font-semibold rounded-sm cursor-pointer"
        >
          {t.explorePackages}
        </button>
      </div>
    );
  }

  const inclusions = lang === 'ar' ? pkg.inclusionsAr : pkg.inclusionsEn;
  const waHref = buildWhatsAppUrl(
    site.settings.whatsappNumber,
    lang === 'ar'
      ? `السلام عليكم، أرغب في الاستفسار عن باقة ${pkg.titleAr} (${formatNaira(pkg.priceNgn, lang)}).`
      : `Assalamu Alaikum, I would like to enquire about ${pkg.titleEn} (${formatNaira(pkg.priceNgn, lang)}).`
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      <button
        type="button"
        onClick={() => navigate(pkg.type === 'hajj' ? '/hajj' : '/umrah')}
        className="inline-flex items-center gap-2 text-sm text-[#064E3B] hover:text-[#C6A15B] cursor-pointer"
      >
        <ArrowLeft className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
        <span>{pkg.type === 'hajj' ? t.navHajj : t.navUmrah}</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-7 space-y-8 min-w-0">
          <div className="aspect-[16/10] overflow-hidden bg-[#022C22]">
            <SafeImage
              src={pkg.imageUrl}
              alt={lang === 'ar' ? pkg.titleAr : pkg.titleEn}
              className="w-full h-full object-cover"
              priority
            />
          </div>

          <div className="space-y-4">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#022C22]">
              {lang === 'ar' ? 'المشمولات المرجعية للباقة' : 'Reference Package Inclusions'}
            </h2>
            <ul className="divide-y divide-[#202824]/10 border-y border-[#202824]/10">
              {inclusions.map((inc) => (
                <li key={inc} className="py-3.5 flex items-start gap-3 text-sm text-[#202824]/85">
                  <Check className="w-4 h-4 text-[#C6A15B] shrink-0 mt-0.5" />
                  <span className="min-w-0">{inc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-5 sm:p-6 bg-white border border-[#202824]/12 space-y-2">
            <h3 className="text-sm font-semibold text-[#022C22]">{t.packageDisclaimerTitle}</h3>
            <p className="text-sm text-[#202824]/75 leading-relaxed">{disclaimer}</p>
          </div>
        </div>

        <aside className="lg:col-span-5 min-w-0 bg-white border border-[#202824]/12 p-5 sm:p-7 space-y-6 lg:sticky lg:top-24">
          <div className="space-y-2">
            <p className="text-xs text-[#202824]/65">
              {lang === 'ar' ? pkg.travelPeriodAr : pkg.travelPeriodEn}
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#022C22] break-words">
              {lang === 'ar' ? pkg.titleAr : pkg.titleEn}
            </h1>
            <p className="text-sm text-[#202824]/78 leading-relaxed pt-1">
              {lang === 'ar' ? pkg.summaryAr : pkg.summaryEn}
            </p>
          </div>

          <div className="py-5 border-y border-[#202824]/10">
            <p className="text-xs text-[#202824]/60 mb-1">
              {lang === 'ar' ? 'السعر المعلن' : 'Advertised Price'}
            </p>
            <p className="text-3xl sm:text-4xl font-semibold text-[#064E3B] tabular-nums break-words">
              {formatNaira(pkg.priceNgn, lang)}
            </p>
            <p className="text-xs text-[#202824]/65 mt-1">
              {lang === 'ar' ? pkg.priceNoteAr : pkg.priceNoteEn}
            </p>
          </div>

          <div className="space-y-3">
            <button
              type="button"
              disabled={pkg.status === 'sold_out'}
              onClick={openDemoModal}
              className="w-full py-3.5 bg-[#064E3B] text-[#FAF8F1] hover:bg-[#022C22] disabled:opacity-50 text-sm font-semibold rounded-sm cursor-pointer"
            >
              {pkg.status === 'sold_out'
                ? t.soldOut
                : pkg.type === 'hajj'
                ? t.applyForHajj
                : t.applyForUmrah}
            </button>
            <button
              type="button"
              onClick={() => navigate(`/book?type=${pkg.type}&package=${encodeURIComponent(pkg.id)}`)}
              className="w-full py-3 border border-[#202824]/20 text-[#202824] hover:bg-[#FAF8F1] text-sm font-medium rounded-sm cursor-pointer"
            >
              {t.openBookingForm}
            </button>
            <a
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 border border-[#064E3B] text-[#064E3B] hover:bg-[#FAF8F1] text-sm font-medium rounded-sm inline-flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              <span>{t.chatWhatsApp}</span>
            </a>
          </div>

          <div className="space-y-2 text-xs text-[#202824]/70 leading-relaxed pt-2">
            <p className="font-semibold text-[#022C22]">
              {lang === 'ar' ? 'آلية السداد' : 'Payment Process'}
            </p>
            <p>
              {lang === 'ar' ? site.settings.bankInstructionsAr : site.settings.bankInstructionsEn}
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
