import type {
  AnnouncementItem,
  FAQItem,
  GalleryItem,
  GuideArticle,
  SiteSettings,
  Testimonial,
  TravelPackage,
} from './types.ts';

export const IMAGE_PATHS = {
  heroKaabah: '/src/assets/images/hero_kaabah_twilight_1798395133441.jpg',
  madinahNabawi: '/src/assets/images/madinah_nabawi_courtyard_1798395133886.jpg',
  makkahNight: '/src/assets/images/makkah_ramadan_night_1798395133924.jpg',
  islamicArches: '/src/assets/images/islamic_architecture_arches_1798395134354.jpg',
  hotelSuite: '/src/assets/images/pilgrimage_hotel_suite_1798395135102.jpg',
  ihramPrep: '/src/assets/images/pilgrim_ihram_journey_1798395135603.jpg',
} as const;

export const INITIAL_SETTINGS: SiteSettings = {
  companyName: 'AL-HUDAA WAL-FURQAAN HAJJ AND UMRAH SERVICES',
  companyNameAr: 'الهدى والفرقان لخدمات الحج والعمرة',
  taglineEn: 'Guiding your journey to the Holy Land with sincerity, organisation and care.',
  taglineAr: 'نرشد رحلتك إلى الأراضي المقدسة بإخلاص وتنظيم وعناية.',
  cacNumber: '9965595',
  mainPhone: '+234 816 393 9441',
  additionalPhones: [
    '+234 703 024 1644',
    '+234 905 206 9560',
    '+234 810 457 8107',
  ],
  whatsappNumber: '+234 803 859 9210',
  email: 'info@alhudaawalfurqaantravels.com.ng',
  headOfficeAddress: '44B, Ita Olookan Street, Osogbo, Osun State, Nigeria.',
  branchOfficeAddress: 'No. 2, Sasa-Elere Community, Oke-Baale, Osogbo, Osun State, Nigeria.',
  businessHoursEn: 'Monday–Friday: 8:00 a.m.–6:00 p.m.',
  businessHoursAr: 'الإثنين إلى الجمعة: 8:00 صباحاً – 6:00 مساءً',
  logoUrl:
    'https://assets.cdn.filesafe.space/0zb6PPi2XT9b1dylkqVo/media/6a7a45609a9c7792ea08b56c.png',
  hajjRegistrationOpen: false,
  hajjNoticeEn:
    'Registration and bookings for Hajj packages are currently closed for now. You may submit an enquiry to receive updates when registration reopens.',
  hajjNoticeAr:
    'التسجيل وحجوزات باقات الحج مغلقة حالياً. يمكنك إرسال استفسار لتصلك التحديثات فور إعادة فتح باب التسجيل.',
  announcementEn:
    'Serving you is our honour — Your journey to the Holy Land, guided with care.',
  announcementAr: 'خدمتكم شرف لنا — رحلتك إلى الأراضي المقدسة، برعاية وإرشاد.',
  bankName: '',
  bankAccountName: '',
  bankAccountNumber: '',
  bankInstructionsEn:
    'Please submit a booking enquiry first. Once our team confirms package availability, final written itinerary, pricing and payment terms, official bank transfer instructions will be issued directly.',
  bankInstructionsAr:
    'يرجى تقديم طلب استفسار عن الحجز أولاً. بعد تأكيد توفر الباقة والجدول النهائي والأسعار وشروط السداد من قبل فريقنا، سيتم تزويدكم بتفاصيل التحويل البنكي الرسمية مباشرة.',
  bankPaymentReferenceNote:
    'Include your unique booking reference (e.g., AHF-XXXXXX) once confirmed by an adviser.',
  bankPaymentPhone: '+234 816 393 9441',
  socialFacebook: '',
  socialInstagram: '',
  socialX: '',
  socialYouTube: '',
  seoTitle: 'AL-HUDAA WAL-FURQAAN Hajj & Umrah Services | Osogbo, Nigeria',
  seoDescription:
    'Organised Hajj and Umrah pilgrimage travel services in Osogbo, Osun State, Nigeria. Guided with sincerity, transparency, and care. CAC RC: 9965595.',
  policyLastReviewed: 'Draft awaiting agency review before publication',
};

