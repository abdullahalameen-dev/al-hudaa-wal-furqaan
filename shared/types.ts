export type Language = 'en' | 'ar';

export type PackageType = 'umrah' | 'hajj';

export type PackageStatus =
  | 'active'
  | 'needs_verification'
  | 'sold_out'
  | 'unpublished'
  | 'archived';

export interface TravelPackage {
  id: string;
  slug: string;
  type: PackageType;
  titleEn: string;
  titleAr: string;
  travelPeriodEn: string;
  travelPeriodAr: string;
  priceNgn: number | null;
  priceNoteEn: string;
  priceNoteAr: string;
  summaryEn: string;
  summaryAr: string;
  inclusionsEn: string[];
  inclusionsAr: string[];
  imageUrl: string;
  status: PackageStatus;
  featured: boolean;
  needsConfirmationLabel: boolean;
  departureDate: string;
  updatedAt: string;
}

export type BookingStatus =
  | 'new'
  | 'pending'
  | 'contacted'
  | 'confirmed'
  | 'completed'
  | 'cancelled';

export interface BookingEnquiry {
  id: string;
  reference: string;
  enquiryType: 'umrah' | 'hajj' | 'hajj_waitlist' | 'contact';
  fullName: string;
  phone: string;
  whatsapp: string;
  email: string;
  nationality: string;
  residence: string;
  packageId: string;
  packageTitle: string;
  preferredPeriod: string;
  totalPilgrims: number;
  adults: number;
  children: number;
  accommodationRequest: string;
  additionalRequests: string;
  consentGiven: boolean;
  status: BookingStatus;
  internalNotes: string;
  createdAt: string;
  updatedAt: string;
}

export interface Testimonial {
  id: string;
  name: string;
  context: string;
  quoteEn: string;
  quoteAr: string;
  published: boolean;
  sortOrder: number;
}

export interface FAQItem {
  id: string;
  questionEn: string;
  questionAr: string;
  answerEn: string;
  answerAr: string;
  category: string;
  published: boolean;
  sortOrder: number;
}

export interface GalleryItem {
  id: string;
  titleEn: string;
  titleAr: string;
  category: 'makkah' | 'madinah' | 'architecture' | 'accommodation' | 'preparation' | 'groups';
  imageUrl: string;
  captionEn: string;
  captionAr: string;
  isOfficialGroupPhoto: boolean;
  published: boolean;
  sortOrder: number;
}

export interface GuideArticle {
  id: string;
  slug: string;
  category: 'umrah' | 'hajj' | 'preparation' | 'resources';
  titleEn: string;
  titleAr: string;
  summaryEn: string;
  summaryAr: string;
  sectionsEn: { heading: string; body: string }[];
  sectionsAr: { heading: string; body: string }[];
  published: boolean;
  updatedAt: string;
}

export interface AnnouncementItem {
  id: string;
  key: string;
  textEn: string;
  textAr: string;
  updatedAt: string;
}

export interface SiteSettings {
  companyName: string;
  companyNameAr: string;
  taglineEn: string;
  taglineAr: string;
  cacNumber: string;
  mainPhone: string;
  additionalPhones: string[];
  whatsappNumber: string;
  email: string;
  headOfficeAddress: string;
  branchOfficeAddress: string;
  businessHoursEn: string;
  businessHoursAr: string;
  logoUrl: string;
  hajjRegistrationOpen: boolean;
  hajjNoticeEn: string;
  hajjNoticeAr: string;
  announcementEn: string;
  announcementAr: string;
  bankName: string;
  bankAccountName: string;
  bankAccountNumber: string;
  bankInstructionsEn: string;
  bankInstructionsAr: string;
  bankPaymentReferenceNote: string;
  bankPaymentPhone: string;
  socialFacebook: string;
  socialInstagram: string;
  socialX: string;
  socialYouTube: string;
  seoTitle: string;
  seoDescription: string;
  policyLastReviewed: string;
}

export interface PublicSitePayload {
  settings: SiteSettings;
  packages: TravelPackage[];
  testimonials: Testimonial[];
  faqs: FAQItem[];
  gallery: GalleryItem[];
  articles: GuideArticle[];
  content: AnnouncementItem[];
  storageConfigured: boolean;
  storageMode: 'google_sheets' | 'reference_seed';
}

export interface AdminDashboardPayload extends PublicSitePayload {
  bookings: BookingEnquiry[];
  allPackages: TravelPackage[];
  sheetsStatus: {
    configured: boolean;
    connected: boolean;
    spreadsheetIdSet: boolean;
    serviceEmailSet: boolean;
    privateKeySet: boolean;
    missingTabs?: string[];
    error?: string;
  };
}
