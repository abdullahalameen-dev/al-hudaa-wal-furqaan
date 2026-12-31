import { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Compass,
  HeartHandshake,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { IMAGE_PATHS, JOURNEY_STEPS } from '../../shared/seedData.ts';
import { SafeImage } from '../components/SafeImage.tsx';
import { useApp } from '../context/AppContext.tsx';
import { UI_COPY, buildWhatsAppUrl, formatNaira } from '../lib/i18n.ts';

export function HomePage() {
  const { lang, navigate, site, getContentText } = useApp();
  const t = UI_COPY[lang];
  const [testimonialPage, setTestimonialPage] = useState(0);
  const [openFaqId, setOpenFaqId] = useState<string | null>(site.faqs[0]?.id || null);

  const heroHeading = getContentText(
    'hero_heading',
    'Your Journey to the Holy Land, Guided with Care.',
    'رحلتك إلى الأراضي المقدسة، برعاية وإرشاد.'
  );
  const heroSubtitle = getContentText(
    'hero_subtitle',
    'Begin your Hajj or Umrah journey with organised travel support, careful guidance, comfortable arrangements and a team committed to serving the Guests of Allah with sincerity, integrity and compassion.',
    'ابدأ رحلة الحج أو العمرة بدعم سفر منظم وإرشاد دقيق وترتيبات مريحة وفريق ملتزم بخدمة ضيوف الرحمن بإخلاص ونزاهة ورحمة.'
  );
  const packageDisclaimer = getContentText(
    'package_disclaimer',
    'Final flights, visa arrangements, accommodation, feeding, baggage and Ziyaarah arrangements are subject to the final written itinerary and applicable travel requirements. Confirmed inclusions and payment conditions will be provided before payment.',
    'تخضع الرحلات النهائية وترتيبات التأشيرة والإقامة والوجبات والأمتعة والزيارات للبرنامج المكتوب النهائي ومتطلبات السفر المعمول بها. سيتم تقديم التفاصيل المؤكدة وشروط السداد قبل الدفع.'
  );

  const waHero = buildWhatsAppUrl(
    site.settings.whatsappNumber,
    lang === 'ar'
      ? 'السلام عليكم، أود التحدث مع فريق الهدى والفرقان حول رحلة الحج أو العمرة.'
      : 'Assalamu Alaikum, I would like to speak with AL-HUDAA WAL-FURQAAN about a Hajj or Umrah journey.'
  );

  const perPage = 3;
  const pageCount = Math.max(1, Math.ceil(site.testimonials.length / perPage));
  const visibleTestimonials = site.testimonials.slice(
    testimonialPage * perPage,
    testimonialPage * perPage + perPage
  );

  const whyItems = [
    {
      num: '01',
      titleEn: 'Transparent Guidance',
      titleAr: 'إرشاد شفاف وواضح',
      descEn:
        'Clear package information, documented expectations and helpful communication before payment.',
      descAr: 'معلومات واضحة حول الباقات وتفاصيل موثقة وتواصل مساعد قبل الدفع.',
    },
    {
      num: '02',
      titleEn: 'Organised Arrangements',
      titleAr: 'ترتيبات منظمة',
      descEn:
        'Support for documentation, flights, accommodation, transfers and scheduled pilgrimage activities.',
      descAr: 'دعم للوثائق والطيران والإقامة والمواصلات والزيارات المجدولة.',
    },
    {
      num: '03',
      titleEn: 'Pilgrim Education',
      titleAr: 'توعية الحجاج والمعتمرين',
      descEn:
        'Practical orientation designed to help first-time and returning pilgrims prepare properly.',
      descAr: 'توجيه عملي يساعد المسافرين لأول مرة والعائدين على الاستعداد السليم.',
    },
    {
      num: '04',
      titleEn: 'Compassionate Service',
      titleAr: 'خدمة كريمة ورحيمة',
      descEn:
        'Respectful assistance shaped by sincerity, accountability and care for every traveller.',
      descAr: 'مساعدة محترمة قائمة على الإخلاص والمساءلة والاهتمام بكل مسافر.',
    },
  ];

  const umrahPackages = site.packages.filter((p) => p.type === 'umrah');

  return (
    <div>
      {/* Hero Section — Dominant 16:9 visual focal anchor with measured scrim */}
      <section className="relative overflow-hidden bg-[#022C22] text-[#FAF8F1]">
        <div className="absolute inset-0">
          <SafeImage
            src={IMAGE_PATHS.heroKaabah}
            alt="The Holy Ka'bah inside Masjid al-Haram in Makkah at twilight"
            className="w-full h-full object-cover object-center"
            priority
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#022C22]/92 via-[#022C22]/65 to-[#022C22]/45"
            aria-hidden="true"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32 lg:py-36">
          <div className="max-w-3xl space-y-6">
            <p className="text-xs sm:text-sm tracking-wide text-[#C6A15B] font-medium">
              {lang === 'ar'
                ? `${site.settings.companyNameAr} · رقم السجل: ${site.settings.cacNumber}`
                : `AL-HUDAA WAL-FURQAAN · Osogbo, Nigeria · RC: ${site.settings.cacNumber}`}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[62px] font-semibold leading-[1.08] tracking-tight text-[#FAF8F1]">
              {heroHeading}
            </h1>
            <p className="text-base sm:text-lg text-[#FAF8F1]/88 leading-relaxed max-w-2xl">
              {heroSubtitle}
            </p>
            <div className="pt-3 flex flex-wrap items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => navigate('/umrah')}
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 bg-[#C6A15B] text-[#022C22] hover:bg-[#d4b26f] text-sm font-semibold rounded-sm transition-colors cursor-pointer"
              >
                <span>{t.explorePackages}</span>
                <ArrowRight className={`w-4 h-4 shrink-0 ${lang === 'ar' ? 'rotate-180' : ''}`} />
              </button>
              <button
                type="button"
                onClick={() => navigate('/book')}
                className="inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3.5 border border-[#FAF8F1]/45 text-[#FAF8F1] hover:bg-[#FAF8F1]/10 text-sm font-medium rounded-sm transition-colors cursor-pointer"
              >
                <span>{t.bookJourney}</span>
              </button>
              <a
                href={waHero}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-2 sm:px-4 py-3 text-[#FAF8F1]/90 hover:text-[#C6A15B] text-sm font-medium transition-colors"
              >
                <MessageCircle className="w-4 h-4 text-[#C6A15B] shrink-0" />
                <span>{t.chatWhatsApp}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Strip — Verified company details only */}
      <section className="bg-white border-b border-[#202824]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#064E3B] shrink-0 mt-0.5" strokeWidth={1.6} />
              <div>
                <p className="font-semibold text-[#022C22]">
                  {lang === 'ar' ? 'شركة مسجلة رسمياً' : 'CAC Registered Company'}
                </p>
                <p className="text-[#202824]/70 tabular-nums">
                  {lang === 'ar' ? `رقم السجل: ${site.settings.cacNumber}` : `RC: ${site.settings.cacNumber}`}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <Compass className="w-5 h-5 text-[#064E3B] shrink-0 mt-0.5" strokeWidth={1.6} />
              <div>
                <p className="font-semibold text-[#022C22]">
                  {lang === 'ar' ? 'متخصصون في الحج والعمرة' : 'Hajj & Umrah Focused'}
                </p>
                <p className="text-[#202824]/70">
                  {lang === 'ar' ? 'خدمات مخصصة لضيوف الرحمن' : 'Dedicated pilgrimage services'}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <BookOpen className="w-5 h-5 text-[#064E3B] shrink-0 mt-0.5" strokeWidth={1.6} />
              <div>
                <p className="font-semibold text-[#022C22]">
                  {lang === 'ar' ? 'إرشاد شرعي متوازن' : 'Shari’ah-Conscious Guidance'}
                </p>
                <p className="text-[#202824]/70">
                  {lang === 'ar' ? 'وفق القرآن والسنة' : 'Practical orientation & etiquette'}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <HeartHandshake className="w-5 h-5 text-[#064E3B] shrink-0 mt-0.5" strokeWidth={1.6} />
              <div>
                <p className="font-semibold text-[#022C22]">
                  {lang === 'ar' ? 'دعم سفر مخصص' : 'Dedicated Travel Support'}
                </p>
                <p className="text-[#202824]/70">
                  {lang === 'ar' ? 'من أوسوجبو حتى العودة' : 'From Osogbo to safe return'}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Travel With Us — Editorial numbered layout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="max-w-2xl mb-12 space-y-3">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#022C22]">
            {t.whyTravelTitle}
          </h2>
          <p className="text-[#202824]/75 text-base leading-relaxed">{t.whyTravelSub}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10">
          {whyItems.map((item) => (
            <div
              key={item.num}
              className="pt-6 border-t border-[#C6A15B]/60 space-y-3"
            >
              <span className="font-display text-2xl font-semibold text-[#C6A15B] tabular-nums">
                {item.num}.
              </span>
              <h3 className="text-lg font-semibold text-[#022C22]">
                {lang === 'ar' ? item.titleAr : item.titleEn}
              </h3>
              <p className="text-sm text-[#202824]/75 leading-relaxed">
                {lang === 'ar' ? item.descAr : item.descEn}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Umrah Packages Showcase + Hajj Registration Closed Notice */}
      <section className="bg-white border-y border-[#202824]/8 py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-3">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#022C22]">
                {t.featuredPackagesTitle}
              </h2>
              <p className="text-base text-[#202824]/75 leading-relaxed">
                {t.featuredPackagesSub}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/umrah')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#064E3B] hover:text-[#C6A15B] transition-colors cursor-pointer self-start md:self-auto"
            >
              <span>{lang === 'ar' ? 'عرض جميع باقات العمرة' : 'View all Umrah packages'}</span>
              <ArrowRight className={`w-4 h-4 shrink-0 ${lang === 'ar' ? 'rotate-180' : ''}`} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {umrahPackages.map((pkg) => (
              <article
                key={pkg.id}
                className="flex flex-col min-w-0 bg-[#FAF8F1] border border-[#202824]/10 overflow-hidden"
              >
                <div className="aspect-[4/3] overflow-hidden bg-[#022C22]">
                  <SafeImage
                    src={pkg.imageUrl}
                    alt={lang === 'ar' ? pkg.titleAr : pkg.titleEn}
                    fallbackTitle={lang === 'ar' ? pkg.titleAr : pkg.titleEn}
                    className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <div className="p-5 sm:p-6 flex flex-col flex-1 gap-4 min-w-0">
                  <div className="space-y-1.5 min-w-0">
                    <p className="text-xs text-[#202824]/65 flex flex-wrap items-center gap-x-2 gap-y-0.5">
                      <span>{lang === 'ar' ? pkg.travelPeriodAr : pkg.travelPeriodEn}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {pkg.status === 'sold_out'
                          ? t.soldOut
                          : lang === 'ar'
                          ? 'استفسار مفتوح'
                          : 'Enquiry Open'}
                      </span>
                    </p>
                    <h3 className="font-display text-2xl font-semibold text-[#022C22] break-words">
                      {lang === 'ar' ? pkg.titleAr : pkg.titleEn}
                    </h3>
                  </div>

                  <p className="text-sm text-[#202824]/75 leading-relaxed line-clamp-3">
                    {lang === 'ar' ? pkg.summaryAr : pkg.summaryEn}
                  </p>

                  <div className="mt-auto pt-4 border-t border-[#202824]/10 flex flex-wrap items-baseline justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xl sm:text-2xl font-semibold text-[#064E3B] tabular-nums">
                        {formatNaira(pkg.priceNgn, lang)}
                      </p>
                      <p className="text-xs text-[#202824]/60">{t.perPerson}</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => navigate(`/packages/${pkg.slug}`)}
                      className="px-4 py-2.5 text-sm font-medium bg-[#064E3B] text-[#FAF8F1] hover:bg-[#022C22] rounded-sm transition-colors cursor-pointer"
                    >
                      {t.viewDetails}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-6 text-xs text-[#202824]/65 leading-relaxed max-w-4xl">
            {packageDisclaimer}
          </p>

          {/* Hajj Registration Closed Feature Panel */}
          <div className="mt-14 bg-[#022C22] islamic-lattice-subtle text-[#FAF8F1] p-6 sm:p-10 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6 sm:gap-8">
            <div className="max-w-2xl space-y-3 min-w-0">
              <p className="text-xs tracking-wide text-[#C6A15B] font-medium inline-flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5 shrink-0" />
                <span>{lang === 'ar' ? 'تحديث باقات الحج' : 'Hajj Package Notice'}</span>
              </p>
              <h3 className="font-display text-2xl sm:text-4xl font-semibold text-[#FAF8F1]">
                {site.settings.hajjRegistrationOpen
                  ? lang === 'ar'
                    ? 'التسجيل للحج مفتوح الآن'
                    : 'Hajj Registration Is Now Open'
                  : t.hajjClosedTitle}
              </h3>
              <p className="text-sm sm:text-base text-[#FAF8F1]/80 leading-relaxed">
                {lang === 'ar' ? site.settings.hajjNoticeAr : site.settings.hajjNoticeEn}
              </p>
            </div>
            <div className="w-full sm:w-auto shrink-0">
              <button
                type="button"
                onClick={() => navigate('/book?type=hajj_waitlist')}
                className="w-full sm:w-auto px-5 sm:px-6 py-3.5 bg-[#C6A15B] text-[#022C22] hover:bg-[#d4b26f] text-sm font-semibold rounded-sm transition-colors text-center cursor-pointer"
              >
                {t.notifyHajj}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Six-Step Journey Timeline */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="max-w-2xl mb-14 space-y-3">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#022C22]">
            {t.journeyProcessTitle}
          </h2>
          <p className="text-base text-[#202824]/75 leading-relaxed">
            {t.journeyProcessSub}
          </p>
        </div>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10">
          {JOURNEY_STEPS.map((s) => (
            <li key={s.step} className="pt-5 border-t border-[#202824]/15 space-y-2.5">
              <span className="text-xs font-semibold tracking-wider text-[#C6A15B] tabular-nums">
                {lang === 'ar' ? `الخطوة ${s.step}` : `Step ${s.step}`}
              </span>
              <h3 className="text-lg font-semibold text-[#022C22]">
                {lang === 'ar' ? s.titleAr : s.titleEn}
              </h3>
              <p className="text-sm text-[#202824]/75 leading-relaxed">
                {lang === 'ar' ? s.descAr : s.descEn}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* Educational Guides Split Section */}
      <section className="bg-[#064E3B] text-[#FAF8F1] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#FAF8F1]">
                {t.educationalTitle}
              </h2>
              <p className="text-base text-[#FAF8F1]/80 leading-relaxed">
                {t.educationalSub}
              </p>
            </div>

            <div className="space-y-4">
              {[
                {
                  to: '/umrah-guide',
                  titleEn: 'How to Perform Umrah',
                  titleAr: 'كيفية أداء العمرة',
                  descEn: 'Ihram, Tawaf, Sa’i, and completing the rites with calm focus.',
                  descAr: 'الإحرام والطواف والسعي وإتمام المناسك بسكينة.',
                },
                {
                  to: '/hajj-guide',
                  titleEn: 'Understanding the Hajj Journey',
                  titleAr: 'فهم رحلة الحج',
                  descEn: 'The key stations of Mina, Arafah, Muzdalifah, and Makkah.',
                  descAr: 'المشاعر الأساسية في منى وعرفات ومزدلفة ومكة.',
                },
                {
                  to: '/resources',
                  titleEn: 'Preparation Checklist',
                  titleAr: 'قائمة الاستعداد والأمتعة',
                  descEn: 'Travel documents, Ihram essentials, and health reminders.',
                  descAr: 'الوثائق ومستلزمات الإحرام والإرشادات الصحية.',
                },
              ].map((g) => (
                <button
                  key={g.to}
                  type="button"
                  onClick={() => navigate(g.to)}
                  className="w-full text-start p-5 bg-[#022C22]/55 hover:bg-[#022C22] border border-[#FAF8F1]/12 transition-colors flex items-center justify-between gap-4 cursor-pointer"
                >
                  <div className="min-w-0">
                    <p className="font-semibold text-[#FAF8F1]">
                      {lang === 'ar' ? g.titleAr : g.titleEn}
                    </p>
                    <p className="text-sm text-[#FAF8F1]/75 mt-1">
                      {lang === 'ar' ? g.descAr : g.descEn}
                    </p>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 text-[#C6A15B] shrink-0 ${lang === 'ar' ? 'rotate-180' : ''}`}
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 overflow-hidden min-h-[320px]">
            <SafeImage
              src={IMAGE_PATHS.ihramPrep}
              alt="Neatly folded white Ihram garment, leather journal, and prayer beads prepared for pilgrimage"
              fallbackTitle={t.educationalTitle}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Genuine Testimonials */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl space-y-2">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#022C22]">
              {t.testimonialsTitle}
            </h2>
            <p className="text-sm text-[#202824]/65 leading-relaxed">
              {t.testimonialsNote}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() =>
                setTestimonialPage((p) => (p - 1 + pageCount) % pageCount)
              }
              aria-label="Previous testimonials"
              className="w-10 h-10 inline-flex items-center justify-center border border-[#202824]/20 text-[#022C22] hover:bg-white transition-colors cursor-pointer"
            >
              <ChevronLeft className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
            </button>
            <span className="text-xs text-[#202824]/70 tabular-nums min-w-[44px] text-center">
              {testimonialPage + 1} / {pageCount}
            </span>
            <button
              type="button"
              onClick={() => setTestimonialPage((p) => (p + 1) % pageCount)}
              aria-label="Next testimonials"
              className="w-10 h-10 inline-flex items-center justify-center border border-[#202824]/20 text-[#022C22] hover:bg-white transition-colors cursor-pointer"
            >
              <ChevronRight className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {visibleTestimonials.map((item) => (
            <figure
              key={item.id}
              className="bg-white border border-[#202824]/10 p-7 flex flex-col justify-between gap-6"
            >
              <blockquote className="text-sm text-[#202824]/85 leading-relaxed">
                “{lang === 'ar' ? item.quoteAr : item.quoteEn}”
              </blockquote>
              <figcaption className="pt-4 border-t border-[#202824]/10">
                <p className="font-semibold text-[#022C22] text-sm">{item.name}</p>
                <p className="text-xs text-[#202824]/60 mt-0.5">{item.context}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="bg-white border-t border-[#202824]/8 py-20 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#022C22]">
              {t.faqTitle}
            </h2>
            <button
              type="button"
              onClick={() => navigate('/faq')}
              className="text-sm font-semibold text-[#064E3B] hover:text-[#C6A15B] cursor-pointer self-start sm:self-auto"
            >
              {lang === 'ar' ? 'عرض جميع الأسئلة' : 'View full FAQ'}
            </button>
          </div>

          <div className="divide-y divide-[#202824]/12 border-y border-[#202824]/12">
            {site.faqs.slice(0, 5).map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div key={faq.id}>
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                    aria-expanded={isOpen}
                    className="w-full py-5 flex items-center justify-between gap-4 text-start cursor-pointer"
                  >
                    <span className="font-medium text-base text-[#022C22]">
                      {lang === 'ar' ? faq.questionAr : faq.questionEn}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#C6A15B] shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 text-sm text-[#202824]/75 leading-relaxed max-w-3xl">
                      {lang === 'ar' ? faq.answerAr : faq.answerEn}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
        <div className="bg-[#022C22] islamic-lattice-subtle text-[#FAF8F1] px-5 sm:px-12 py-12 sm:py-16 text-center space-y-6">
          <h2 className="font-display text-3xl sm:text-5xl font-semibold max-w-3xl mx-auto break-words">
            {t.finalCtaTitle}
          </h2>
          <p className="text-base text-[#FAF8F1]/80 max-w-2xl mx-auto leading-relaxed">
            {t.finalCtaSub}
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => navigate('/book')}
              className="px-7 py-3.5 bg-[#C6A15B] text-[#022C22] hover:bg-[#d4b26f] text-sm font-semibold rounded-sm transition-colors cursor-pointer"
            >
              {t.bookJourney}
            </button>
            <button
              type="button"
              onClick={() => navigate('/contact')}
              className="px-7 py-3.5 border border-[#FAF8F1]/40 text-[#FAF8F1] hover:bg-[#FAF8F1]/10 text-sm font-medium rounded-sm transition-colors cursor-pointer"
            >
              {t.contactTeam}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