export const INITIAL_PACKAGES: TravelPackage[] = [
  {
    id: 'pkg-umrah-jan-2027',
    slug: 'january-2027-umrah',
    type: 'umrah',
    titleEn: 'January 2027 Umrah',
    titleAr: 'عمرة يناير 2027',
    travelPeriodEn: 'January 2027',
    travelPeriodAr: 'يناير 2027',
    priceNgn: 2900000,
    priceNoteEn: 'Per person · Reference schedule awaiting final confirmation',
    priceNoteAr: 'للشخص الواحد · جدول مرجعي قيد التأكيد النهائي',
    summaryEn:
      'Begin the new year in Makkah and Madinah with organised visa coordination, return flights, comfortable accommodation, ground transfers, and guided pilgrimage orientation.',
    summaryAr:
      'ابدأ العام الجديد في مكة والمدينة مع تنسيق منظم للتأشيرة، تذاكر الطيران ذهاباً وإياباً، إقامة مريحة، مواصلات، وإرشاد للمناسك.',
    inclusionsEn: [
      'Visa arrangement (subject to issuing authority approval)',
      'Return flight tickets',
      'Accommodation in Makkah and Madinah',
      'Ground transportation and transfers',
      'Meals according to the confirmed package itinerary',
      'Ihram kits',
      'Ziyaarah to historical Islamic places',
      'Special requests available upon consultation',
    ],
    inclusionsAr: [
      'ترتيبات التأشيرة (خاضعة لموافقة الجهة المصدرة)',
      'تذاكر طيران ذهاباً وإياباً',
      'إقامة في مكة المكرمة والمدينة المنورة',
      'المواصلات والتنقلات الداخلية',
      'الوجبات وفقاً للبرنامج المؤكد',
      'مستلزمات الإحرام',
      'زيارة الأماكن التاريخية الإسلامية',
      'إمكانية ترتيب الطلبات الخاصة عند التشاور',
    ],
    imageUrl: IMAGE_PATHS.madinahNabawi,
    status: 'active',
    featured: true,
    needsConfirmationLabel: true,
    departureDate: '2027-01-15',
    updatedAt: '2026-12-27T00:00:00.000Z',
  },
  {
    id: 'pkg-umrah-ramadan-2027',
    slug: 'ramadan-2027-umrah',
    type: 'umrah',
    titleEn: 'Ramadan 2027 Umrah',
    titleAr: 'عمرة رمضان 2027',
    travelPeriodEn: 'Ramadan 2027',
    travelPeriodAr: 'رمضان 2027',
    priceNgn: 5400000,
    priceNoteEn: 'Per person · Reference schedule awaiting final confirmation',
    priceNoteAr: 'للشخص الواحد · جدول مرجعي قيد التأكيد النهائي',
    summaryEn:
      'Experience the blessed month of Ramadan in the Holy Land with full support and special request options.',
    summaryAr:
      'عش أجواء شهر رمضان المبارك في الأراضي المقدسة مع دعم متكامل وخيارات للطلبات الخاصة.',
    inclusionsEn: [
      'One Year Validity (Multiple Entry VISA)',
      'Return Tickets',
      'Accommodation and Transportation',
      'Sahuur and Iftaar (Local Foods)',
      'Ihram Kits',
      'Ziyaarah to Historical Places',
      'Special requests supported',
    ],
    inclusionsAr: [
      'تأشيرة صالحة لمدة عام واحد (دخول متعدد)',
      'تذاكر طيران ذهاباً وإياباً',
      'الإقامة والمواصلات',
      'السحور والإفطار (مأكولات محلية)',
      'مستلزمات الإحرام',
      'زيارة الأماكن التاريخية',
      'دعم الطلبات الخاصة',
    ],
    imageUrl: IMAGE_PATHS.makkahNight,
    status: 'active',
    featured: true,
    needsConfirmationLabel: true,
    departureDate: '2027-02-15',
    updatedAt: '2026-12-27T00:00:00.000Z',
  },
  {
    id: 'pkg-umrah-jun-oct-2027',
    slug: 'june-october-2027-umrah',
    type: 'umrah',
    titleEn: 'June–October 2027 Umrah',
    titleAr: 'عمرة يونيو – أكتوبر 2027',
    travelPeriodEn: 'June–October 2027',
    travelPeriodAr: 'يونيو – أكتوبر 2027',
    priceNgn: 2600000,
    priceNoteEn: 'Per person · Reference schedule awaiting final confirmation',
    priceNoteAr: 'للشخص الواحد · جدول مرجعي قيد التأكيد النهائي',
    summaryEn:
      'Flexible mid-year Umrah travel windows tailored for individuals and families seeking well-organised arrangements and dedicated guidance.',
    summaryAr:
      'مواعيد مرنة للعمرة خلال منتصف العام مناسبة للأفراد والعائلات الباحثين عن تنظيم جيد وإرشاد مخصص.',
    inclusionsEn: [
      'One Year Validity (Multiple Entry VISA)',
      'Return Tickets',
      'Accommodation and Transportation',
      'Two Square Meals',
      'Ihram Kits',
      'Ziyaarah to Historical Places',
      'Special requests supported',
    ],
    inclusionsAr: [
      'تأشيرة صالحة لمدة عام واحد (دخول متعدد)',
      'تذاكر طيران ذهاباً وإياباً',
      'الإقامة والمواصلات',
      'وجبتان رئيسيتان يومياً',
      'مستلزمات الإحرام',
      'زيارة الأماكن التاريخية',
      'دعم الطلبات الخاصة',
    ],
    imageUrl: IMAGE_PATHS.hotelSuite,
    status: 'active',
    featured: false,
    needsConfirmationLabel: true,
    departureDate: '2027-06-15',
    updatedAt: '2026-12-27T00:00:00.000Z',
  },
  {
    id: 'pkg-umrah-dec-2026',
    slug: 'december-2026-umrah',
    type: 'umrah',
    titleEn: 'December 2026 Umrah',
    titleAr: 'عمرة ديسمبر 2026',
    travelPeriodEn: 'December 2026',
    travelPeriodAr: 'ديسمبر 2026',
    priceNgn: 3500000,
    priceNoteEn: 'Needs Verification — Current month window from reference website',
    priceNoteAr: 'يحتاج إلى تحقق — موعد الشهر الحالي من الموقع المرجعي',
    summaryEn:
      'Imported from the existing official website. Held for administrator verification because the December 2026 travel window is current or concluding.',
    summaryAr:
      'مستورد من الموقع الرسمي السابق. قيد المراجعة من قبل المدير نظراً لقرب أو انتهاء فترة ديسمبر 2026.',
    inclusionsEn: [
      'Visa arrangement',
      'Return tickets',
      'Accommodation and transportation',
      'Meals according to the applicable package',
      'Ihram kits',
      'Ziyaarah to historical places',
      'Special requests upon consultation',
    ],
    inclusionsAr: [
      'ترتيبات التأشيرة',
      'تذاكر طيران ذهاباً وإياباً',
      'الإقامة والمواصلات',
      'الوجبات وفقاً للباقة المطبقة',
      'مستلزمات الإحرام',
      'زيارة الأماكن التاريخية',
      'الطلبات الخاصة عند التشاور',
    ],
    imageUrl: IMAGE_PATHS.heroKaabah,
    status: 'needs_verification',
    featured: false,
    needsConfirmationLabel: true,
    departureDate: '2026-12-20',
    updatedAt: '2026-12-27T00:00:00.000Z',
  },
];

