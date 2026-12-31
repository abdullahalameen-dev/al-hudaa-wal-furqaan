import { ArrowRight } from 'lucide-react';
import {
  CORE_VALUES,
  IMAGE_PATHS,
  MISSION_POINTS_AR,
  MISSION_POINTS_EN,
  SERVICES_LIST,
  VISION_POINTS_AR,
  VISION_POINTS_EN,
} from '../../shared/seedData.ts';
import { SafeImage } from '../components/SafeImage.tsx';
import { useApp } from '../context/AppContext.tsx';
import { UI_COPY } from '../lib/i18n.ts';

export function AboutPage() {
  const { lang, navigate, site, getContentText } = useApp();
  const t = UI_COPY[lang];

  const principle = getContentText(
    'company_principle',
    'To seek the pleasure of Allah by serving His guests with dedication, integrity and compassion.',
    'ابتغاء مرضاة الله تعالى عبر خدمة ضيوفه بإخلاص ونزاهة ورحمة.'
  );

  const missions = lang === 'ar' ? MISSION_POINTS_AR : MISSION_POINTS_EN;
  const visions = lang === 'ar' ? VISION_POINTS_AR : VISION_POINTS_EN;

  return (
    <div>
      <section className="bg-[#022C22] text-[#FAF8F1] py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <p className="text-xs tracking-wide text-[#C6A15B] font-medium">
              {t.cacLabel} {site.settings.cacNumber}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold leading-tight">
              {lang === 'ar'
                ? 'خدمة ضيوف الرحمن بإخلاص وعناية.'
                : 'Serving the Guests of Allah with Sincerity and Care.'}
            </h1>
            <p className="text-base text-[#FAF8F1]/85 leading-relaxed max-w-2xl">
              {lang === 'ar'
                ? 'تدعم الهدى والفرقان لخدمات الحج والعمرة الأفراد والعائلات المستعدين للحج والعمرة. من الاستفسار الأول حتى عودة المسافر، يرتكز منهجنا على التواصل الواضح والتنسيق الدقيق والخدمة الكريمة.'
                : 'AL-HUDAA WAL-FURQAAN HAJJ AND UMRAH SERVICES supports individuals and families preparing for Hajj and Umrah. From the first enquiry to the traveller’s return, our approach is centred on clear communication, careful coordination and respectful service.'}
            </p>
            <p className="text-sm text-[#FAF8F1]/75 leading-relaxed max-w-2xl">
              {lang === 'ar'
                ? 'ندرك أن الحج والعمرة ليسا مجرد سفر دولي، بل هما عبادة تتطلب استعداداً صحيحاً وصبراً وإرشاداً. ولذلك تتمثل مسؤوليتنا في تخفيف أعباء السفر لتتفرغ للهدف الروحي للرحلة.'
                : 'We understand that pilgrimage is more than an international journey. It is an act of worship that requires sound preparation, patience and guidance. Our responsibility is therefore to reduce avoidable travel stress so pilgrims can focus more fully on the spiritual purpose of the journey.'}
            </p>
          </div>
          <div className="lg:col-span-5 aspect-[4/3] overflow-hidden">
            <SafeImage
              src={IMAGE_PATHS.islamicArches}
              alt="Serene Islamic marble arches and geometric stone screens"
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Guiding Principle */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center space-y-4">
        <p className="text-xs tracking-wide text-[#C6A15B] font-semibold">
          {lang === 'ar' ? 'مبدأ الشركة' : 'Company Principle'}
        </p>
        <blockquote className="font-display text-2xl sm:text-4xl text-[#022C22] leading-snug">
          “{principle}”
        </blockquote>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="gold-rule" />
      </div>

      {/* Mission & Vision */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid grid-cols-1 lg:grid-cols-2 gap-14">
        <div className="space-y-6">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#022C22]">
            {lang === 'ar' ? 'رسالتنا' : 'Our Mission'}
          </h2>
          <ol className="divide-y divide-[#202824]/10 border-t border-[#202824]/10">
            {missions.map((line, i) => (
              <li key={line} className="py-4 flex items-baseline gap-4 text-sm text-[#202824]/85 leading-relaxed">
                <span className="text-xs font-semibold text-[#C6A15B] tabular-nums shrink-0">
                  {String(i + 1).padStart(2, '0')}.
                </span>
                <span>{line}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="space-y-6">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#022C22]">
            {lang === 'ar' ? 'رؤيتنا' : 'Our Vision'}
          </h2>
          <ol className="divide-y divide-[#202824]/10 border-t border-[#202824]/10">
            {visions.map((line, i) => (
              <li key={line} className="py-4 flex items-baseline gap-4 text-sm text-[#202824]/85 leading-relaxed">
                <span className="text-xs font-semibold text-[#C6A15B] tabular-nums shrink-0">
                  {String(i + 1).padStart(2, '0')}.
                </span>
                <span>{line}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Core Values */}
      <section className="bg-white border-y border-[#202824]/10 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#022C22] mb-12">
            {lang === 'ar' ? 'قيمنا الأساسية' : 'Our Core Values'}
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
            {CORE_VALUES.map((v) => (
              <div key={v.titleEn} className="pt-5 border-t border-[#C6A15B]/60 space-y-2">
                <h3 className="text-lg font-semibold text-[#022C22]">
                  {lang === 'ar' ? v.titleAr : v.titleEn}
                </h3>
                <p className="text-sm text-[#202824]/75 leading-relaxed">
                  {lang === 'ar' ? v.descAr : v.descEn}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 text-center space-y-5">
        <h2 className="font-display text-3xl font-semibold text-[#022C22]">
          {lang === 'ar' ? 'هل تخطط لرحلتك القادمة؟' : 'Planning your next pilgrimage?'}
        </h2>
        <div className="flex flex-wrap justify-center gap-4">
          <button
            type="button"
            onClick={() => navigate('/umrah')}
            className="px-6 py-3 bg-[#064E3B] text-[#FAF8F1] hover:bg-[#022C22] text-sm font-semibold rounded-sm cursor-pointer"
          >
            {t.explorePackages}
          </button>
          <button
            type="button"
            onClick={() => navigate('/contact')}
            className="px-6 py-3 border border-[#064E3B] text-[#064E3B] hover:bg-white text-sm font-medium rounded-sm cursor-pointer"
          >
            {t.contactTeam}
          </button>
        </div>
      </section>
    </div>
  );
}

export function ServicesPage() {
  const { lang, navigate } = useApp();
  const t = UI_COPY[lang];

  return (
    <div>
      <section className="bg-[#022C22] text-[#FAF8F1] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <h1 className="font-display text-3xl sm:text-5xl font-semibold">
              {lang === 'ar' ? 'خدماتنا' : 'Our Pilgrimage Services'}
            </h1>
            <p className="text-base text-[#FAF8F1]/82 leading-relaxed">
              {lang === 'ar'
                ? 'ترتيبات شاملة ومنظمة تساعد الحجاج والمعتمرين على أداء المناسك بطمأنينة ووضوح.'
                : 'Coordinated support designed to ease avoidable travel stress across every stage of Hajj and Umrah.'}
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
          {SERVICES_LIST.map((srv) => (
            <div key={srv.number} className="pt-6 border-t border-[#202824]/15 space-y-3">
              <span className="font-display text-2xl font-semibold text-[#C6A15B] tabular-nums">
                {srv.number}.
              </span>
              <h2 className="text-2xl font-display font-semibold text-[#022C22]">
                {lang === 'ar' ? srv.titleAr : srv.titleEn}
              </h2>
              <p className="text-sm sm:text-base text-[#202824]/78 leading-relaxed">
                {lang === 'ar' ? srv.descAr : srv.descEn}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 p-6 sm:p-8 bg-white border border-[#202824]/12 space-y-4 max-w-4xl">
          <h3 className="text-lg font-semibold text-[#022C22]">
            {lang === 'ar' ? 'ملاحظة حول خدمات الجهات الخارجية' : 'Important Service Notice'}
          </h3>
          <p className="text-sm text-[#202824]/75 leading-relaxed">
            {lang === 'ar'
              ? 'تخضع التأشيرات وجداول الطيران وخدمات الجهات الخارجية لموافقات وقرارات الجهات المختصة ولا يتم ضمانها تلقائياً عند الاستفسار. يتم تأكيد جميع الشروط والالتزامات كتابياً قبل السداد.'
              : 'Visa approvals, airline schedules, and third-party services remain subject to issuing authorities and operating carriers and cannot be guaranteed upon enquiry. All confirmed inclusions and payment conditions are documented in your written itinerary prior to payment.'}
          </p>
          <button
            type="button"
            onClick={() => navigate('/book')}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#064E3B] text-[#FAF8F1] hover:bg-[#022C22] text-sm font-medium rounded-sm cursor-pointer"
          >
            <span>{t.bookJourney}</span>
            <ArrowRight className={`w-4 h-4 ${lang === 'ar' ? 'rotate-180' : ''}`} />
          </button>
        </div>
      </section>
    </div>
  );
}
