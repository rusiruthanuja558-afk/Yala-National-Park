import { ExternalLink } from 'lucide-react';
import { ScrollReveal } from './MotionPrimitives';
import { OFFICIAL_RESOURCES } from '../data/parkData';
import { TranslationPack } from '../data/translations';
import { PageId } from '../types/yala';

interface FooterProps {
  t: TranslationPack;
  onNavigate: (page: PageId, anchor?: string) => void;
}

export function Footer({ t, onNavigate }: FooterProps) {
  return (
    <footer className="footer-ambient-bg relative overflow-hidden border-t border-[#1D4030] text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-72 w-72 rounded-full bg-[#4C96B8]/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 h-72 w-72 rounded-full bg-[#2B6649]/20 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-16 md:px-10">
        <ScrollReveal variant="up">
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-5">
            <div className="lg:col-span-2">
              <div className="glass-footer-panel rounded-2xl p-6">
                <p className="font-editorial text-2xl font-semibold tracking-wider text-white">
                  YALA NATIONAL PARK
                </p>
                <p className="text-gradient-wild mt-2 font-editorial text-sm italic">
                  {t.tagline}
                </p>
                <p className="mt-4 max-w-sm text-xs leading-relaxed text-white/80">
                  {t.footer.description}
                </p>
              </div>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-wider text-[#E3EFF5] uppercase">
                {t.footer.quickLinks}
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs text-white/80">
                <li><button type="button" onClick={() => onNavigate('home')} className="transition-transform hover:translate-x-1 hover:text-white">{t.nav.home}</button></li>
                <li><button type="button" onClick={() => onNavigate('about')} className="transition-transform hover:translate-x-1 hover:text-white">{t.nav.about}</button></li>
                <li><button type="button" onClick={() => onNavigate('safari')} className="transition-transform hover:translate-x-1 hover:text-white">{t.nav.safari}</button></li>
                <li><button type="button" onClick={() => onNavigate('gallery')} className="transition-transform hover:translate-x-1 hover:text-white">{t.nav.gallery}</button></li>
                <li><button type="button" onClick={() => onNavigate('journal')} className="transition-transform hover:translate-x-1 hover:text-white">{t.nav.blog}</button></li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-wider text-[#E3EFF5] uppercase">
                {t.footer.wildlifeHeading}
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs text-white/80">
                <li><button type="button" onClick={() => onNavigate('wildlife')} className="transition-transform hover:translate-x-1 hover:text-white">{t.nav.wildlife}</button></li>
                <li><button type="button" onClick={() => onNavigate('wildlife', 'leopard-feature')} className="transition-transform hover:translate-x-1 hover:text-white">Sri Lankan Leopard</button></li>
                <li><button type="button" onClick={() => onNavigate('wildlife', 'elephants-section')} className="transition-transform hover:translate-x-1 hover:text-white">Elephants of Yala</button></li>
                <li><button type="button" onClick={() => onNavigate('wildlife', 'birds-section')} className="transition-transform hover:translate-x-1 hover:text-white">{t.nav.birds}</button></li>
                <li><button type="button" onClick={() => onNavigate('wildlife', 'flora-section')} className="transition-transform hover:translate-x-1 hover:text-white">{t.nav.flora}</button></li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-semibold tracking-wider text-[#E3EFF5] uppercase">
                {t.footer.officialHeading}
              </h3>
              <ul className="mt-4 space-y-2.5 text-xs text-white/80">
                {OFFICIAL_RESOURCES.map((res) => (
                  <li key={res.name}>
                    <a
                      href={res.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 transition-transform hover:translate-x-1 hover:text-white"
                    >
                      <span>{res.name.split(' (')[0]}</span>
                      <ExternalLink className="h-3 w-3 shrink-0 opacity-70" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </ScrollReveal>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-8 text-xs text-white/75">
          <p>{t.footer.copyright}</p>
          <p className="tracking-wider uppercase">DISCOVER THE WILD HEART OF SRI LANKA.</p>
        </div>
      </div>
    </footer>
  );
}