export const INITIAL_TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-01',
    name: 'Alh Abdulhakeem Ajibola',
    context: 'Published Client Testimonial',
    quoteEn:
      'I sincerely appreciate AL-HUDAA WAL-FURQAAN HAJJ AND UMRAH SERVICES for their excellent organization, reliable transportation, comfortable accommodation, professional guidance, and constant support throughout the journey. From registration to our safe return, everything was handled with care and dedication.',
    quoteAr:
      'أتقدم بخالص الشكر لشركة الهدى والفرقان لخدمات الحج والعمرة على تنظيمهم الممتاز، والنقل الموثوق، والإقامة المريحة، والإرشاد المهني، والدعم المستمر طوال الرحلة. من التسجيل حتى عودتنا سالمين، تم التعامل مع كل شيء بعناية وتفانٍ.',
    published: true,
    sortOrder: 1,
  },
  {
    id: 'test-02',
    name: 'Imam Nurudeen Bakare',
    context: 'Umrah 2023',
    quoteEn:
      'I was delighted with the journey and the facilities: befitting hotels near the Haram in Madinah and Makkah, transportation for visitation, three meals daily, and the opportunity to perform three Umrahs in one trip.',
    quoteAr:
      'سعدت جداً بالرحلة والمرافق: فنادق لائقة بالقرب من الحرم في المدينة ومكة، ووسائل نقل للزيارات، وثلاث وجبات يومياً، وفرصة أداء ثلاث عمرات في رحلة واحدة.',
    published: true,
    sortOrder: 2,
  },
  {
    id: 'test-03',
    name: 'Mr Alamu Wakeel Abolayo',
    context: 'Published Client Testimonial',
    quoteEn:
      "Our transportation to Madinah had already been arranged, and in Madinah we were guided through important Islamic sites. In Makkah, we were guided through Tawaf, Sa'i and the other important rites. Our accommodation, transportation and overall arrangements were well organized from beginning to end.",
    quoteAr:
      'تم ترتيب نقلنا إلى المدينة مسبقاً، وتم إرشادنا لزيارة المواقع الإسلامية المهمة. وفي مكة أُرشدنا خلال الطواف والسعي وسائر المناسك المهمة. كانت إقامتنا ونقلنا وترتيباتنا منظمة جيداً من البداية إلى النهاية.',
    published: true,
    sortOrder: 3,
  },
  {
    id: 'test-04',
    name: 'Mr Arowojoye Abdul Hamid',
    context: 'Published Client Testimonial',
    quoteEn:
      'Before our journey, a seminar guided us on the proper procedures and activities in Makkah and Madinah. We were received and guided throughout our stay, visited important Islamic sites, and completed our Umrah in Makkah. It was a memorable and spiritually rewarding experience.',
    quoteAr:
      'قبل رحلتنا، أرشدتنا ندوة تحضيرية حول الإجراءات والأعمال الصحيحة في مكة والمدينة. تم استقبالنا وإرشادنا طوال إقامتنا، وزُرنا المواقع الإسلامية المهمة وأتممنا عمرتنا في مكة. كانت تجربة روحانية لا تُنسى.',
    published: true,
    sortOrder: 4,
  },
  {
    id: 'test-05',
    name: 'Imam Taofeeq Tijani',
    context: 'Umrah 2024',
    quoteEn:
      'We received comprehensive lectures and guidance before departing Nigeria, which prepared us spiritually for the journey. We enjoyed comfortable transportation, standard hotels close to the Haram, Ziyarah to important places, and close guidance and support throughout the trip.',
    quoteAr:
      'تلقينا محاضرات وإرشادات شاملة قبل مغادرة نيجيريا أعدتنا روحياً للرحلة. استمتعنا بنقل مريح، وفنادق قياسية قريبة من الحرم، وزيارات للأماكن المهمة، وإرشاد ودعم متواصل طوال الرحلة.',
    published: true,
    sortOrder: 5,
  },
  {
    id: 'test-06',
    name: 'Ismahel Adeshina Salau (Abu Fareedah)',
    context: 'Published Client Testimonial',
    quoteEn:
      'The pre-departure seminar in Osogbo was thorough, clarifying every ritual and requirement. Transport to Lagos Airport was timely and comfortable, transfers in Madinah and Makkah were well planned, and our knowledgeable guide was available throughout. Every detail was handled with care and professionalism.',
    quoteAr:
      'كانت الندوة التحضيرية في أوسوجبو شاملة ووضحت كل مناسك الرحلة ومتطلباتها. كان النقل إلى مطار لاغوس دقيقاً ومريحاً، والتنقلات في المدينة ومكة منظمة، ومرشدنا متاحاً طوال الوقت.',
    published: true,
    sortOrder: 6,
  },
  {
    id: 'test-07',
    name: 'Ustadh Abdul-Waheed Tijani',
    context: 'Umrah 2023',
    quoteEn:
      'Alhamdulillah for my maiden Umrah with AL-HUDAA WAL-FURQAAN HAJJ AND UMRAH SERVICES. The intra- and inter-city transit within the Haramain was well arranged, the lodgings were close, meals were sufficient, and the guide was capable and supportive.',
    quoteAr:
      'الحمد لله على عمرتي الأولى مع الهدى والفرقان لخدمات الحج والعمرة. كانت التنقلات داخل المدن وبين الحرمين منظمة بشكل ممتاز، والسكن قريباً، والوجبات كافية، والمرشد قديراً وداعماً.',
    published: true,
    sortOrder: 7,
  },
  {
    id: 'test-08',
    name: 'Bello Musiliu Oluwaseyi',
    context: 'Published Client Testimonial',
    quoteEn:
      'The agency handled visa processing, return tickets, hotel accommodation in Madinah and Makkah, local food arrangements and guidance for the spiritual aspects of the programme. They also made provision for instalmental payment within an agreed period after the initial deposit.',
    quoteAr:
      'تولت الوكالة إجراءات التأشيرة، وتذاكر العودة، والإقامة الفندقية في المدينة ومكة، وترتيبات الطعام المحلي والإرشاد الروحي للبرنامج. كما أتاحوا خيار السداد على أقساط خلال فترة متفق عليها بعد الدفعة الأولى.',
    published: true,
    sortOrder: 8,
  },
  {
    id: 'test-09',
    name: 'Mrs Bello Ruqoyah Titilope',
    context: 'January 2026',
    quoteEn:
      'I have found them to be a professional, trustworthy, respectful, and reliable travel company. I particularly appreciate the way they treat their clients with kindness, care, respect, and genuine concern. They make everyone feel welcomed and treated like family.',
    quoteAr:
      'وجدتهم شركة سفر مهنية وموثوقة ومحترمة ويُعتمد عليها. أقدر بشكل خاص طريقتهم في معاملة عملائهم بلطف وعناية واحترام واهتمام حقيقي يشعر الجميع وكأنهم بين أهلهم.',
    published: true,
    sortOrder: 9,
  },
  {
    id: 'test-10',
    name: 'Ash-Shaykh Muhammed Qozeem Kolawole',
    context: 'Umrah 2025',
    quoteEn:
      "Every Tawaf, Dua, and act of worship became deeply meaningful through the team's guidance, teachings, and constant support. From the peace of Madinah to the rites in Makkah, the journey strengthened my Imaan. I sincerely recommend the company for a well-guided and spiritually enriching Umrah journey.",
    quoteAr:
      'أصبح كل طواف ودعاء وعبادة ذا معنى عميق بفضل إرشاد الفريق وتعليمهم ودعمهم المستمر. من سكينة المدينة إلى مناسك مكة، قوّت الرحلة إيماني. أوصي بصدق بالشركة لرحلة عمرة منظمة ومثرية روحياً.',
    published: true,
    sortOrder: 10,
  },
  {
    id: 'test-11',
    name: 'Anifowose Yusuff Olalekan',
    context: 'Published Client Testimonial',
    quoteEn:
      "Their professionalism, organization, communication, and attention to pilgrims' needs throughout the journey was highly commendable. They made the entire process smooth and stress-free, allowing us to focus more on the spiritual purpose of the journey.",
    quoteAr:
      'كانت مهنيتهم وتنظيمهم وتواصلهم واهتمامهم باحتياجات الحجاج والمعتمرين طوال الرحلة جديرة بالثناء. جعلوا العملية بأكملها سلسة ومريحة، مما سمح لنا بالتركيز على المقصد الروحي للرحلة.',
    published: true,
    sortOrder: 11,
  },
];

