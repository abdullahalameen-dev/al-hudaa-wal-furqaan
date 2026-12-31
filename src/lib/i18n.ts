import type { Language } from '../../shared/types.ts';

export function formatNaira(amount: number | null, lang: Language): string {
  if (amount === null || Number.isNaN(amount)) {
    return lang === 'ar' ? 'عند الطلب' : 'Upon Enquiry';
  }
  return `₦${amount.toLocaleString('en-NG')}`;
}

export function normalizeDigits(phone: string): string {
  return phone.replace(/[^\d+]/g, '');
}

export function buildWhatsAppUrl(rawNumber: string, message: string): string {
  const digits = rawNumber.replace(/[^\d]/g, '') || '2348038599210';
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildMapsUrl(address: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

export const UI_COPY = {
  en: {
    brandShort: 'Al-Hudaa Wal-Furqaan',
    navHome: 'Home',
    navAbout: 'About',
    navUmrah: 'Umrah',
    navHajj: 'Hajj',
    navServices: 'Services',
    navGuides: 'Guides',
    navHajjGuide: 'Hajj Guide',
    navUmrahGuide: 'Umrah Guide',
    navResources: 'Resources',
    navGallery: 'Gallery',
    navFaq: 'FAQ',
    navContact: 'Contact',
    bookJourney: 'Book Your Journey',
    explorePackages: 'Explore Packages',
    chatWhatsApp: 'Chat on WhatsApp',
    contactTeam: 'Contact Our Team',
    viewDetails: 'View Details',
    enquireNow: 'Submit Enquiry',
    notifyHajj: 'Notify Me When Hajj Opens',
    hajjClosedTitle: 'Hajj Registration Currently Closed',
    whyTravelTitle: 'Why Travel With Us',
    whyTravelSub: 'Clear communication, thoughtful organisation, and respectful service at every step.',
    featuredPackagesTitle: 'Available Umrah Packages',
    featuredPackagesSub: 'Select a package to review reference inclusions or send an enquiry to confirm current availability and final written itinerary.',
    journeyProcessTitle: 'Your Six-Step Journey',
    journeyProcessSub: 'From first conversation to safe return, every stage is guided with clarity and care.',
    educationalTitle: 'Pilgrim Education & Guides',
    educationalSub: 'Practical knowledge to prepare your heart, documents, and luggage with calm confidence.',
    testimonialsTitle: 'Words From Our Pilgrims',
    testimonialsNote: 'Historical testimonials describe individual past journeys and do not automatically define current package inclusions.',
    faqTitle: 'Frequently Asked Questions',
    finalCtaTitle: 'Take the First Step Towards Your Sacred Journey.',
    finalCtaSub: 'Speak with an adviser in Osogbo or send an enquiry online—no account registration required.',
    headOffice: 'Head Office',
    branchOffice: 'Branch Office',
    businessHours: 'Business Hours',
    telephone: 'Telephone',
    whatsappLabel: 'WhatsApp',
    emailLabel: 'Email',
    directions: 'Get Directions',
    callNow: 'Call Now',
    adminPortal: 'Admin Portal',
    policies: 'Policies',
    privacyPolicy: 'Privacy Policy',
    termsConditions: 'Terms & Conditions',
    bookingPolicy: 'Booking Policy',
    cancellationPolicy: 'Cancellation & Refund Policy',
    cacLabel: 'CAC Registered Company — RC:',
    packageDisclaimerTitle: 'Important Itinerary Notice',
    enquiryDisclaimer:
      'Submitting this form is an enquiry. It does not by itself confirm a booking, reservation, visa, flight or travel date.',
    referenceScheduleNote: 'Imported reference schedule — subject to final confirmation',
    soldOut: 'Sold Out',
    perPerson: 'per person',
    demoBanner:
      'Portfolio Demonstration — Bookings, enquiries, and payments are not currently operational.',
    demoShortLabel: 'Portfolio Demo',
    demoBookingTitle: 'Portfolio Demonstration — Enquiry Not Sent',
    demoBookingBody:
      'This website is published as a portfolio demonstration project, not an officially operational travel agency portal. No booking enquiry has been saved or delivered, and no payments are accepted here.',
  },
  ar: {
    brandShort: 'الهدى والفرقان',
    navHome: 'الرئيسية',
    navAbout: 'من نحن',
    navUmrah: 'العمرة',
    navHajj: 'الحج',
    navServices: 'الخدمات',
    navGuides: 'الأدلة',
    navHajjGuide: 'دليل الحج',
    navUmrahGuide: 'دليل العمرة',
    navResources: 'الموارد',
    navGallery: 'المعرض',
    navFaq: 'الأسئلة الشائعة',
    navContact: 'تواصل معنا',
    bookJourney: 'احجز رحلتك',
    explorePackages: 'استكشف الباقات',
    chatWhatsApp: 'تواصل عبر واتساب',
    contactTeam: 'تواصل مع فريقنا',
    viewDetails: 'عرض التفاصيل',
    enquireNow: 'تقديم استفسار',
    notifyHajj: 'أبلغني عند فتح الحج',
    hajjClosedTitle: 'التسجيل للحج مغلق حالياً',
    whyTravelTitle: 'لماذا تسافر معنا؟',
    whyTravelSub: 'تواصل واضح، وتنظيم دقيق، وخدمة كريمة في كل خطوة.',
    featuredPackagesTitle: 'باقات العمرة المتاحة',
    featuredPackagesSub: 'اختر الباقة للاطلاع على التفاصيل المرجعية أو إرسال استفسار لتأكيد التوفر والبرنامج النهائي المكتوب.',
    journeyProcessTitle: 'رحلتك في ست خطوات',
    journeyProcessSub: 'من الاستشارة الأولى حتى العودة بسلام، نرافقك بوضوح وعناية.',
    educationalTitle: 'التوعية وأدلة الحاج والمعتمر',
    educationalSub: 'معرفة عملية لإعداد قلبك ووثائقك وأمتعتك بطمأنينة.',
    testimonialsTitle: 'شهادات ضيوف الرحمن',
    testimonialsNote: 'تصف الشهادات السابقة تجارب فردية مضت ولا تحدد تلقائياً تفاصيل الباقات الحالية.',
    faqTitle: 'الأسئلة الشائعة',
    finalCtaTitle: 'ابدأ خطوتك الأولى نحو رحلتك المباركة.',
    finalCtaSub: 'تحدث مع مستشارينا في أوسوجبو أو أرسل استفسارك عبر الإنترنت دون الحاجة لإنشاء حساب.',
    headOffice: 'المقر الرئيسي',
    branchOffice: 'المكتب الفرعي',
    businessHours: 'ساعات العمل',
    telephone: 'الهاتف',
    whatsappLabel: 'واتساب',
    emailLabel: 'البريد الإلكتروني',
    directions: 'الاتجاهات عبر الخرائط',
    callNow: 'اتصل الآن',
    adminPortal: 'لوحة المدير',
    policies: 'السياسات',
    privacyPolicy: 'سياسة الخصوصية',
    termsConditions: 'الشروط والأحكام',
    bookingPolicy: 'سياسة الحجز',
    cancellationPolicy: 'سياسة الإلغاء والاسترداد',
    cacLabel: 'شركة مسجلة — رقم السجل:',
    packageDisclaimerTitle: 'تنبيه هام حول البرنامج',
    enquiryDisclaimer:
      'تقديم هذا النموذج هو استفسار فقط ولا يمثل بحد ذاته تأكيداً للحجز أو التأشيرة أو الطيران أو موعد السفر.',
    referenceScheduleNote: 'جدول مرجعي مستورد — خاضع للتأكيد النهائي',
    soldOut: 'مكتملة',
    perPerson: 'للشخص',
    demoBanner:
      'عرض تجريبي لأغراض معرض الأعمال — الحجوزات والاستفسارات والمدفوعات غير مفعّلة حالياً.',
    demoShortLabel: 'نسخة عرض تجريبية',
    demoBookingTitle: 'نسخة عرض تجريبية — لم يتم إرسال الاستفسار',
    demoBookingBody:
      'نُشر هذا الموقع كمشروع تجريبي لمعرض الأعمال وليس كبوابة تشغيلية رسمية للوكالة. لم يتم حفظ أو إرسال أي طلب حجز ولا تُقبل أي مدفوعات عبر هذا الموقع.',
  },
} as const;
