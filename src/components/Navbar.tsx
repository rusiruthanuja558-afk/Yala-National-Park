import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Globe, Menu, X } from 'lucide-react';
import { TranslationPack } from '../data/translations';
import { Language, PageId } from '../types/yala';

interface NavbarProps {
  activePage: PageId;
  language: Language;
  t: TranslationPack;
  onNavigate: (page: PageId, anchor?: string) => void;
  onChangeLanguage: (lang: Language) => void;
  onOpenInquiry: (safariType?: string) => void;
}

export function Navbar({
  activePage,
  language,
  t,
  onNavigate,
  onChangeLanguage,
  onOpenInquiry,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const isTransparentHero = activePage === 'home' && !scrolled && !menuOpen;

  const navLinkClass = (active: boolean) =>
    `nav-underline-link whitespace-nowrap shrink-0 text-sm font-medium transition-colors pb-0.5 ${
      isTransparentHero
        ? active
          ? 'text-white'
          : 'text-white/85 hover:text-white'
        : active
          ? 'text-[#122E21]'
          : 'text-[#4B5952] hover:text-[#122E21]'
    }`;

  const go = (page: PageId, anchor?: string) => {
    setDropdownOpen(false);
    setMenuOpen(false);
    onNavigate(page, anchor);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
        isTransparentHero
          ? 'bg-gradient-to-b from-[#0D2118]/65 to-transparent text-white backdrop-blur-[4px]'
          : 'glass-nav-scrolled text-[#122E21]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-6 md:px-10">
        {/* Zone 1: Single-element brand wordmark */}
        <button
          type="button"
          onClick={() => go('home')}
          className={`font-editorial text-xl font-semibold tracking-wider whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 ${
            isTransparentHero ? 'text-white' : 'text-[#122E21]'
          }`}
        >
          YALA
        </button>

        {/* Zone 2: Concise single-line nav links + Explore dropdown */}
        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary navigation">
          <button
            type="button"
            data-active={activePage === 'about'}
            onClick={() => go('about')}
            className={navLinkClass(activePage === 'about')}
          >
            {t.nav.about}
          </button>
          <button
            type="button"
            data-active={activePage === 'wildlife'}
            onClick={() => go('wildlife')}
            className={navLinkClass(activePage === 'wildlife')}
          >
            {t.nav.wildlife}
          </button>
          <button
            type="button"
            data-active={activePage === 'safari'}
            onClick={() => go('safari')}
            className={navLinkClass(activePage === 'safari')}
          >
            {t.nav.safari}
          </button>
          <button
            type="button"
            data-active={activePage === 'explore'}
            onClick={() => go('explore')}
            className={navLinkClass(activePage === 'explore')}
          >
            {t.nav.destinations}
          </button>

          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              onClick={() => setDropdownOpen((v) => !v)}
              aria-expanded={dropdownOpen}
              className={`nav-underline-link inline-flex items-center gap-1 whitespace-nowrap shrink-0 text-sm font-medium transition-colors pb-0.5 ${
                isTransparentHero
                  ? 'text-white/85 hover:text-white'
                  : 'text-[#4B5952] hover:text-[#122E21]'
              }`}
            >
              <span>{t.nav.more}</span>
              <ChevronDown className={`h-3.5 w-3.5 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {dropdownOpen && (
              <div className="glass-surface animate-dropdown-reveal absolute right-0 mt-3 w-56 overflow-hidden rounded-xl py-2 text-[#122E21] shadow-xl">
                <button type="button" onClick={() => go('wildlife', 'birds-section')} className="block w-full px-4 py-2 text-left text-sm hover:bg-[#F2F7FA]">
                  {t.nav.birds}
                </button>
                <button type="button" onClick={() => go('wildlife', 'flora-section')} className="block w-full px-4 py-2 text-left text-sm hover:bg-[#F2F7FA]">
                  {t.nav.flora}
                </button>
                <button type="button" onClick={() => go('gallery')} className="block w-full px-4 py-2 text-left text-sm hover:bg-[#F2F7FA]">
                  {t.nav.gallery}
                </button>
                <button type="button" onClick={() => go('conservation')} className="block w-full px-4 py-2 text-left text-sm hover:bg-[#F2F7FA]">
                  {t.nav.conservation}
                </button>
                <button type="button" onClick={() => go('explore', 'travel-guide')} className="block w-full px-4 py-2 text-left text-sm hover:bg-[#F2F7FA]">
                  {t.nav.travelGuide}
                </button>
                <button type="button" onClick={() => go('journal')} className="block w-full px-4 py-2 text-left text-sm hover:bg-[#F2F7FA]">
                  {t.nav.blog}
                </button>
                <button type="button" onClick={() => go('journal', 'contact-section')} className="block w-full px-4 py-2 text-left text-sm hover:bg-[#F2F7FA]">
                  {t.nav.contact}
                </button>
              </div>
            )}
          </div>
        </nav>

        {/* Zone 3: Language switcher + single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <div
            className={`hidden items-center gap-1 rounded-lg border px-1.5 py-1 text-[11px] font-medium sm:flex ${
              isTransparentHero
                ? 'border-white/30 bg-black/25 text-white'
                : 'border-[#D6E1DC] bg-[#F2F7FA] text-[#122E21]'
            }`}
            role="group"
            aria-label="Select language"
          >
            <Globe className="mr-0.5 h-3 w-3 opacity-75" />
            {(['en', 'si', 'ta'] as Language[]).map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => onChangeLanguage(lang)}
                className={`rounded px-1.5 py-0.5 transition-colors whitespace-nowrap ${
                  language === lang
                    ? isTransparentHero
                      ? 'bg-white text-[#122E21]'
                      : 'bg-[#1E4D36] text-white'
                    : isTransparentHero
                      ? 'text-white/80 hover:text-white'
                      : 'text-[#4B5952] hover:text-[#122E21]'
                }`}
              >
                {lang === 'en' ? 'EN' : lang === 'si' ? 'සිං' : 'தமி'}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => onOpenInquiry('Morning Safari')}
            className="hidden rounded-lg bg-[#1E4D36] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#122E21] whitespace-nowrap shrink-0 md:inline-flex"
          >
            {t.nav.planSafari}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className={`rounded-lg p-2 lg:hidden ${
              isTransparentHero ? 'text-white hover:bg-white/15' : 'text-[#122E21] hover:bg-[#F2F7FA]'
            }`}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile full drawer */}
      {menuOpen && (
        <div className="glass-surface animate-dropdown-reveal px-6 py-5 text-[#122E21] shadow-xl lg:hidden">
          <div className="mb-4 flex items-center gap-2 border-b border-[#D6E1DC] pb-4">
            <Globe className="h-4 w-4 text-[#1E4D36]" />
            {(['en', 'si', 'ta'] as Language[]).map((lang) => (
              <button
                key={lang}
                type="button"
                onClick={() => onChangeLanguage(lang)}
                className={`rounded-md px-3 py-1.5 text-xs font-semibold ${
                  language === lang ? 'bg-[#1E4D36] text-white' : 'bg-[#F2F7FA] text-[#122E21]'
                }`}
              >
                {lang === 'en' ? 'English' : lang === 'si' ? 'සිංහල' : 'தமிழ்'}
              </button>
            ))}
          </div>
          <nav className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm font-medium" aria-label="Mobile navigation">
            <button type="button" onClick={() => go('home')} className="text-left py-1 hover:text-[#1E4D36]">{t.nav.home}</button>
            <button type="button" onClick={() => go('about')} className="text-left py-1 hover:text-[#1E4D36]">{t.nav.about}</button>
            <button type="button" onClick={() => go('wildlife')} className="text-left py-1 hover:text-[#1E4D36]">{t.nav.wildlife}</button>
            <button type="button" onClick={() => go('wildlife', 'birds-section')} className="text-left py-1 hover:text-[#1E4D36]">{t.nav.birds}</button>
            <button type="button" onClick={() => go('wildlife', 'flora-section')} className="text-left py-1 hover:text-[#1E4D36]">{t.nav.flora}</button>
            <button type="button" onClick={() => go('safari')} className="text-left py-1 hover:text-[#1E4D36]">{t.nav.safari}</button>
            <button type="button" onClick={() => go('explore')} className="text-left py-1 hover:text-[#1E4D36]">{t.nav.destinations}</button>
            <button type="button" onClick={() => go('gallery')} className="text-left py-1 hover:text-[#1E4D36]">{t.nav.gallery}</button>
            <button type="button" onClick={() => go('conservation')} className="text-left py-1 hover:text-[#1E4D36]">{t.nav.conservation}</button>
            <button type="button" onClick={() => go('explore', 'travel-guide')} className="text-left py-1 hover:text-[#1E4D36]">{t.nav.travelGuide}</button>
            <button type="button" onClick={() => go('journal')} className="text-left py-1 hover:text-[#1E4D36]">{t.nav.blog}</button>
            <button type="button" onClick={() => go('journal', 'contact-section')} className="text-left py-1 hover:text-[#1E4D36]">{t.nav.contact}</button>
          </nav>
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onOpenInquiry('Morning Safari');
            }}
            className="mt-5 w-full rounded-lg bg-[#1E4D36] px-4 py-2.5 text-sm font-semibold text-white"
          >
            {t.nav.planSafari}
          </button>
        </div>
      )}
    </header>
  );
}