export const INITIAL_FAQS: FAQItem[] = [
  {
    id: 'faq-01',
    category: 'Booking',
    questionEn: 'How do I book a Hajj or Umrah package?',
    questionAr: 'كيف أحجز باقة حج أو عمرة؟',
    answerEn:
      'Select your preferred package and submit the enquiry form, or speak directly with one of our travel advisers. The current itinerary and payment requirements will be explained before your booking is confirmed.',
    answerAr:
      'اختر الباقة المفضلة لديك وأرسل نموذج الاستفسار، أو تواصل مباشرة مع أحد مستشاري السفر لدينا. سيتم توضيح الجدول الحالي ومتطلبات السداد قبل تأكيد حجزك.',
    published: true,
    sortOrder: 1,
  },
  {
    id: 'faq-02',
    category: 'Hajj',
    questionEn: 'Are Hajj packages currently open?',
    questionAr: 'هل باقات الحج مفتوحة حالياً؟',
    answerEn:
      'Hajj packages are currently closed for now. You can make an enquiry to receive updates when Hajj registration reopens.',
    answerAr:
      'باقات الحج مغلقة حالياً. يمكنك تقديم استفسار لتلقي التحديثات عند إعادة فتح باب التسجيل للحج.',
    published: true,
    sortOrder: 2,
  },
  {
    id: 'faq-03',
    category: 'Packages',
    questionEn: 'What is included in each package?',
    questionAr: 'ما الذي تتضمنه كل باقة؟',
    answerEn:
      'Package inclusions depend on the applicable travel period and confirmed itinerary. The published Umrah package information includes visa arrangements, return tickets, accommodation, transportation, meals, Ihram kits and Ziyaarah to historical places.',
    answerAr:
      'تعتمد محتويات الباقة على فترة السفر والجدول المؤكد. تشمل بيانات باقات العمرة المنشورة ترتيبات التأشيرة، تذاكر العودة، الإقامة، المواصلات، الوجبات، مستلزمات الإحرام، وزيارة الأماكن التاريخية.',
    published: true,
    sortOrder: 3,
  },
  {
    id: 'faq-04',
    category: 'Guidance',
    questionEn: 'Do you assist first-time pilgrims?',
    questionAr: 'هل تساعدون المعتمرين والحجاج لأول مرة؟',
    answerEn:
      'Yes. First-time pilgrims receive practical orientation on preparation, travel documents, Ihram, the major rites and what to expect during the journey.',
    answerAr:
      'نعم. يتلقى المسافرون لأول مرة توجيهاً عملياً حول الاستعداد ووثائق السفر والإحرام والمناسك الرئيسية وما يمكن توقعه خلال الرحلة.',
    published: true,
    sortOrder: 4,
  },
  {
    id: 'faq-05',
    category: 'Travel',
    questionEn: 'Which Nigerian airport will we depart from?',
    questionAr: 'من أي مطار نيجيري ستكون المغادرة؟',
    answerEn:
      'The departure airport depends on the final group arrangement and flight schedule. It will be clearly stated in the confirmed itinerary before travel.',
    answerAr:
      'يعتمد مطار المغادرة على ترتيب المجموعة النهائي وجدول الرحلات الجوية، وسيتم توضيحه بوضوح في الجدول المؤكد قبل السفر.',
    published: true,
    sortOrder: 5,
  },
  {
    id: 'faq-06',
    category: 'Accommodation',
    questionEn: 'Can I request special accommodation?',
    questionAr: 'هل يمكنني طلب إقامة خاصة؟',
    answerEn:
      'Yes. Customers can make special accommodation requests. Availability and additional costs will be discussed before booking.',
    answerAr:
      'نعم. يمكن للعملاء تقديم طلبات إقامة خاصة. ستتم مناقشة التوفر وأي تكاليف إضافية قبل تأكيد الحجز.',
    published: true,
    sortOrder: 6,
  },
  {
    id: 'faq-07',
    category: 'Privacy',
    questionEn: 'Should I send passport information through the public form?',
    questionAr: 'هل يجب إرسال بيانات جواز السفر عبر النموذج العام؟',
    answerEn:
      'No. Sensitive documents should only be requested later through an approved secure process.',
    answerAr:
      'لا. يجب طلب المستندات الحساسة لاحقاً فقط عبر قناة آمنة ومعتمدة.',
    published: true,
    sortOrder: 7,
  },
];

export const INITIAL_GALLERY: GalleryItem[] = [
  {
    id: 'gal-01',
    titleEn: "The Holy Ka'bah at Twilight",
    titleAr: 'الكعبة المشرفة وقت الغروب',
    category: 'makkah',
    imageUrl: IMAGE_PATHS.heroKaabah,
    captionEn: 'Illustrative architectural imagery of Masjid al-Haram, Makkah.',
    captionAr: 'صورة معمارية توضيحية للمسجد الحرام بمكة المكرمة.',
    isOfficialGroupPhoto: false,
    published: true,
    sortOrder: 1,
  },
  {
    id: 'gal-02',
    titleEn: 'Masjid an-Nabawi at Dawn',
    titleAr: 'المسجد النبوي عند الفجر',
    category: 'madinah',
    imageUrl: IMAGE_PATHS.madinahNabawi,
    captionEn: 'Illustrative architectural imagery of the Green Dome and courtyard in Madinah.',
    captionAr: 'صورة معمارية توضيحية للقبة الخضراء وساحات المسجد النبوي بالمدينة المنورة.',
    isOfficialGroupPhoto: false,
    published: true,
    sortOrder: 2,
  },
  {
    id: 'gal-03',
    titleEn: 'Masjid al-Haram Evening Illumination',
    titleAr: 'أقواس المسجد الحرام ليلاً',
    category: 'makkah',
    imageUrl: IMAGE_PATHS.makkahNight,
    captionEn: 'Illustrative imagery reflecting the serenity of night prayers in Makkah.',
    captionAr: 'صورة توضيحية تعكس سكينة الليل في مكة المكرمة.',
    isOfficialGroupPhoto: false,
    published: true,
    sortOrder: 3,
  },
  {
    id: 'gal-04',
    titleEn: 'Sacred Islamic Architecture & Arches',
    titleAr: 'العمارة والأقواس الإسلامية',
    category: 'architecture',
    imageUrl: IMAGE_PATHS.islamicArches,
    captionEn: 'Illustrative imagery celebrating quiet geometric Islamic craftsmanship.',
    captionAr: 'صورة توضيحية للفن المعماري الإسلامي والزخارف الهندسية.',
    isOfficialGroupPhoto: false,
    published: true,
    sortOrder: 4,
  },
  {
    id: 'gal-05',
    titleEn: 'Comfortable Pilgrim Accommodation',
    titleAr: 'إقامة مريحة لضيوف الرحمن',
    category: 'accommodation',
    imageUrl: IMAGE_PATHS.hotelSuite,
    captionEn: 'Illustrative representation of restful hospitality near the Haramain.',
    captionAr: 'صورة توضيحية لأجواء الإقامة المريحة والهادئة.',
    isOfficialGroupPhoto: false,
    published: true,
    sortOrder: 5,
  },
  {
    id: 'gal-06',
    titleEn: 'Preparation & Ihram Essentials',
    titleAr: 'الاستعداد ومستلزمات الإحرام',
    category: 'preparation',
    imageUrl: IMAGE_PATHS.ihramPrep,
    captionEn: 'Illustrative preparation essentials for first-time and returning pilgrims.',
    captionAr: 'صورة توضيحية لمستلزمات الاستعداد لرحلة العمرة والحج.',
    isOfficialGroupPhoto: false,
    published: true,
    sortOrder: 6,
  },
];

