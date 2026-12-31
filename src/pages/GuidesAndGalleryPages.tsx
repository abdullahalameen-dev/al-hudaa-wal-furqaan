import { useEffect, useState } from 'react';
import { CheckSquare, ChevronDown, Square, X } from 'lucide-react';
import type { GalleryItem } from '../../shared/types.ts';
import { SafeImage } from '../components/SafeImage.tsx';
import { useApp } from '../context/AppContext.tsx';
import { UI_COPY } from '../lib/i18n.ts';

function GuideSectionView({
  category,
  titleEn,
  titleAr,
  subEn,
  subAr,
}: {
  category: 'umrah' | 'hajj';
  titleEn: string;
  titleAr: string;
  subEn: string;
  subAr: string;
}) {
  const { lang, site, navigate } = useApp();
  const t = UI_COPY[lang];
  const articles = site.articles.filter((a) => a.category === category);

  return (
    <div>
      <section className="bg-[#022C22] text-[#FAF8F1] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <h1 className="font-display text-3xl sm:text-5xl font-semibold">
              {lang === 'ar' ? titleAr : titleEn}
            </h1>
            <p className="text-base text-[#FAF8F1]/82 leading-relaxed">
              {lang === 'ar' ? subAr : subEn}
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-14">
        {articles.map((article) => {
          const sections = lang === 'ar' ? article.sectionsAr : article.sectionsEn;
          return (
            <article key={article.id} className="space-y-6 pb-12 border-b border-[#202824]/12 last:border-b-0">
              <div className="space-y-2">
                <h2 className="font-display text-3xl font-semibold text-[#022C22]">
                  {lang === 'ar' ? article.titleAr : article.titleEn}
                </h2>
                <p className="text-sm sm:text-base text-[#202824]/75 leading-relaxed">
                  {lang === 'ar' ? article.summaryAr : article.summaryEn}
                </p>
              </div>
              <div className="space-y-6 pt-2">
                {sections.map((sec) => (
                  <div key={sec.heading} className="space-y-2">
                    <h3 className="text-lg font-semibold text-[#064E3B]">{sec.heading}</h3>
                    <p className="text-sm sm:text-base text-[#202824]/82 leading-relaxed">
                      {sec.body}
                    </p>
                  </div>
                ))}
              </div>
            </article>
          );
        })}

        <div className="bg-white border border-[#202824]/12 p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-semibold text-[#022C22]">
              {lang === 'ar' ? 'هل تحتاج إلى توجيه إضافي؟' : 'Preparing for your first pilgrimage?'}
            </h3>
            <p className="text-sm text-[#202824]/75 mt-1">
              {lang === 'ar'
                ? 'نقدم ندوة تحضيرية عملية قبل المغادرة لشرح المناسك والترتيبات.'
                : 'Our pre-departure orientation covers practical logistics, rites, and group timings.'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/book')}
            className="w-full sm:w-auto px-5 py-2.5 bg-[#064E3B] text-[#FAF8F1] hover:bg-[#022C22] text-sm font-semibold rounded-sm cursor-pointer"
          >
            {t.bookJourney}
          </button>
        </div>
      </section>
    </div>
  );
}

export function UmrahGuidePage() {
  return (
    <GuideSectionView
      category="umrah"
      titleEn="Umrah Guide"
      titleAr="دليل العمرة"
      subEn="Step-by-step guidance on Ihram, Tawaf, Sa’i, and exiting Ihram for first-time and returning pilgrims."
      subAr="إرشاد خطوة بخطوة حول الإحرام والطواف والسعي والتحلل."
    />
  );
}

export function HajjGuidePage() {
  return (
    <GuideSectionView
      category="hajj"
      titleEn="Hajj Guide"
      titleAr="دليل الحج"
      subEn="An accessible overview of the sacred stages of Hajj to support early spiritual and practical preparation."
      subAr="نظرة شاملة ومبسطة على مراحل الحج الأساسية للاستعداد الروحي والعملي المبكر."
    />
  );
}

const CHECKLIST_ITEMS = [
  { id: 'passport', en: 'Valid international passport (requested securely only after confirmation)', ar: 'جواز سفر ساري المفعول (يُطلب بأمان لاحقاً بعد التأكيد)' },
  { id: 'visa', en: 'Printed visa copy & flight itinerary', ar: 'نسخة مطبوعة من التأشيرة وجدول الطيران' },
  { id: 'vaccine', en: 'Applicable vaccination records / health card', ar: 'شهادات التطعيم المطلوبة والبطاقة الصحية' },
  { id: 'ihram', en: 'Two sets of breathable Ihram cloth / modest abayas', ar: 'طقمَا إحرام قطنيان / ملابس محتشمة مريحة' },
  { id: 'sandals', en: 'Comfortable worn-in sandals and shoe pouch', ar: 'صندل مريح وحقيبة صغيرة للأحذية' },
  { id: 'unscented', en: 'Unscented soap and personal toiletries for Ihram', ar: 'صابون ومستلزمات غير معطرة لفترة الإحرام' },
  { id: 'meds', en: 'Prescribed personal medications in original packaging', ar: 'الأدوية الشخصية الموصوفة بعبواتها الأصلية' },
  { id: 'adapter', en: 'Compact power bank and universal travel adapter', ar: 'بطارية شحن متنقلة ومحوّل كهرباء' },
  { id: 'prayer', en: 'Light prayer mat and pocket du’a notebook', ar: 'سجادة صلاة خفيفة ودفتر أدعية' },
];

export function ResourcesPage() {
  const { lang, site } = useApp();
  const [checked, setChecked] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('ahf_checklist');
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('ahf_checklist', JSON.stringify(checked));
    } catch {
      // ignore
    }
  }, [checked]);

  const toggle = (id: string) => {
    setChecked((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const prepArticles = site.articles.filter(
    (a) => a.category === 'preparation' || a.category === 'resources'
  );

  return (
    <div>
      <section className="bg-[#022C22] text-[#FAF8F1] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <h1 className="font-display text-3xl sm:text-5xl font-semibold">
              {lang === 'ar' ? 'موارد الحجاج والمعتمرين' : 'Pilgrim Resources & Checklist'}
            </h1>
            <p className="text-base text-[#FAF8F1]/82 leading-relaxed">
              {lang === 'ar'
                ? 'قائمة استعداد تفاعلية محفوظة على جهازك مع إرشادات الوثائق والأمتعة.'
                : 'Interactive packing checklist saved on your device alongside travel document and preparation guidance.'}
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-14">
        <div className="bg-white border border-[#202824]/12 p-6 sm:p-8 space-y-6">
          <div className="flex items-baseline justify-between gap-4 border-b border-[#202824]/10 pb-4">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#022C22]">
              {lang === 'ar' ? 'قائمة الاستعداد الشخصية' : 'Personal Preparation Checklist'}
            </h2>
            <span className="text-xs font-medium text-[#064E3B] tabular-nums">
              {checked.length} / {CHECKLIST_ITEMS.length}
            </span>
          </div>
          <ul className="divide-y divide-[#202824]/8">
            {CHECKLIST_ITEMS.map((item) => {
              const isDone = checked.includes(item.id);
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => toggle(item.id)}
                    className="w-full py-3.5 flex items-center gap-3 text-start hover:bg-[#FAF8F1] px-2 transition-colors cursor-pointer"
                  >
                    {isDone ? (
                      <CheckSquare className="w-5 h-5 text-[#064E3B] shrink-0" />
                    ) : (
                      <Square className="w-5 h-5 text-[#202824]/40 shrink-0" />
                    )}
                    <span
                      className={`text-sm min-w-0 ${
                        isDone ? 'line-through text-[#202824]/50' : 'text-[#202824]'
                      }`}
                    >
                      {lang === 'ar' ? item.ar : item.en}
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>
          {checked.length > 0 && (
            <button
              type="button"
              onClick={() => setChecked([])}
              className="text-xs text-[#202824]/65 hover:text-[#064E3B] underline cursor-pointer"
            >
              {lang === 'ar' ? 'إعادة تعيين القائمة' : 'Reset checklist'}
            </button>
          )}
        </div>

        {prepArticles.map((art) => (
          <article key={art.id} className="space-y-5">
            <h2 className="font-display text-3xl font-semibold text-[#022C22]">
              {lang === 'ar' ? art.titleAr : art.titleEn}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {(lang === 'ar' ? art.sectionsAr : art.sectionsEn).map((sec) => (
                <div key={sec.heading} className="pt-4 border-t border-[#C6A15B]/55 space-y-2">
                  <h3 className="font-semibold text-[#022C22]">{sec.heading}</h3>
                  <p className="text-sm text-[#202824]/78 leading-relaxed">{sec.body}</p>
                </div>
              ))}
            </div>
          </article>
        ))}
      </section>
    </div>
  );
}

export function GalleryPage() {
  const { lang, site } = useApp();
  const [filter, setFilter] = useState<'all' | GalleryItem['category']>('all');
  const [selected, setSelected] = useState<GalleryItem | null>(null);

  const categories: { id: 'all' | GalleryItem['category']; en: string; ar: string }[] = [
    { id: 'all', en: 'All', ar: 'الكل' },
    { id: 'makkah', en: 'Makkah', ar: 'مكة' },
    { id: 'madinah', en: 'Madinah', ar: 'المدينة' },
    { id: 'architecture', en: 'Architecture', ar: 'العمارة' },
    { id: 'accommodation', en: 'Accommodation', ar: 'الإقامة' },
    { id: 'preparation', en: 'Preparation', ar: 'الاستعداد' },
    { id: 'groups', en: 'Agency Groups', ar: 'مجموعاتنا' },
  ];

  const items =
    filter === 'all' ? site.gallery : site.gallery.filter((g) => g.category === filter);

  return (
    <div>
      <section className="bg-[#022C22] text-[#FAF8F1] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <h1 className="font-display text-3xl sm:text-5xl font-semibold">
              {lang === 'ar' ? 'معرض الصور' : 'Gallery'}
            </h1>
            <p className="text-base text-[#FAF8F1]/82 leading-relaxed">
              {lang === 'ar'
                ? 'صور معمارية توضيحية لمكة والمدينة والإقامة ومستلزمات الإحرام. لا تُعرض الصور التوضيحية كصور مجموعات سابقة للوكالة.'
                : 'Illustrative architectural imagery of Makkah, Madinah, hospitality, and pilgrimage preparation. Illustrative photographs are never presented as agency group photos.'}
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-10">
        <div className="flex flex-wrap items-center gap-2 border-b border-[#202824]/10 pb-4">
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setFilter(cat.id)}
              className={`px-3.5 sm:px-4 py-2 text-xs font-medium rounded-sm transition-colors cursor-pointer ${
                filter === cat.id
                  ? 'bg-[#064E3B] text-[#FAF8F1]'
                  : 'bg-white border border-[#202824]/15 text-[#202824] hover:border-[#064E3B]'
              }`}
            >
              {lang === 'ar' ? cat.ar : cat.en}
            </button>
          ))}
        </div>

        {items.length === 0 ? (
          <div className="p-12 bg-white border border-[#202824]/10 text-center text-sm text-[#202824]/70">
            {lang === 'ar'
              ? 'لا توجد صور منشورة في هذا التصنيف حالياً.'
              : 'No photographs have been published in this category yet.'}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {items.map((item) => (
              <figure key={item.id} className="bg-white border border-[#202824]/10 overflow-hidden">
                <button
                  type="button"
                  onClick={() => setSelected(item)}
                  className="block w-full aspect-[4/3] overflow-hidden cursor-pointer bg-[#022C22]"
                >
                  <SafeImage
                    src={item.imageUrl}
                    alt={lang === 'ar' ? item.titleAr : item.titleEn}
                    fallbackTitle={lang === 'ar' ? item.titleAr : item.titleEn}
                    className="w-full h-full object-cover hover:scale-[1.03] transition-transform duration-500"
                  />
                </button>
                <figcaption className="p-5 space-y-1">
                  <p className="font-semibold text-sm text-[#022C22]">
                    {lang === 'ar' ? item.titleAr : item.titleEn}
                  </p>
                  <p className="text-xs text-[#202824]/65 leading-relaxed">
                    {lang === 'ar' ? item.captionAr : item.captionEn}
                  </p>
                </figcaption>
              </figure>
            ))}
          </div>
        )}
      </section>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#022C22]/90 flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="max-w-4xl w-full bg-white overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-3 border-b border-[#202824]/10">
              <p className="font-semibold text-sm text-[#022C22]">
                {lang === 'ar' ? selected.titleAr : selected.titleEn}
              </p>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="p-1.5 text-[#202824] hover:text-[#064E3B] cursor-pointer"
                aria-label="Close image preview"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="max-h-[70vh] overflow-hidden bg-[#022C22]">
              <SafeImage
                src={selected.imageUrl}
                alt={lang === 'ar' ? selected.titleAr : selected.titleEn}
                className="w-full h-full object-contain max-h-[70vh]"
              />
            </div>
            <p className="px-5 py-3 text-xs text-[#202824]/70">
              {lang === 'ar' ? selected.captionAr : selected.captionEn}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

export function FaqPage() {
  const { lang, site, navigate } = useApp();
  const t = UI_COPY[lang];
  const [openId, setOpenId] = useState<string | null>(site.faqs[0]?.id || null);

  return (
    <div>
      <section className="bg-[#022C22] text-[#FAF8F1] py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <h1 className="font-display text-3xl sm:text-5xl font-semibold">{t.faqTitle}</h1>
            <p className="text-base text-[#FAF8F1]/82 leading-relaxed">
              {lang === 'ar'
                ? 'إجابات واضحة على الأسئلة الشائعة حول الحجز والباقات والاستعداد للسفر.'
                : 'Clear answers to common questions about enquiries, Hajj availability, Umrah inclusions, and preparing for travel.'}
            </p>
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 space-y-10">
        <div className="divide-y divide-[#202824]/12 border-y border-[#202824]/12">
          {site.faqs.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div key={faq.id}>
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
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
                  <p className="pb-5 text-sm text-[#202824]/78 leading-relaxed">
                    {lang === 'ar' ? faq.answerAr : faq.answerEn}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="bg-white border border-[#202824]/12 p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-[#202824]/80">
            {lang === 'ar'
              ? 'هل لديك سؤال آخر؟ تواصل مع فريقنا في أوسوجبو مباشرة.'
              : 'Still have a question? Speak directly with our advisers in Osogbo.'}
          </p>
          <button
            type="button"
            onClick={() => navigate('/contact')}
            className="w-full sm:w-auto px-5 py-2.5 bg-[#064E3B] text-[#FAF8F1] text-sm font-semibold rounded-sm cursor-pointer"
          >
            {t.contactTeam}
          </button>
        </div>
      </section>
    </div>
  );
}
