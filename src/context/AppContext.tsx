import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
} from 'react';
import {
  INITIAL_ARTICLES,
  INITIAL_CONTENT,
  INITIAL_FAQS,
  INITIAL_GALLERY,
  INITIAL_PACKAGES,
  INITIAL_SETTINGS,
  INITIAL_TESTIMONIALS,
} from '../../shared/seedData.ts';
import type { Language, PublicSitePayload } from '../../shared/types.ts';

interface AppContextValue {
  lang: Language;
  setLang: (lang: Language) => void;
  toggleLang: () => void;
  path: string;
  navigate: (to: string) => void;
  site: PublicSitePayload;
  loadingSite: boolean;
  refreshSite: () => Promise<void>;
  getContentText: (key: string, fallbackEn: string, fallbackAr: string) => string;
  demoModalOpen: boolean;
  openDemoModal: () => void;
  closeDemoModal: () => void;
}

const DEFAULT_PAYLOAD: PublicSitePayload = {
  settings: INITIAL_SETTINGS,
  packages: INITIAL_PACKAGES.filter((p) => p.status === 'active' || p.status === 'sold_out'),
  testimonials: INITIAL_TESTIMONIALS.filter((t) => t.published),
  faqs: INITIAL_FAQS.filter((f) => f.published),
  gallery: INITIAL_GALLERY.filter((g) => g.published),
  articles: INITIAL_ARTICLES.filter((a) => a.published),
  content: INITIAL_CONTENT,
  storageConfigured: false,
  storageMode: 'reference_seed',
};

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Language>(() => {
    try {
      return localStorage.getItem('ahf_lang') === 'ar' ? 'ar' : 'en';
    } catch {
      return 'en';
    }
  });
  const [path, setPath] = useState<string>(() => window.location.pathname || '/');
  const [site, setSite] = useState<PublicSitePayload>(DEFAULT_PAYLOAD);
  const [loadingSite, setLoadingSite] = useState<boolean>(true);
  const [demoModalOpen, setDemoModalOpen] = useState<boolean>(false);

  const openDemoModal = useCallback(() => setDemoModalOpen(true), []);
  const closeDemoModal = useCallback(() => setDemoModalOpen(false), []);

  const setLang = useCallback((next: Language) => {
    setLangState(next);
    try {
      localStorage.setItem('ahf_lang', next);
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const toggleLang = useCallback(() => {
    setLang(lang === 'en' ? 'ar' : 'en');
  }, [lang, setLang]);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  const navigate = useCallback((to: string) => {
    const clean = to.startsWith('/') ? to : `/${to}`;
    if (window.location.pathname + window.location.search === clean) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.history.pushState({}, '', clean);
    setPath(window.location.pathname);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setPath(window.location.pathname || '/');
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const refreshSite = useCallback(async () => {
    try {
      const res = await fetch('/api/public/data');
      const contentType = res.headers.get('content-type') || '';
      if (res.ok && contentType.includes('application/json')) {
        const data = (await res.json()) as Partial<PublicSitePayload>;
        if (data && data.settings && Array.isArray(data.packages)) {
          setSite(data as PublicSitePayload);
        }
      }
    } catch {
      // Retain preloaded demonstration content when live backend is unavailable
    } finally {
      setLoadingSite(false);
    }
  }, []);

  useEffect(() => {
    void refreshSite();
  }, [refreshSite]);

  useEffect(() => {
    const baseTitle =
      lang === 'ar'
        ? 'الهدى والفرقان لخدمات الحج والعمرة | أوسوجبو'
        : site.settings.seoTitle || 'AL-HUDAA WAL-FURQAAN Hajj & Umrah Services';
    document.title = baseTitle;
    const descMeta = document.querySelector('meta[name="description"]');
    if (descMeta && site.settings.seoDescription) {
      descMeta.setAttribute('content', site.settings.seoDescription);
    }
  }, [lang, path, site.settings.seoTitle, site.settings.seoDescription]);

  const getContentText = useCallback(
    (key: string, fallbackEn: string, fallbackAr: string) => {
      const found = site.content.find((c) => c.key === key);
      if (found) {
        return lang === 'ar' ? found.textAr || fallbackAr : found.textEn || fallbackEn;
      }
      return lang === 'ar' ? fallbackAr : fallbackEn;
    },
    [site.content, lang]
  );

  return (
    <AppContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        path,
        navigate,
        site,
        loadingSite,
        refreshSite,
        getContentText,
        demoModalOpen,
        openDemoModal,
        closeDemoModal,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