export const INITIAL_ARTICLES: GuideArticle[] = [
  {
    id: 'art-umrah-guide',
    slug: 'how-to-perform-umrah',
    category: 'umrah',
    titleEn: 'How to Perform Umrah',
    titleAr: 'كيفية أداء العمرة',
    summaryEn:
      'A clear, respectful step-by-step introduction covering Ihram, Tawaf, Sa’i, and exiting Ihram for first-time and returning pilgrims.',
    summaryAr:
      'دليل واضح ومحترم يشرح خطوات الإحرام والطواف والسعي والتحلل بأسلوب مبسط.',
    sectionsEn: [
      {
        heading: '1. Understanding Ihram & Intention',
        body: 'Before crossing the appointed Miqat boundary, perform ritual purification, put on modest Ihram attire (two unstitched white cloths for men; regular modest covering for women), and make the sincere intention (Niyyah) for Umrah. Recite the Talbiyah quietly and sincerely as you travel toward Makkah.',
      },
      {
        heading: '2. Performing Tawaf',
        body: 'Upon entering Masjid al-Haram with humility, begin seven counter-clockwise circuits around the Ka’bah starting from the line of the Black Stone (Hajar al-Aswad). Keep your heart present in remembrance and personal supplication throughout each circuit.',
      },
      {
        heading: '3. Performing Sa’i',
        body: 'Proceed to Mount Safa and walk seven lengths between Safa and Marwah, finishing at Marwah. Walk calmly at a steady pace, using the time for sincere du’a, gratitude, and reflection.',
      },
      {
        heading: '4. Halq or Taqsir (Completing Umrah)',
        body: 'After completing Sa’i, men shave or trim their hair evenly, while women trim a small fingertip length from the ends of their hair. This concludes the rites of Umrah and lifts the restrictions of Ihram.',
      },
    ],
    sectionsAr: [
      {
        heading: '1. الإحرام والنية',
        body: 'قبل مجاوزة الميقات المحدد، يُستحب الاغتسال والتطهر ولبس ملابس الإحرام (إزار ورداء أبيضان غير مخيطين للرجال، واللباس الشرعي المحتشم للنساء)، ثم عقد النية الصادقة للعمرة وترديد التلبية بخشوع.',
      },
      {
        heading: '2. الطواف حول الكعبة',
        body: 'عند دخول المسجد الحرام بخشوع، يبدأ المعتمر سبعة أشواط عكس اتجاه عقارب الساعة بدءاً من محاذاة الحجر الأسود، مخلصاً الذكر والدعاء في كل شوط.',
      },
      {
        heading: '3. السعي بين الصفا والمروة',
        body: 'يتوجه المعتمر إلى الصفا ويمشي سبعة أشواط بين الصفا والمروة تنتهي عند المروة، مع المحافظة على الهدوء والدعاء والذكر.',
      },
      {
        heading: '4. الحلق أو التقصير',
        body: 'بعد إتمام السعي، يحلق الرجل شعر رأسه أو يقصره بالتساوي، وتقصر المرأة قدر أنملة من أطراف شعرها. وبذلك تتم مناسك العمرة وتنتهي محظورات الإحرام.',
      },
    ],
    published: true,
    updatedAt: '2026-12-27T00:00:00.000Z',
  },
  {
    id: 'art-hajj-guide',
    slug: 'understanding-the-hajj-journey',
    category: 'hajj',
    titleEn: 'Understanding the Hajj Journey',
    titleAr: 'فهم رحلة الحج',
    summaryEn:
      'An overview of the main days and stations of Hajj—Mina, Arafah, Muzdalifah, and Makkah—to support early spiritual and practical preparation.',
    summaryAr:
      'نظرة عامة على الأيام والمشاعر الرئيسية في الحج: منى وعرفات ومزدلفة ومكة للاستعداد المبكر.',
    sectionsEn: [
      {
        heading: 'Days of Hajj & Spiritual Focus',
        body: 'Hajj takes place annually during the month of Dhul-Hijjah. While Hajj registration with our agency is currently closed, understanding the stages helps prospective pilgrims prepare spiritually, physically, and financially well ahead of future announcements.',
      },
      {
        heading: '8th Dhul-Hijjah — Tarwiyah (Mina)',
        body: 'Pilgrims enter the state of Ihram for Hajj and travel to Mina, spending the day and night in prayer, remembrance, and rest ahead of the Day of Arafah.',
      },
      {
        heading: '9th Dhul-Hijjah — The Day of Arafah & Muzdalifah',
        body: 'Standing at Arafah is the central pillar of Hajj, dedicated to sincere supplication and seeking mercy. After sunset, pilgrims proceed to Muzdalifah to pray Maghrib and Isha combined, rest under the open sky, and gather pebbles.',
      },
      {
        heading: '10th–13th Dhul-Hijjah — Completion & Tashreeq Days',
        body: 'Pilgrims complete the rites of Rami (stoning), sacrifice (where applicable), shaving or trimming hair, Tawaf al-Ifadah, and Sa’i. The remaining days in Mina are spent in gratitude and remembrance before performing the Farewell Tawaf.',
      },
    ],
    sectionsAr: [
      {
        heading: 'أيام الحج والتركيز الروحي',
        body: 'يُؤدى الحج سنوياً في شهر ذي الحجة. ومع أن التسجيل مغلق حالياً لدينا، فإن التعرف على مراحل الحج يساعد الحجاج المرتقبين على الاستعداد الروحي والبدني والمالي مبكراً.',
      },
      {
        heading: 'الثامن من ذي الحجة — يوم التروية (منى)',
        body: 'يُحرم الحجاج بالحج ويتوجهون إلى منى، ويقضون اليوم والليلة في الصلاة والذكر والراحة استعداداً ليوم عرفة.',
      },
      {
        heading: 'التاسع من ذي الحجة — يوم عرفة والمزدلفة',
        body: 'الوقوف بعرفة هو الركن الأعظم في الحج ويُخصَّص للدعاء والاستغفار. وبعد الغروب ينفر الحجاج إلى مزدلفة للمبيت وأداء الصلاتين وجمع الحصى.',
      },
      {
        heading: 'الأيام من العاشر إلى الثالث عشر — إتمام المناسك وأيام التشريق',
        body: 'يُتم الحجاج الرمي والهدي والحلق أو التقصير وطواف الإفاضة والسعي، ثم يقضون أيام التشريق في منى بذكر الله قبل أداء طواف الوداع.',
      },
    ],
    published: true,
    updatedAt: '2026-12-27T00:00:00.000Z',
  },
  {
    id: 'art-ihram-tawaf-sai',
    slug: 'understanding-ihram-tawaf-and-sai',
    category: 'umrah',
    titleEn: 'Understanding Ihram, Tawaf & Sa’i',
    titleAr: 'فهم الإحرام والطواف والسعي',
    summaryEn:
      'Practical reminders for maintaining serenity, cleanliness, and focus during the foundational rites of Umrah.',
    summaryAr:
      'تذكيرات عملية للحفاظ على السكينة والطهارة والتركيز أثناء أركان العمرة الأساسية.',
    sectionsEn: [
      {
        heading: 'Respecting Ihram',
        body: 'Ihram is both a physical dress and a state of spiritual discipline—avoiding arguments, unkind speech, scented personal products, and unnecessary haste. Remind yourself regularly that patience is part of the worship.',
      },
      {
        heading: 'Navigating Tawaf Comfortably',
        body: 'Stay hydrated, remain mindful of elderly and vulnerable pilgrims around you, and choose calm walking lanes when the courtyard is busy. Keep count of each circuit carefully using a simple tally method.',
      },
      {
        heading: 'Pace Yourself During Sa’i',
        body: 'The corridor between Safa and Marwah is shaded and cooled. Wear comfortable permitted footwear or clean socks if needed, keep personal supplications short and heartfelt, and move steadily without pushing.',
      },
    ],
    sectionsAr: [
      {
        heading: 'آداب الإحرام',
        body: 'الإحرام لباس وانضباط روحي معاً؛ يشمل تجنب الجدال والكلام المؤذي والعطور والتعجل. ذكّر نفسك دوماً أن الصبر جزء أصيل من العبادة.',
      },
      {
        heading: 'أداء الطواف بارتياح',
        body: 'حافظ على شرب الماء، وراعِ كبار السن والضعفاء من حولك، واختر المسارات الهادئة عند الازدحام مع ضبط عدد الأشواط بدقة.',
      },
      {
        heading: 'الوتيرة المريحة في السعي',
        body: 'المسعى مظلل ومكيف؛ حافظ على وتيرة مشي متزنة مع الإكثار من الدعاء الصادق وتجنب التدافع.',
      },
    ],
    published: true,
    updatedAt: '2026-12-27T00:00:00.000Z',
  },
  {
    id: 'art-preparation-checklist',
    slug: 'preparation-checklist-and-packing',
    category: 'preparation',
    titleEn: 'Preparation Checklist, Documents & Packing Guide',
    titleAr: 'قائمة الاستعداد والوثائق ودليل الأمتعة',
    summaryEn:
      'Essential travel documents, personal clothing, health essentials, and spiritual reading suggestions for Nigerian pilgrims departing for Saudi Arabia.',
    summaryAr:
      'الوثائق الأساسية والملابس الشخصية والمستلزمات الصحية ونصائح الأمتعة للمسافرين إلى الأراضي المقدسة.',
    sectionsEn: [
      {
        heading: 'Travel Documents (Keep in Hand Luggage)',
        body: 'Valid international passport (requested securely only after booking confirmation), confirmed visa printout, return flight itinerary, yellow-fever or applicable vaccination records, emergency contact card, and hotel details provided during pre-departure orientation.',
      },
      {
        heading: 'Clothing & Footwear',
        body: 'Two sets of breathable cotton Ihram (for men) or modest loose abayas/attire (for women), comfortable worn-in sandals, extra socks, light sleepwear, a small lightweight pouch for shoes inside the mosques, and modest everyday wear for Ziyaarah.',
      },
      {
        heading: 'Health & Practical Essentials',
        body: 'Personal prescribed medication with packaging, unscented soap and toiletries for Ihram, reusable water bottle, compact power bank and travel adapter, small prayer mat, and a pocket copy of the Qur’an or personal du’a notes.',
      },
      {
        heading: 'Security Reminder',
        body: 'Never send passport copies or bank card details through the public enquiry form. Wait for an adviser to provide the approved secure submission channel after initial consultation.',
      },
    ],
    sectionsAr: [
      {
        heading: 'وثائق السفر (في حقيبة اليد)',
        body: 'جواز سفر ساري المفعول (يُطلب بشكل آمن لاحقاً بعد تأكيد الحجز فقط)، نسخة التأشيرة المعتمدة، جدول رحلات الطيران، شهادات التطعيم المطلوبة، بطاقة اتصال للطوارئ، وبيانات الفندق.',
      },
      {
        heading: 'الملابس والأحذية',
        body: 'طقمَا إحرام قطنيان مريحان للرجال أو ملابس محتشمة فضفاضة للنساء، صندل مريح، جوارب إضافية، وحقيبة صغيرة لحفظ الحذاء داخل الحرمين.',
      },
      {
        heading: 'المستلزمات الصحية والعملية',
        body: 'الأدوية الشخصية الموصوفة بعبواتها، صابون ومنظفات غير معطرة لفترة الإحرام، زجاجة ماء قابلة لإعادة الاستخدام، بطارية شحن متنقلة ومحوّل كهرباء، وسجادة صلاة خفيفة.',
      },
      {
        heading: 'تنبيه أمني',
        body: 'لا ترسل صور جواز السفر أو بيانات البطاقات البنكية عبر نموذج الاستفسار العام أبداً.',
      },
    ],
    published: true,
    updatedAt: '2026-12-27T00:00:00.000Z',
  },
];

