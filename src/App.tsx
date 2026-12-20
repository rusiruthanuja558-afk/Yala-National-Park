import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Footer } from './components/Footer';
import { RouteTransitionBar } from './components/MotionPrimitives';
import { Navbar } from './components/Navbar';
import { SafariInquiryModal } from './components/SafariInquiryModal';
import { SpeciesModal } from './components/SpeciesModal';
import { TRANSLATIONS } from './data/translations';
import { AboutPage } from './pages/AboutPage';
import { BlogContactPage } from './pages/BlogContactPage';
import { ConservationPage } from './pages/ConservationPage';
import { ExplorePage } from './pages/ExplorePage';
import { GalleryPage } from './pages/GalleryPage';
import { HomePage } from './pages/HomePage';
import { SafariPage } from './pages/SafariPage';
import { WildlifePage } from './pages/WildlifePage';
import { Language, PageId, SpeciesRecord } from './types/yala';

const VALID_PAGES: PageId[] = [
  'home',
  'about',
  'wildlife',
  'safari',
  'explore',
  'gallery',
  'conservation',
  'journal',
];

function getInitialPage(): PageId {
  const hash = window.location.hash.replace('#', '').split('/')[0] as PageId;
  return VALID_PAGES.includes(hash) ? hash : 'home';
}

function getInitialLanguage(): Language {
  try {
    const saved = localStorage.getItem('yala_lang') as Language | null;
    if (saved && (saved === 'en' || saved === 'si' || saved === 'ta')) {
      return saved;
    }
  } catch {
    // ignore storage errors
  }
  return 'en';
}

export default function App() {
  const [activePage, setActivePage] = useState<PageId>(getInitialPage);
  const [language, setLanguage] = useState<Language>(getInitialLanguage);
  const [selectedSpecies, setSelectedSpecies] = useState<SpeciesRecord | null>(null);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryDefaultType, setInquiryDefaultType] = useState('Morning Safari');
  const [showBackToTop, setShowBackToTop] = useState(false);

  const t = TRANSLATIONS[language];

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 520);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const next = getInitialPage();
      setActivePage(next);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    const timer = setTimeout(() => {
      gsap.registerPlugin(ScrollTrigger);
      ScrollTrigger.refresh();
    }, 120);
    return () => clearTimeout(timer);
  }, [language, activePage]);

  const handleChangeLanguage = (lang: Language) => {
    setLanguage(lang);
    try {
      localStorage.setItem('yala_lang', lang);
    } catch {
      // ignore storage errors
    }
  };

  const handleNavigate = (page: PageId, anchor?: string) => {
    setActivePage(page);
    window.history.replaceState(null, '', page === 'home' ? '#' : `#${page}`);
    if (anchor) {
      setTimeout(() => {
        const el = document.getElementById(anchor);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenInquiry = (safariType = 'Morning Safari') => {
    setInquiryDefaultType(safariType);
    setInquiryOpen(true);
  };

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#1A211E]">
      <RouteTransitionBar routeKey={`${activePage}-${language}`} />
      <Navbar
        activePage={activePage}
        language={language}
        t={t}
        onNavigate={handleNavigate}
        onChangeLanguage={handleChangeLanguage}
        onOpenInquiry={handleOpenInquiry}
      />

      <main className="flex-1">
        {activePage === 'home' && (
          <HomePage
            t={t}
            language={language}
            onNavigate={handleNavigate}
            onOpenInquiry={handleOpenInquiry}
          />
        )}
        {activePage === 'about' && <AboutPage t={t} />}
        {activePage === 'wildlife' && (
          <WildlifePage t={t} onSelectSpecies={(species) => setSelectedSpecies(species)} />
        )}
        {activePage === 'safari' && (
          <SafariPage t={t} onOpenInquiry={handleOpenInquiry} />
        )}
        {activePage === 'explore' && <ExplorePage t={t} />}
        {activePage === 'gallery' && <GalleryPage t={t} />}
        {activePage === 'conservation' && <ConservationPage t={t} />}
        {activePage === 'journal' && <BlogContactPage t={t} />}
      </main>

      <Footer t={t} onNavigate={handleNavigate} />

      <SpeciesModal
        species={selectedSpecies}
        onClose={() => setSelectedSpecies(null)}
      />

      <SafariInquiryModal
        open={inquiryOpen}
        defaultSafariType={inquiryDefaultType}
        onClose={() => setInquiryOpen(false)}
      />

      {showBackToTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label={t.cta.backToTop}
          className="fixed bottom-6 right-6 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-[#D6E1DC] bg-[#1E4D36] text-white shadow-lg transition-transform hover:scale-105 hover:bg-[#122E21]"
        >
          <ArrowUp className="h-5 w-5" />
        </button>
      )}
    </div>
  );
}
