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

export const OFFICIAL_WEBSITE_URL = 'https://www.alhudaawalfurqaantravels.com.ng';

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
    bookNow: 'Book Now',
    applyForUmrah: 'Apply for Umrah',
    applyForHajj: 'Apply for Hajj',
    submitRegistration: 'Submit Registration',
    openBookingForm: 'Open Booking Form',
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
    featuredPackagesSub: 'Select a package to review reference inclusions or open the registration form.',
    journeyProcessTitle: 'Your Six-Step Journey',
    journeyProcessSub: 'From first conversation to safe return, every stage is guided with clarity and care.',
    educationalTitle: 'Pilgrim Education & Guides',
    educationalSub: 'Practical knowledge to prepare your heart, documents, and luggage with calm confidence.',
    testimonialsTitle: 'Words From Our Pilgrims',
    testimonialsNote: 'Historical testimonials describe individual past journeys and do not automatically define current package inclusions.',
    faqTitle: 'Frequently Asked Questions',
    finalCtaTitle: 'Take the First Step Towards Your Sacred Journey.',
    finalCtaSub: 'Speak with an adviser in Osogbo or explore our packages and registration process online.',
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
    officialWebsite: 'Official Website',
    footerDemoNotice:
      'Online registration and booking are not active on this demonstration website.',
    demoShortLabel: 'Demonstration Website',
    demoFormNotice:
      'Please note: online registration and booking are not active on this demonstration website. Do not enter sensitive personal details. Clicking submit will redirect you to our official website.',
    demoModalTitle: 'This Is a Demonstration Website',
    demoModalParagraphs: [
      'Thank you for your interest in AL-HUDAA WAL-FURQAAN HAJJ AND UMRAH SERVICES.',
      'You are currently using our portfolio demonstration website. Registration and booking submissions are not active on this website.',
      'To make an official enquiry or register for Hajj or Umrah, please visit our official website using the button below.',
    ],
    demoModalVisitBtn: 'Visit Official Website',
    demoModalCloseBtn: 'Close',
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
    bookNow: 'احجز الآن',
    applyForUmrah: 'التقديم للعمرة',
    applyForHajj: 'التقديم للحج',
    submitRegistration: 'تقديم التسجيل',
    openBookingForm: 'فتح نموذج الحجز',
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
    featuredPackagesSub: 'اختر الباقة للاطلاع على التفاصيل المرجعية أو فتح نموذج التسجيل.',
    journeyProcessTitle: 'رحلتك في ست خطوات',
    journeyProcessSub: 'من الاستشارة الأولى حتى العودة بسلام، نرافقك بوضوح وعناية.',
    educationalTitle: 'التوعية وأدلة الحاج والمعتمر',
    educationalSub: 'معرفة عملية لإعداد قلبك ووثائقك وأمتعتك بطمأنينة.',
    testimonialsTitle: 'شهادات ضيوف الرحمن',
    testimonialsNote: 'تصف الشهادات السابقة تجارب فردية مضت ولا تحدد تلقائياً تفاصيل الباقات الحالية.',
    faqTitle: 'الأسئلة الشائعة',
    finalCtaTitle: 'ابدأ خطوتك الأولى نحو رحلتك المباركة.',
    finalCtaSub: 'تحدث مع مستشارينا في أوسوجبو أو استكشف باقاتنا وإجراءات التسجيل عبر الإنترنت.',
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
    officialWebsite: 'الموقع الرسمي',
    footerDemoNotice:
      'التسجيل والحجز عبر الإنترنت غير مفعّلين في هذه النسخة التجريبية من الموقع.',
    demoShortLabel: 'موقع تجريبي',
    demoFormNotice:
      'ملاحظة: التسجيل والحجز عبر الإنترنت غير مفعّلين في هذه النسخة التجريبية. يرجى عدم إدخال بيانات شخصية حساسة؛ عند النقر على الإرسال سيتم توجيهكم إلى موقعنا الرسمي.',
    demoModalTitle: 'هذا الموقع تجريبي',
    demoModalParagraphs: [
      'نشكر لكم اهتمامكم بخدمات الهدى والفرقان للحج والعمرة.',
      'أنتم تستخدمون حاليًا النسخة التجريبية من موقعنا، ولا تتوفر خدمة التسجيل أو الحجز الفعلي من خلال هذا الموقع.',
      'للاستفسار الرسمي أو التسجيل للحج والعمرة، يرجى زيارة موقعنا الرسمي عبر الرابط أدناه.',
    ],
    demoModalVisitBtn: 'زيارة الموقع الرسمي',
    demoModalCloseBtn: 'إغلاق',
  },
} as const;