export const INITIAL_CONTENT: AnnouncementItem[] = [
  {
    id: 'cnt-announcement',
    key: 'announcement_bar',
    textEn: 'Serving you is our honour — Your journey to the Holy Land, guided with care.',
    textAr: 'خدمتكم شرف لنا — رحلتك إلى الأراضي المقدسة، برعاية وإرشاد.',
    updatedAt: '2026-12-27T00:00:00.000Z',
  },
  {
    id: 'cnt-hero-heading',
    key: 'hero_heading',
    textEn: 'Your Journey to the Holy Land, Guided with Care.',
    textAr: 'رحلتك إلى الأراضي المقدسة، برعاية وإرشاد.',
    updatedAt: '2026-12-27T00:00:00.000Z',
  },
  {
    id: 'cnt-hero-subtitle',
    key: 'hero_subtitle',
    textEn:
      'Begin your Hajj or Umrah journey with organised travel support, careful guidance, comfortable arrangements and a team committed to serving the Guests of Allah with sincerity, integrity and compassion.',
    textAr:
      'ابدأ رحلة الحج أو العمرة بدعم سفر منظم وإرشاد دقيق وترتيبات مريحة وفريق ملتزم بخدمة ضيوف الرحمن بإخلاص ونزاهة ورحمة.',
    updatedAt: '2026-12-27T00:00:00.000Z',
  },
  {
    id: 'cnt-company-principle',
    key: 'company_principle',
    textEn: 'To seek the pleasure of Allah by serving His guests with dedication, integrity and compassion.',
    textAr: 'ابتغاء مرضاة الله تعالى عبر خدمة ضيوفه بإخلاص ونزاهة ورحمة.',
    updatedAt: '2026-12-27T00:00:00.000Z',
  },
  {
    id: 'cnt-package-disclaimer',
    key: 'package_disclaimer',
    textEn:
      'Final flights, visa arrangements, accommodation, feeding, baggage and Ziyaarah arrangements are subject to the final written itinerary and applicable travel requirements. Confirmed inclusions and payment conditions will be provided before payment.',
    textAr:
      'تخضع الرحلات النهائية وترتيبات التأشيرة والإقامة والوجبات والأمتعة والزيارات للبرنامج المكتوب النهائي ومتطلبات السفر المعمول بها. سيتم تقديم التفاصيل المؤكدة وشروط السداد قبل الدفع.',
    updatedAt: '2026-12-27T00:00:00.000Z',
  },
];

