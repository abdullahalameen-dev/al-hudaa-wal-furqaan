import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
} from 'lucide-react';
import { useApp } from '../context/AppContext.tsx';
import { UI_COPY, buildMapsUrl, buildWhatsAppUrl, formatNaira, normalizeDigits } from '../lib/i18n.ts';

interface EnquiryResult {
  ok: boolean;
  reference: string;
  savedTo?: string | null;
  error?: string;
}

export function BookingPage() {
  const { lang, site } = useApp();
  const t = UI_COPY[lang];

  const params = useMemo(() => new URLSearchParams(window.location.search), []);
  const initialType = (['umrah', 'hajj', 'hajj_waitlist'].includes(params.get('type') || '')
    ? params.get('type')
    : 'umrah') as 'umrah' | 'hajj' | 'hajj_waitlist';
  const initialPkgId = params.get('package') || '';

  const [enquiryType, setEnquiryType] = useState<'umrah' | 'hajj' | 'hajj_waitlist'>(initialType);
  const [packageId, setPackageId] = useState(initialPkgId);
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [nationality, setNationality] = useState('Nigerian');
  const [residence, setResidence] = useState('');
  const [preferredPeriod, setPreferredPeriod] = useState('');
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [accommodationRequest, setAccommodationRequest] = useState('');
  const [additionalRequests, setAdditionalRequests] = useState('');
  const [consentGiven, setConsentGiven] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<EnquiryResult | null>(null);
  const [validationError, setValidationError] = useState('');

  const selectedPkg = site.packages.find((p) => p.id === packageId);
  const totalPilgrims = Math.max(1, Number(adults) + Number(children));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError('');
    if (!fullName.trim() || !phone.trim() || !consentGiven) {
      setValidationError(
        lang === 'ar'
          ? 'يرجى إدخال الاسم ورقم الهاتف والموافقة على التواصل.'
          : 'Please enter your full name, phone number, and consent to be contacted.'
      );
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
        },
        body: JSON.stringify({
          enquiryType,
          fullName,
          phone,
          whatsapp: whatsapp || phone,
          email,
          nationality,
          residence,
          packageId,
          packageTitle: selectedPkg
            ? lang === 'ar'
              ? selectedPkg.titleAr
              : selectedPkg.titleEn
            : enquiryType === 'hajj_waitlist'
            ? 'Hajj Registration Updates'
            : 'General Pilgrimage Enquiry',
          preferredPeriod: preferredPeriod || (selectedPkg ? selectedPkg.travelPeriodEn : ''),
          totalPilgrims,
          adults: Number(adults),
          children: Number(children),
          accommodationRequest,
          additionalRequests,
          consentGiven,
          company_website: honeypot,
        }),
      });
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        setResult({
          ok: false,
          reference: 'DEMO',
          error: t.demoBookingBody,
        });
        return;
      }
      const data = (await res.json()) as EnquiryResult;
      if (data.ok && data.savedTo === 'google_sheets') {
        setResult(data);
      } else {
        setResult({
          ok: false,
          reference: data.reference || 'DEMO',
          error: data.error || t.demoBookingBody,
        });
      }
    } catch {
      setResult({
        ok: false,
        reference: 'DEMO',
        error: t.demoBookingBody,
      });
    } finally {
      setSubmitting(false);
    }
  };

  if (result) {
    const waText = `Assalamu Alaikum, I submitted an enquiry (${result.reference}) for ${
      selectedPkg ? selectedPkg.titleEn : enquiryType
    } — ${fullName}, ${totalPilgrims} pilgrim(s), phone: ${phone}.`;
    const waLink = buildWhatsAppUrl(site.settings.whatsappNumber, waText);

    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-20">
        <div className="bg-white border border-[#202824]/12 p-8 sm:p-10 space-y-6">
          {result.ok ? (
            <>
              <div className="flex items-start gap-3">
                <CheckCircle2 className="w-7 h-7 text-[#064E3B] shrink-0 mt-0.5" />
                <div className="space-y-2">
                  <h1 className="font-display text-3xl font-semibold text-[#022C22]">
                    {lang === 'ar' ? 'تم استلام استفسارك' : 'Your Enquiry Has Been Received'}
                  </h1>
                  <p className="text-sm text-[#202824]/78 leading-relaxed">
                    {lang === 'ar'
                      ? 'تم حفظ استفسارك بنجاح في قاعدة بيانات الوكالة. سيتواصل معك مستشارنا قريباً لتوضيح التوفر والبرنامج النهائي.'
                      : 'Your enquiry has been recorded in our database. An adviser from our Osogbo office will contact you shortly to discuss current availability and written itinerary details.'}
                  </p>
                </div>
              </div>
              <div className="p-5 bg-[#FAF8F1] border border-[#202824]/10">
                <p className="text-xs text-[#202824]/60">
                  {lang === 'ar' ? 'الرقم المرجعي للاستفسار' : 'Unique Enquiry Reference'}
                </p>
                <p className="text-2xl font-semibold text-[#064E3B] tabular-nums mt-1">
                  {result.reference}
                </p>
              </div>
            </>
          ) : (
            <div className="flex items-start gap-3">
              <AlertCircle className="w-7 h-7 text-[#B45309] shrink-0 mt-0.5" />
              <div className="space-y-2">
                <h1 className="font-display text-3xl font-semibold text-[#022C22]">
                  {result.reference === 'DEMO'
                    ? t.demoBookingTitle
                    : lang === 'ar'
                    ? 'لم يتم حفظ الاستفسار في قاعدة البيانات'
                    : 'Enquiry Not Saved to Database'}
                </h1>
                <p className="text-sm text-[#202824]/80 leading-relaxed">{result.error}</p>
                {result.reference && result.reference !== 'DRAFT' && result.reference !== 'DEMO' && (
                  <p className="text-xs text-[#202824]/65 tabular-nums pt-1">
                    {lang === 'ar' ? 'المرجع المؤقت للواتساب:' : 'Draft WhatsApp reference:'}{' '}
                    <strong>{result.reference}</strong>
                  </p>
                )}
              </div>
            </div>
          )}

          <p className="text-xs text-[#202824]/65 leading-relaxed border-t border-[#202824]/10 pt-4">
            {t.enquiryDisclaimer}
          </p>

          <div className="flex flex-wrap gap-3 pt-2">
            {result.reference !== 'DEMO' && (
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#064E3B] text-[#FAF8F1] hover:bg-[#022C22] text-sm font-semibold rounded-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>
                  {result.ok
                    ? lang === 'ar'
                      ? 'متابعة عبر واتساب بالمرجع'
                      : 'Continue on WhatsApp With Reference'
                    : lang === 'ar'
                    ? 'متابعة الاستفسار عبر واتساب'
                    : 'Contact via WhatsApp'}
                </span>
              </a>
            )}
            <button
              type="button"
              onClick={() => setResult(null)}
              className={
                result.reference === 'DEMO'
                  ? 'px-6 py-3 bg-[#064E3B] text-[#FAF8F1] hover:bg-[#022C22] text-sm font-semibold rounded-sm cursor-pointer'
                  : 'px-5 py-3 border border-[#202824]/25 text-[#202824] text-sm font-medium rounded-sm cursor-pointer'
              }
            >
              {result.reference === 'DEMO'
                ? lang === 'ar'
                  ? 'العودة إلى النموذج'
                  : 'Back to Form'
                : lang === 'ar'
                ? 'تقديم استفسار آخر'
                : 'Submit Another Enquiry'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      <section className="bg-[#022C22] text-[#FAF8F1] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl space-y-3">
          <h1 className="font-display text-4xl sm:text-5xl font-semibold">
            {t.bookJourney}
          </h1>
          <p className="text-base text-[#FAF8F1]/82 leading-relaxed">
            {lang === 'ar'
              ? 'لا يلزم إنشاء حساب عميل. قدّم استفسارك وسيتواصل معك أحد مستشارينا لتأكيد التوفر والتفاصيل.'
              : 'No customer registration required. Submit your booking enquiry below and an adviser will follow up with confirmed availability and itinerary details.'}
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <form
          onSubmit={handleSubmit}
          className="bg-white border border-[#202824]/12 p-6 sm:p-10 space-y-8"
          noValidate
        >
          {/* Honeypot field for spam protection */}
          <div className="hidden" aria-hidden="true">
            <label>
              Website
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                value={honeypot}
                onChange={(e) => setHoneypot(e.target.value)}
              />
            </label>
          </div>

          <div className="p-4 bg-[#FAF8F1] border border-[#C6A15B] text-xs text-[#022C22] leading-relaxed flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" />
            <span>
              <strong>{t.demoShortLabel}:</strong> {t.demoBookingBody}
            </span>
          </div>

          <div className="p-4 bg-[#FAF8F1] border border-[#202824]/10 text-xs text-[#202824]/75 leading-relaxed flex items-start gap-2.5">
            <ShieldCheck className="w-4 h-4 text-[#064E3B] shrink-0 mt-0.5" />
            <span>
              {lang === 'ar'
                ? 'يرجى عدم إرسال أرقام جوازات السفر أو تفاصيل البطاقات البنكية أو المستندات الحساسة عبر هذا النموذج العام.'
                : 'Do not enter passport numbers, bank card details, or sensitive identity documents in this public form. Those will only be requested later through an approved secure process.'}
            </span>
          </div>

          {/* Journey & Package Selection */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-[#022C22] mb-1.5">
                {lang === 'ar' ? 'نوع الرحلة' : 'Journey Type'}
              </label>
              <select
                value={enquiryType}
                onChange={(e) =>
                  setEnquiryType(e.target.value as 'umrah' | 'hajj' | 'hajj_waitlist')
                }
                className="w-full px-3.5 py-2.5 text-sm border border-[#202824]/25 bg-white rounded-sm"
              >
                <option value="umrah">{lang === 'ar' ? 'عمرة' : 'Umrah'}</option>
                <option value="hajj_waitlist">
                  {lang === 'ar'
                    ? 'إشعار عند فتح الحج'
                    : 'Hajj — Notify Me When Registration Opens'}
                </option>
                <option value="hajj">{lang === 'ar' ? 'استفسار عام عن الحج' : 'Hajj Enquiry'}</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-[#022C22] mb-1.5">
                {lang === 'ar' ? 'الباقة المختارة' : 'Selected Package'}
              </label>
              <select
                value={packageId}
                onChange={(e) => setPackageId(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-[#202824]/25 bg-white rounded-sm"
              >
                <option value="">
                  {lang === 'ar' ? 'اختر باقة (اختياري)' : 'Select a package (optional)'}
                </option>
                {site.packages.map((p) => (
                  <option key={p.id} value={p.id}>
                    {lang === 'ar' ? p.titleAr : p.titleEn} — {formatNaira(p.priceNgn, lang)}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Personal Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-[#022C22] mb-1.5">
                {lang === 'ar' ? 'الاسم الكامل *' : 'Full Name *'}
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-[#202824]/25 rounded-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#022C22] mb-1.5">
                {lang === 'ar' ? 'رقم الهاتف *' : 'Phone Number *'}
              </label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+234..."
                className="w-full px-3.5 py-2.5 text-sm border border-[#202824]/25 rounded-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#022C22] mb-1.5">
                {lang === 'ar' ? 'رقم واتساب' : 'WhatsApp Number'}
              </label>
              <input
                type="tel"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="+234..."
                className="w-full px-3.5 py-2.5 text-sm border border-[#202824]/25 rounded-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#022C22] mb-1.5">
                {lang === 'ar' ? 'البريد الإلكتروني' : 'Email Address'}
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-[#202824]/25 rounded-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#022C22] mb-1.5">
                {lang === 'ar' ? 'الجنسية' : 'Nationality'}
              </label>
              <input
                type="text"
                value={nationality}
                onChange={(e) => setNationality(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-[#202824]/25 rounded-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#022C22] mb-1.5">
                {lang === 'ar' ? 'الولاية أو دولة الإقامة' : 'State or Country of Residence'}
              </label>
              <input
                type="text"
                value={residence}
                onChange={(e) => setResidence(e.target.value)}
                placeholder="e.g., Osun State, Nigeria"
                className="w-full px-3.5 py-2.5 text-sm border border-[#202824]/25 rounded-sm"
              />
            </div>
          </div>

          {/* Group Size & Travel Period */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-[#022C22] mb-1.5">
                {lang === 'ar' ? 'فترة السفر المفضلة' : 'Preferred Travel Period'}
              </label>
              <input
                type="text"
                value={preferredPeriod}
                onChange={(e) => setPreferredPeriod(e.target.value)}
                placeholder="e.g., January 2027, Ramadan 2027"
                className="w-full px-3.5 py-2.5 text-sm border border-[#202824]/25 rounded-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#022C22] mb-1.5">
                {lang === 'ar' ? 'البالغون' : 'Adults'}
              </label>
              <input
                type="number"
                min={1}
                max={100}
                value={adults}
                onChange={(e) => setAdults(Math.max(1, Number(e.target.value)))}
                className="w-full px-3.5 py-2.5 text-sm border border-[#202824]/25 rounded-sm tabular-nums"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#022C22] mb-1.5">
                {lang === 'ar' ? 'الأطفال' : 'Children'}
              </label>
              <input
                type="number"
                min={0}
                max={50}
                value={children}
                onChange={(e) => setChildren(Math.max(0, Number(e.target.value)))}
                className="w-full px-3.5 py-2.5 text-sm border border-[#202824]/25 rounded-sm tabular-nums"
              />
            </div>
          </div>

          <p className="text-xs text-[#202824]/65 tabular-nums">
            {lang === 'ar'
              ? `إجمالي عدد المسافرين: ${totalPilgrims}`
              : `Total pilgrims included in enquiry: ${totalPilgrims}`}
          </p>

          <div className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-[#022C22] mb-1.5">
                {lang === 'ar' ? 'طلبات الإقامة' : 'Accommodation Requests'}
              </label>
              <textarea
                rows={2}
                value={accommodationRequest}
                onChange={(e) => setAccommodationRequest(e.target.value)}
                placeholder={
                  lang === 'ar'
                    ? 'مثل: غرفة عائلية، قرب من المصاعد، احتياجات كبار السن'
                    : 'e.g., family room sharing, proximity for elderly travellers'
                }
                className="w-full px-3.5 py-2.5 text-sm border border-[#202824]/25 rounded-sm"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#022C22] mb-1.5">
                {lang === 'ar' ? 'طلبات أو ملاحظات إضافية' : 'Additional Requests or Questions'}
              </label>
              <textarea
                rows={3}
                value={additionalRequests}
                onChange={(e) => setAdditionalRequests(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-[#202824]/25 rounded-sm"
              />
            </div>
          </div>

          <label className="flex items-start gap-3 text-sm text-[#202824]/85 cursor-pointer">
            <input
              type="checkbox"
              checked={consentGiven}
              onChange={(e) => setConsentGiven(e.target.checked)}
              className="mt-1 h-4 w-4 accent-[#064E3B]"
            />
            <span>
              {lang === 'ar'
                ? 'أوافق على تواصل الهدى والفرقان معي بشأن هذا الاستفسار عبر الهاتف أو واتساب أو البريد الإلكتروني.'
                : 'I consent to AL-HUDAA WAL-FURQAAN contacting me regarding this enquiry via telephone, WhatsApp, or email.'}
            </span>
          </label>

          {validationError && (
            <p className="text-sm text-[#991B1B]" role="alert">
              {validationError}
            </p>
          )}

          <div className="pt-2 space-y-4">
            <button
              type="submit"
              disabled={submitting}
              className="w-full sm:w-auto px-8 py-3.5 bg-[#064E3B] text-[#FAF8F1] hover:bg-[#022C22] disabled:opacity-60 text-sm font-semibold rounded-sm cursor-pointer"
            >
              {submitting
                ? lang === 'ar'
                  ? 'جاري الإرسال...'
                  : 'Submitting...'
                : t.enquireNow}
            </button>
            <p className="text-xs text-[#202824]/65 leading-relaxed">{t.enquiryDisclaimer}</p>
          </div>
        </form>
      </section>
    </div>
  );
}

export function ContactPage() {
  const { lang, site } = useApp();
  const t = UI_COPY[lang];
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [consent, setConsent] = useState(false);
  const [sending, setSending] = useState(false);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const waHref = buildWhatsAppUrl(
    site.settings.whatsappNumber,
    lang === 'ar'
      ? 'السلام عليكم، أود التواصل مع مكتب الهدى والفرقان في أوسوجبو.'
      : 'Assalamu Alaikum, I would like to speak with the AL-HUDAA WAL-FURQAAN office in Osogbo.'
  );

  const onContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !consent) {
      setFeedback({
        ok: false,
        text:
          lang === 'ar'
            ? 'يرجى إدخال الاسم ورقم الهاتف والموافقة على التواصل.'
            : 'Please complete your name, phone number, and consent checkbox.',
      });
      return;
    }
    setSending(true);
    setFeedback(null);
    try {
      const res = await fetch('/api/enquiries', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-Requested-With': 'XMLHttpRequest',
        },
        body: JSON.stringify({
          enquiryType: 'contact',
          fullName: name,
          phone,
          email,
          packageTitle: 'Contact Message',
          totalPilgrims: 1,
          adults: 1,
          children: 0,
          additionalRequests: message,
          consentGiven: consent,
          company_website: '',
        }),
      });
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        setFeedback({ ok: false, text: t.demoBookingBody });
        return;
      }
      const data = (await res.json()) as {
        ok: boolean;
        savedTo?: string | null;
        reference?: string;
        error?: string;
      };
      if (data.ok && data.savedTo === 'google_sheets') {
        setFeedback({
          ok: true,
          text:
            lang === 'ar'
              ? `تم استلام رسالتك بنجاح (المرجع: ${data.reference}).`
              : `Message saved successfully (Reference: ${data.reference}). Our team will reach out shortly.`,
        });
        setName('');
        setPhone('');
        setEmail('');
        setMessage('');
        setConsent(false);
      } else {
        setFeedback({ ok: false, text: data.error || t.demoBookingBody });
      }
    } catch {
      setFeedback({
        ok: false,
        text: t.demoBookingBody,
      });
    } finally {
      setSending(false);
    }
  };

  return (
    <div>
      <section className="bg-[#022C22] text-[#FAF8F1] py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 max-w-3xl space-y-4">
          <h1 className="font-display text-4xl sm:text-5xl font-semibold">
            {t.navContact}
          </h1>
          <p className="text-base text-[#FAF8F1]/82 leading-relaxed">
            {lang === 'ar'
              ? 'زر مكاتبنا في أوسوجبو أو اتصل بنا أو تواصل عبر واتساب خلال ساعات العمل.'
              : 'Visit our offices in Osogbo, call any of our official lines, or message us directly on WhatsApp.'}
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-6 space-y-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            <div className="p-6 bg-white border border-[#202824]/12 space-y-3">
              <h2 className="font-semibold text-[#022C22]">{t.headOffice}</h2>
              <p className="text-sm text-[#202824]/80 leading-relaxed">
                {site.settings.headOfficeAddress}
              </p>
              <a
                href={buildMapsUrl(site.settings.headOfficeAddress)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#064E3B] hover:text-[#C6A15B]"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>{t.directions}</span>
              </a>
            </div>

            <div className="p-6 bg-white border border-[#202824]/12 space-y-3">
              <h2 className="font-semibold text-[#022C22]">{t.branchOffice}</h2>
              <p className="text-sm text-[#202824]/80 leading-relaxed">
                {site.settings.branchOfficeAddress}
              </p>
              <a
                href={buildMapsUrl(site.settings.branchOfficeAddress)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#064E3B] hover:text-[#C6A15B]"
              >
                <MapPin className="w-3.5 h-3.5" />
                <span>{t.directions}</span>
              </a>
            </div>
          </div>

          <div className="space-y-4 pt-6 border-t border-[#202824]/10">
            <h2 className="font-display text-2xl font-semibold text-[#022C22]">
              {lang === 'ar' ? 'الهواتف والقنوات الرسمية' : 'Telephone & Official Channels'}
            </h2>
            <div className="space-y-2.5 text-sm tabular-nums">
              <a
                href={`tel:${normalizeDigits(site.settings.mainPhone)}`}
                className="flex items-center gap-2.5 font-semibold text-[#064E3B] hover:text-[#C6A15B]"
              >
                <Phone className="w-4 h-4" />
                <span>
                  {site.settings.mainPhone} ({lang === 'ar' ? 'الرئيسي' : 'Main'})
                </span>
              </a>
              {site.settings.additionalPhones.map((num) => (
                <a
                  key={num}
                  href={`tel:${normalizeDigits(num)}`}
                  className="flex items-center gap-2.5 text-[#202824]/80 hover:text-[#064E3B]"
                >
                  <Phone className="w-4 h-4 text-[#C6A15B]" />
                  <span>{num}</span>
                </a>
              ))}
              {site.settings.email && (
                <a
                  href={`mailto:${site.settings.email}`}
                  className="flex items-center gap-2.5 text-[#202824]/80 hover:text-[#064E3B] pt-1 break-all"
                >
                  <Mail className="w-4 h-4 text-[#C6A15B] shrink-0" />
                  <span>{site.settings.email}</span>
                </a>
              )}
              <div className="flex items-center gap-2.5 text-[#202824]/75 pt-1">
                <Clock className="w-4 h-4 text-[#C6A15B] shrink-0" />
                <span>
                  {lang === 'ar' ? site.settings.businessHoursAr : site.settings.businessHoursEn}
                </span>
              </div>
            </div>

            <div className="pt-3 flex flex-wrap gap-3">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#064E3B] text-[#FAF8F1] hover:bg-[#022C22] text-sm font-semibold rounded-sm"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{t.chatWhatsApp}</span>
              </a>
              <a
                href={`tel:${normalizeDigits(site.settings.mainPhone)}`}
                className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#064E3B] text-[#064E3B] hover:bg-white text-sm font-medium rounded-sm"
              >
                <Phone className="w-4 h-4" />
                <span>{t.callNow}</span>
              </a>
            </div>
            <p className="text-xs text-[#202824]/60 tabular-nums pt-1">
              {t.cacLabel} {site.settings.cacNumber}
            </p>
          </div>

          <div className="p-6 bg-white border border-[#202824]/12 space-y-2">
            <h3 className="text-sm font-semibold text-[#022C22]">
              {lang === 'ar' ? 'تعليمات التحويل البنكي' : 'Bank Transfer Instructions'}
            </h3>
            <p className="text-xs text-[#202824]/75 leading-relaxed">
              {lang === 'ar' ? site.settings.bankInstructionsAr : site.settings.bankInstructionsEn}
            </p>
            {site.settings.bankName && site.settings.bankAccountNumber && (
              <div className="pt-2 text-xs text-[#022C22] space-y-0.5 tabular-nums">
                <p><strong>Bank:</strong> {site.settings.bankName}</p>
                <p><strong>Account Name:</strong> {site.settings.bankAccountName}</p>
                <p><strong>Account Number:</strong> {site.settings.bankAccountNumber}</p>
              </div>
            )}
          </div>
        </div>

        <div className="lg:col-span-6">
          <form
            onSubmit={onContactSubmit}
            className="bg-white border border-[#202824]/12 p-7 sm:p-9 space-y-5"
          >
            <h2 className="font-display text-3xl font-semibold text-[#022C22]">
              {lang === 'ar' ? 'أرسل رسالة' : 'Send an Enquiry Message'}
            </h2>
            <div className="p-4 bg-[#FAF8F1] border border-[#C6A15B] text-xs text-[#022C22] leading-relaxed flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-[#B45309] shrink-0 mt-0.5" />
              <span>
                <strong>{t.demoShortLabel}:</strong> {t.demoBookingBody}
              </span>
            </div>
            <div>
              <label className="block text-sm font-medium text-[#022C22] mb-1">
                {lang === 'ar' ? 'الاسم الكامل *' : 'Full Name *'}
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-[#202824]/25 rounded-sm"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-[#022C22] mb-1">
                  {lang === 'ar' ? 'رقم الهاتف *' : 'Phone Number *'}
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#202824]/25 rounded-sm"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#022C22] mb-1">
                  {lang === 'ar' ? 'البريد الإلكتروني' : 'Email'}
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm border border-[#202824]/25 rounded-sm"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-[#022C22] mb-1">
                {lang === 'ar' ? 'رسالتك' : 'Message'}
              </label>
              <textarea
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm border border-[#202824]/25 rounded-sm"
              />
            </div>
            <label className="flex items-start gap-2.5 text-xs text-[#202824]/80 cursor-pointer">
              <input
                type="checkbox"
                checked={consent}
                onChange={(e) => setConsent(e.target.checked)}
                className="mt-0.5 accent-[#064E3B]"
              />
              <span>
                {lang === 'ar'
                  ? 'أوافق على التواصل معي للرد على رسالتي.'
                  : 'I consent to AL-HUDAA WAL-FURQAAN contacting me in response to this enquiry.'}
              </span>
            </label>
            {feedback && (
              <p
                className={`text-xs leading-relaxed ${
                  feedback.ok ? 'text-[#064E3B]' : 'text-[#991B1B]'
                }`}
              >
                {feedback.text}
              </p>
            )}
            <button
              type="submit"
              disabled={sending}
              className="px-6 py-3 bg-[#064E3B] text-[#FAF8F1] hover:bg-[#022C22] disabled:opacity-60 text-sm font-semibold rounded-sm cursor-pointer"
            >
              {sending
                ? lang === 'ar'
                  ? 'جاري الإرسال...'
                  : 'Sending...'
                : lang === 'ar'
                ? 'إرسال الرسالة'
                : 'Send Message'}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}

export function PolicyPage({
  kind,
}: {
  kind: 'privacy' | 'terms' | 'booking' | 'cancellation';
}) {
  const { lang, site } = useApp();
  const contentMap = {
    privacy: {
      titleEn: 'Privacy Policy',
      titleAr: 'سياسة الخصوصية',
      bodyEn: [
        'We collect only the contact and travel-preference details voluntarily provided in our booking and contact enquiry forms so our advisers can respond to your request.',
        'Passport numbers, bank card details, and identity documents must not be submitted through public forms on this website. Sensitive documentation is requested later through an approved secure channel.',
        'To request updates or deletion of your enquiry information, contact our Osogbo head office directly.',
      ],
      bodyAr: [
        'نجمع فقط بيانات الاتصال وتفضيلات السفر التي تقدمها طواعية في نماذج الاستفسار لتمكين مستشارينا من الرد على طلبك.',
        'يجب عدم إرسال أرقام جوازات السفر أو تفاصيل البطاقات البنكية عبر النماذج العامة في هذا الموقع.',
        'لطلب تحديث أو حذف بيانات استفسارك، يرجى التواصل مع مكتبنا الرئيسي في أوسوجبو.',
      ],
    },
    terms: {
      titleEn: 'Terms and Conditions',
      titleAr: 'الشروط والأحكام',
      bodyEn: [
        'Information published on this website—including advertised Umrah packages, sample itineraries, and historical testimonials—is provided for general guidance and enquiry purposes.',
        'Airline schedules, visa approvals, hotel allocations, and local authority requirements remain subject to third-party decisions and cannot be guaranteed until confirmed in writing.',
        'Any final binding travel terms, deposit conditions, and responsibilities will be presented in writing prior to payment.',
      ],
      bodyAr: [
        'المعلومات المنشورة على هذا الموقع هي لأغراض الإرشاد العام وتقديم الاستفسارات.',
        'تخضع مواعيد الطيران وموافقات التأشيرة والفنادق لقرارات الجهات المعنية ولا يمكن ضمانها قبل التأكيد الكتابي.',
        'تُقدَّم الشروط النهائية وشروط الدفعات كتابياً قبل السداد.',
      ],
    },
    booking: {
      titleEn: 'Booking Policy',
      titleAr: 'سياسة الحجز',
      bodyEn: [
        'Submitting an online booking form creates an enquiry only. It does not confirm a reservation, seat, hotel room, visa, or departure date.',
        'No online card payments are collected through this website. Official bank transfer instructions are provided only after our advisers confirm package availability, written itinerary, and pricing.',
        'Please quote your unique enquiry reference when communicating with our office.',
      ],
      bodyAr: [
        'إن تقديم نموذج الحجز الإلكتروني يُعد استفساراً فقط ولا يمثل تأكيداً للحجز أو المقعد أو التأشيرة أو موعد السفر.',
        'لا يتم تحصيل أي مدفوعات إلكترونية عبر الموقع، وتُقدَّم تعليمات التحويل البنكي بعد تأكيد التوفر والجدول المكتوب.',
        'يرجى ذكر الرقم المرجعي الفريد عند التواصل مع مكتبنا.',
      ],
    },
    cancellation: {
      titleEn: 'Cancellation and Refund Policy',
      titleAr: 'سياسة الإلغاء والاسترداد',
      bodyEn: [
        'Because airline tickets, visas, and hotel reservations are subject to third-party supplier conditions, specific cancellation fees, rescheduling terms, and refund timelines vary by package and must be confirmed in writing before payment.',
        'This draft policy does not establish binding deposit amounts or refund guarantees and must be reviewed and approved by agency management prior to publication.',
      ],
      bodyAr: [
        'تختلف رسوم الإلغاء وشروط إعادة الجدولة ومواعيد الاسترداد حسب الباقة وشروط شركات الطيران والفنادق، ويجب تأكيدها كتابياً قبل السداد.',
        'هذه مسودة أولية لا تحدد مبالغ أو ضمانات استرداد ملزمة وتخضع لمراجعة إدارة الوكالة واعتمادها.',
      ],
    },
  };

  const p = contentMap[kind];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 space-y-8">
      <div className="space-y-2 border-b border-[#202824]/12 pb-6">
        <p className="text-xs text-[#B45309] font-medium">
          {lang === 'ar'
            ? 'مسودة سياسة قيد مراجعة إدارة الوكالة قبل النشر الرسمي'
            : 'Draft Policy — Marked for agency review before final legal publication'}
        </p>
        <h1 className="font-display text-4xl font-semibold text-[#022C22]">
          {lang === 'ar' ? p.titleAr : p.titleEn}
        </h1>
        <p className="text-xs text-[#202824]/60">
          {site.settings.companyName} · RC: {site.settings.cacNumber}
        </p>
      </div>
      <div className="space-y-4 text-sm sm:text-base text-[#202824]/82 leading-relaxed">
        {(lang === 'ar' ? p.bodyAr : p.bodyEn).map((para) => (
          <p key={para}>{para}</p>
        ))}
      </div>
    </div>
  );
}
