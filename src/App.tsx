import { Layout } from './components/Layout.tsx';
import { AppProvider, useApp } from './context/AppContext.tsx';
import { AboutPage, ServicesPage } from './pages/AboutAndServicesPages.tsx';
import { AdminDashboardPage } from './pages/AdminDashboardPage.tsx';
import { AdminLoginPage } from './pages/AdminLoginPage.tsx';
import { BookingPage, ContactPage, PolicyPage } from './pages/BookingAndContactPages.tsx';
import {
  FaqPage,
  GalleryPage,
  HajjGuidePage,
  ResourcesPage,
  UmrahGuidePage,
} from './pages/GuidesAndGalleryPages.tsx';
import { HomePage } from './pages/HomePage.tsx';
import {
  HajjPackagesPage,
  PackageDetailPage,
  UmrahPackagesPage,
} from './pages/PackagesPages.tsx';

function Router() {
  const { path, navigate } = useApp();
  const cleanPath = path.replace(/\/+$/, '') || '/';

  // Admin standalone chrome
  if (cleanPath === '/admin/login' || cleanPath === '/admin') {
    return <AdminLoginPage />;
  }
  if (cleanPath === '/admin/dashboard') {
    return <AdminDashboardPage />;
  }

  let page;
  if (cleanPath === '/') {
    page = <HomePage />;
  } else if (cleanPath === '/about') {
    page = <AboutPage />;
  } else if (cleanPath === '/services') {
    page = <ServicesPage />;
  } else if (cleanPath === '/umrah') {
    page = <UmrahPackagesPage />;
  } else if (cleanPath === '/hajj') {
    page = <HajjPackagesPage />;
  } else if (cleanPath.startsWith('/packages/')) {
    const slug = decodeURIComponent(cleanPath.slice('/packages/'.length));
    page = <PackageDetailPage slug={slug} />;
  } else if (cleanPath === '/hajj-guide') {
    page = <HajjGuidePage />;
  } else if (cleanPath === '/umrah-guide') {
    page = <UmrahGuidePage />;
  } else if (cleanPath === '/resources') {
    page = <ResourcesPage />;
  } else if (cleanPath === '/gallery') {
    page = <GalleryPage />;
  } else if (cleanPath === '/faq') {
    page = <FaqPage />;
  } else if (cleanPath === '/contact') {
    page = <ContactPage />;
  } else if (cleanPath === '/book') {
    page = <BookingPage />;
  } else if (cleanPath === '/policies/privacy') {
    page = <PolicyPage kind="privacy" />;
  } else if (cleanPath === '/policies/terms') {
    page = <PolicyPage kind="terms" />;
  } else if (cleanPath === '/policies/booking') {
    page = <PolicyPage kind="booking" />;
  } else if (cleanPath === '/policies/cancellation') {
    page = <PolicyPage kind="cancellation" />;
  } else {
    page = (
      <div className="max-w-2xl mx-auto px-4 py-28 text-center space-y-5">
        <h1 className="font-display text-4xl font-semibold text-[#022C22]">Page Not Found</h1>
        <p className="text-sm text-[#202824]/70">
          The page you requested could not be found.
        </p>
        <button
          type="button"
          onClick={() => navigate('/')}
          className="px-6 py-3 bg-[#064E3B] text-[#FAF8F1] text-sm font-semibold rounded-sm cursor-pointer"
        >
          Return Home
        </button>
      </div>
    );
  }

  return <Layout>{page}</Layout>;
}

export default function App() {
  return (
    <AppProvider>
      <Router />
    </AppProvider>
  );
}