export const MISSION_POINTS_EN = [
  'To provide reliable, professional and Shari’ah-compliant Hajj and Umrah services.',
  'To serve every pilgrim with sincerity, honesty, respect and compassion.',
  'To ensure safe, comfortable and well-organised travel arrangements.',
  'To educate pilgrims on the correct performance of Hajj and Umrah according to the Qur’an and Sunnah.',
  'To provide quality accommodation, transportation and continuous support throughout the pilgrimage.',
  'To make the pilgrimage experience spiritually enriching, memorable and as stress-free as possible.',
  'To uphold transparency, accountability and excellence in every service.',
  'To seek the pleasure of Allah by serving His guests with dedication and integrity.',
];

export const MISSION_POINTS_AR = [
  'تقديم خدمات حج وعمرة موثوقة ومهنية ومتوافقة مع الشريعة الإسلامية.',
  'خدمة كل حاج ومعتمر بإخلاص وصدق واحترام ورحمة.',
  'ضمان ترتيبات سفر آمنة ومريحة ومنظمة بعناية.',
  'توعية الحجاج والمعتمرين بالأداء الصحيح للحج والعمرة وفق القرآن والسنة.',
  'توفير إقامة ومواصلات ذات جودة ودعم متواصل طوال الرحلة.',
  'جعل تجربة الحج والعمرة مثرية روحياً ومريحة وبأقل قدر ممكن من العناء.',
  'الالتزام بالشفافية والمساءلة والتميز في كل خدمة.',
  'ابتغاء مرضاة الله عبر خدمة ضيوفه بتفانٍ ونزاهة.',
];

export const VISION_POINTS_EN = [
  'To become a leading and trusted Hajj and Umrah travel company in Nigeria and beyond.',
  'To be recognised for excellence, professionalism and exceptional customer service.',
  'To inspire confidence through integrity and transparency.',
  'To contribute to the spiritual growth and unity of the Muslim Ummah through quality pilgrimage services.',
  'To expand services while remaining committed to Islamic values and ethics.',
  'To become a preferred choice for pilgrims seeking a safe, comfortable and rewarding journey.',
  'To build lasting relationships through trust, care and reliability.',
  'To remain a symbol of quality, excellence and dedicated service to the Guests of Allah.',
];

export const VISION_POINTS_AR = [
  'أن نصبح شركة رائدة وموثوقة لخدمات الحج والعمرة في نيجيريا وخارجها.',
  'أن نُعرف بالتميز والمهنية وخدمة العملاء الاستثنائية.',
  'أن نلهم الثقة من خلال النزاهة والشفافية.',
  'المساهمة في النمو الروحي ووحدة الأمة الإسلامية عبر خدمات حج وعمرة عالية الجودة.',
  'توسيع خدماتنا مع الالتزام التام بالقيم والأخلاق الإسلامية.',
  'أن نكون الخيار المفضل للحجاج والمعتمرين الباحثين عن رحلة آمنة ومريحة ومباركة.',
  'بناء علاقات دائمة قائمة على الثقة والرعاية والموثوقية.',
  'البقاء رمزاً للجودة والتميز والخدمة المتفانية لضيوف الرحمن.',
];

export const SERVICES_LIST = [
  {
    number: '01',
    titleEn: 'Hajj Pilgrimage',
    titleAr: 'رحلة الحج',
    descEn:
      'Structured coordination and spiritual guidance for Hajj when registration windows are officially open, with clear communication throughout.',
    descAr:
      'تنسيق منظم وإرشاد روحي لموسم الحج عند فتح باب التسجيل رسمياً مع تواصل واضح طوال المراحل.',
  },
  {
    number: '02',
    titleEn: 'Umrah Pilgrimage',
    titleAr: 'رحلة العمرة',
    descEn:
      'Dedicated seasonal Umrah packages across selected travel windows—including Ramadan and mid-year departures—for individuals, couples, and families.',
    descAr:
      'باقات عمرة موسمية مخصصة تشمل رمضان ومواعيد منتصف العام للأفراد والأزواج والعائلات.',
  },
  {
    number: '03',
    titleEn: 'Visa Assistance',
    titleAr: 'المساعدة في التأشيرات',
    descEn:
      'Careful document review and application submission support for Umrah and Hajj visas, subject to Saudi authorities’ policies and final approval decisions.',
    descAr:
      'مراجعة دقيقة للوثائق ومساعدة في تقديم طلبات التأشيرة، علماً بأن القبول النهائي يخضع لقرارات الجهات المختصة.',
  },
  {
    number: '04',
    titleEn: 'Flights and Accommodation',
    titleAr: 'الطيران والإقامة',
    descEn:
      'Coordination of return air travel and hotel bookings in Makkah and Madinah matching each confirmed written itinerary and room-sharing preference.',
    descAr:
      'تنسيق تذاكر الطيران ذهاباً وإياباً وحجوزات الفنادق في مكة والمدينة وفق البرنامج المكتوب المؤكد.',
  },
  {
    number: '05',
    titleEn: 'Ground Transportation',
    titleAr: 'المواصلات الأرضية',
    descEn:
      'Planned inter-city transfers between airports, Madinah, and Makkah, as well as local transport for scheduled Ziyaarah excursions.',
    descAr:
      'تنقلات منظمة بين المطارات والمدينة المنورة ومكة المكرمة وكذلك المواصلات الخاصة بالزيارات المجدولة.',
  },
  {
    number: '06',
    titleEn: 'Pilgrim Resources and Education',
    titleAr: 'موارد وتوعية الحجاج والمعتمرين',
    descEn:
      'Accessible guides, preparation checklists, packing recommendations, and clear explanations of Ihram, Tawaf, Sa’i, and Hajj stages.',
    descAr:
      'أدلة مبسطة وقوائم استعداد وتوصيات للأمتعة وشرح واضح للإحرام والطواف والسعي ومراحل الحج.',
  },
  {
    number: '07',
    titleEn: 'Pre-departure Orientation',
    titleAr: 'الندوة التحضيرية قبل السفر',
    descEn:
      'Practical seminars helping first-time and returning pilgrims understand travel logistics, rituals, etiquette, and what to expect upon arrival.',
    descAr:
      'ندوات عملية تساعد المسافرين لأول مرة والعائدين على فهم ترتيبات السفر والمناسك والآداب وما يُتوقع عند الوصول.',
  },
  {
    number: '08',
    titleEn: 'Pilgrimage Guidance and Support',
    titleAr: 'الإرشاد والدعم طوال الرحلة',
    descEn:
      'Attentive on-ground coordination and respectful guidance throughout your stay in Madinah and Makkah, right through your safe return and follow-up.',
    descAr:
      'تنسيق متواصل وإرشاد محترم طوال فترة إقامتك في المدينة المنورة ومكة المكرمة وحتى عودتك سالماً.',
  },
];

export const JOURNEY_STEPS = [
  {
    step: '01',
    titleEn: 'Consultation',
    titleAr: 'الاستشارة الأولية',
    descEn: 'Speak with an adviser about travel windows, family needs, and questions.',
    descAr: 'تحدث مع مستشارينا حول المواعيد واحتياجات العائلة وأي استفسارات.',
  },
  {
    step: '02',
    titleEn: 'Package Confirmation & Documentation',
    titleAr: 'تأكيد الباقة والوثائق',
    descEn: 'Review the written itinerary, confirmed price, payment terms, and document checklist.',
    descAr: 'مراجعة البرنامج المكتوب والسعر المؤكد وشروط السداد وقائمة المستندات.',
  },
  {
    step: '03',
    titleEn: 'Visa & Travel Processing',
    titleAr: 'معالجة التأشيرة والسفر',
    descEn: 'Submit documents through our approved process for visa and travel coordination.',
    descAr: 'تقديم المستندات عبر قناتنا المعتمدة لتنسيق التأشيرة وحجوزات السفر.',
  },
  {
    step: '04',
    titleEn: 'Pre-departure Orientation',
    titleAr: 'الندوة التحضيرية',
    descEn: 'Attend practical guidance covering rites, packing, health tips, and group timings.',
    descAr: 'حضور جلسة التوجيه العملي للمناسك والأمتعة وإرشادات السفر والمواعيد.',
  },
  {
    step: '05',
    titleEn: 'Pilgrimage Support',
    titleAr: 'الدعم خلال الرحلة',
    descEn: 'Travel with organised transfers, guided Ziyaarah, and responsive team assistance.',
    descAr: 'السفر مع تنقلات منظمة وزيارات مرشدة ودعم مستمر من الفريق.',
  },
  {
    step: '06',
    titleEn: 'Safe Return & Follow-up',
    titleAr: 'العودة الآمنة والمتابعة',
    descEn: 'Return home safely with courteous check-ins and ongoing community connection.',
    descAr: 'العودة إلى الوطن بسلام مع تواصل ودي ومتابعة مستمرة.',
  },
];

export const CORE_VALUES = [
  {
    titleEn: 'Sincerity',
    titleAr: 'الإخلاص',
    descEn: 'Serving every pilgrim with pure intention and genuine goodwill.',
    descAr: 'خدمة كل حاج ومعتمر بنية صادقة وإحسان.',
  },
  {
    titleEn: 'Integrity',
    titleAr: 'النزاهة',
    descEn: 'Honest expectations, clear pricing, and truthful communication.',
    descAr: 'وضوح في التوقعات وشفافية في الأسعار وصدق في التعامل.',
  },
  {
    titleEn: 'Compassion',
    titleAr: 'الرحمة',
    descEn: 'Patient, dignified assistance especially for elders and first-time travellers.',
    descAr: 'رعاية صبورة وكريمة خصوصاً لكبار السن والمسافرين لأول مرة.',
  },
  {
    titleEn: 'Trust',
    titleAr: 'الأمانة والثقة',
    descEn: 'Protecting client information and honouring every written commitment.',
    descAr: 'حفظ بيانات العملاء والوفاء بكل التزام مكتوب.',
  },
  {
    titleEn: 'Professionalism',
    titleAr: 'المهنية',
    descEn: 'Well-coordinated schedules, attentive logistics, and calm execution.',
    descAr: 'جداول منظمة وترتيبات دقيقة وتنفيذ هادئ.',
  },
  {
    titleEn: 'Accountability',
    titleAr: 'المساءلة',
    descEn: 'Clear written itineraries before payment and responsive support throughout.',
    descAr: 'برامج مكتوبة واضحة قبل الدفع واستجابة سريعة طوال الوقت.',
  },
];
