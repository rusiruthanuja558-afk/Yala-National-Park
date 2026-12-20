import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ChevronDown, Pause, Play } from 'lucide-react';
import { AnimatedCounter } from '../components/AnimatedCounter';
import {
  AmbientAtmosphere,
  AnimatedSubtitle,
  RevealHeading,
  RippleButton,
  ScrollReveal,
  SplitHeroHeading,
  TiltGlassCard,
} from '../components/MotionPrimitives';
import { SafePhoto } from '../components/SpecimenImage';
import { YALA_MEDIA } from '../data/media';
import { PARK_BLOCKS } from '../data/parkData';
import { TranslationPack } from '../data/translations';
import { Language, PageId } from '../types/yala';

gsap.registerPlugin(ScrollTrigger);

interface HomePageProps {
  t: TranslationPack;
  language: Language;
  onNavigate: (page: PageId, anchor?: string) => void;
  onOpenInquiry: (safariType?: string) => void;
}

const HERO_SCENES = [
  {
    src: YALA_MEDIA.heroLandscape,
    alt: 'Misty morning lagoon with egrets soaring past granite rock domes in Yala National Park',
    caption: 'Dawn mist rising across Block I lagoons and granite inselbergs',
  },
  {
    src: YALA_MEDIA.leopard,
    alt: 'Wild Sri Lankan leopard walking through sunlit dry-zone forest',
    caption: 'Sri Lankan leopard (Panthera pardus kotiya) on a sunlit sandy track',
  },
  {
    src: YALA_MEDIA.elephant,
    alt: 'Wild Sri Lankan elephant mother and calf wading across a tranquil wetland lagoon',
    caption: 'Elephant family crossing perennial dry-zone wetlands at sunrise',
  },
  {
    src: YALA_MEDIA.birdsLagoon,
    alt: 'Painted storks and Indian peafowl along Buttuwa Lagoon shoreline',
    caption: 'Painted storks and Indian peafowl gathered beside Buttuwa Lagoon',
  },
  {
    src: YALA_MEDIA.safariJeep,
    alt: 'Open-top green safari jeep traversing a sandy wilderness track in Yala',
    caption: 'Open-top 4x4 safari exploration beneath southeastern rocky ridges',
  },
];

export function HomePage({ t, language, onNavigate, onOpenInquiry }: HomePageProps) {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const heroBgRef = useRef<HTMLDivElement>(null);
  const heroSectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isPlaying) return;
    const timer = setInterval(() => {
      setSceneIndex((idx) => (idx + 1) % HERO_SCENES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPlaying]);

  useLayoutEffect(() => {
    const bg = heroBgRef.current;
    const section = heroSectionRef.current;
    if (!bg || !section || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }
    const ctx = gsap.context(() => {
      gsap.to(bg, {
        yPercent: 14,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }, section);
    return () => ctx.revert();
  }, []);

  return (
    <div className="animate-page-enter">
      {/* FULL-SCREEN CINEMATIC REEL HERO */}
      <section
        ref={heroSectionRef}
        className="relative flex min-h-[100svh] w-full items-center justify-center overflow-hidden bg-[#122E21] text-white"
      >
        {/* Parallax background reel container */}
        <div ref={heroBgRef} className="absolute inset-0 will-change-transform">
          {HERO_SCENES.map((scene, idx) => {
            const active = idx === sceneIndex;
            return (
              <div
                key={scene.src}
                className={`absolute inset-0 transition-opacity duration-1000 ${
                  active ? 'opacity-100' : 'pointer-events-none opacity-0'
                }`}
                aria-hidden={!active}
              >
                <SafePhoto
                  src={scene.src}
                  alt={scene.alt}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  className={`h-full w-full object-cover ${isPlaying && active ? 'hero-reel-motion' : ''}`}
                />
              </div>
            );
          })}
        </div>

        {/* Measured readability scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D2118]/88 via-[#0D2118]/48 to-[#0D2118]/40" />

        {/* Subtle drifting fog, glass orbs, and sunlit particles */}
        <AmbientAtmosphere intensity="hero" />

        <div className="relative z-10 mx-auto max-w-5xl px-6 pt-24 pb-24 text-center">
          <p className="text-[11px] font-medium tracking-[0.2em] text-white/90 uppercase sm:text-xs sm:tracking-[0.22em]">
            {t.secondaryTagline}
          </p>

          <SplitHeroHeading
            key={`hero-title-${language}`}
            text={t.brand}
            language={language}
            className="mt-5 font-editorial text-4xl font-semibold leading-[1.08] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl"
          />

          <AnimatedSubtitle
            key={`hero-sub-${language}`}
            text={t.tagline}
            className="text-gradient-wild mt-4 font-editorial text-xl italic md:text-2xl"
          />

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-relaxed text-white/90 md:text-base">
            {t.heroDescription}
          </p>

          <div className="mx-auto mt-9 flex max-w-xs flex-col items-stretch justify-center gap-3 sm:max-w-none sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
            <RippleButton
              type="button"
              onClick={() => onNavigate('about')}
              className="group inline-flex items-center justify-center gap-2 rounded-lg bg-[#1E4D36] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-black/25 hover:bg-[#2B6649] whitespace-nowrap"
            >
              <span>{t.cta.exploreYala}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </RippleButton>
            <RippleButton
              type="button"
              onClick={() => onNavigate('wildlife')}
              className="glass-hero-panel rounded-lg px-6 py-3 text-sm font-semibold text-white hover:bg-white/25 whitespace-nowrap"
            >
              {t.cta.discoverWildlife}
            </RippleButton>
            <RippleButton
              type="button"
              onClick={() => onOpenInquiry('Morning Safari')}
              className="rounded-lg border border-white/40 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm hover:bg-white/18 whitespace-nowrap"
            >
              {t.cta.planYourSafari}
            </RippleButton>
          </div>
        </div>

        {/* Bottom glass reel controls & scroll cue */}
        <div className="absolute inset-x-0 bottom-0 z-10 flex flex-wrap items-end justify-between gap-4 px-6 pb-7 md:px-10">
          <div className="glass-hero-panel hidden max-w-md flex-col gap-2 rounded-xl px-4 py-2.5 text-xs text-white/95 sm:flex">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                aria-label={isPlaying ? 'Pause background reel' : 'Play background reel'}
                className="rounded-full bg-white/20 p-1.5 text-white transition-transform hover:scale-105 hover:bg-white/35"
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              </button>
              <span>{HERO_SCENES[sceneIndex].caption}</span>
            </div>
            <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/20">
              {isPlaying && (
                <div
                  key={`${sceneIndex}-${isPlaying}`}
                  className="reel-progress-fill h-full w-full bg-gradient-to-r from-[#DCEEF7] to-white"
                />
              )}
            </div>
          </div>

          <a
            href="#yala-overview"
            className="mx-auto flex flex-col items-center gap-1 text-xs font-medium text-white/90 transition-opacity hover:opacity-100 sm:mx-0"
          >
            <span>{t.cta.scrollDown}</span>
            <ChevronDown className="h-4 w-4 animate-gentle-float" />
          </a>

          <div className="hidden items-center gap-2 sm:flex">
            {HERO_SCENES.map((scene, idx) => (
              <button
                key={scene.src}
                type="button"
                onClick={() => setSceneIndex(idx)}
                aria-label={`Show scene ${idx + 1}`}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  idx === sceneIndex ? 'w-7 bg-white shadow-[0_0_8px_rgba(255,255,255,0.65)]' : 'w-2 bg-white/45 hover:bg-white/75'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* FLOATING GLASS STATISTICS STRIP */}
      <section id="yala-overview" className="relative bg-gradient-to-b from-[#F2F7FA] to-white py-10">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <ScrollReveal variant="up">
            <div className="glass-surface grid grid-cols-2 gap-8 rounded-2xl p-8 md:grid-cols-5 md:p-10">
              <AnimatedCounter value={t.stats.area} label={t.stats.areaLabel} />
              <AnimatedCounter value={t.stats.blocks} label={t.stats.blocksLabel} />
              <AnimatedCounter value={t.stats.mammals} label={t.stats.mammalsLabel} />
              <AnimatedCounter value={t.stats.birds} label={t.stats.birdsLabel} />
              <AnimatedCounter value={t.stats.established} label={t.stats.establishedLabel} />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* EDITORIAL INTRODUCTION */}
      <section className="relative overflow-hidden bg-white py-20 md:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-12 md:items-center md:px-10">
          <ScrollReveal variant="left" className="md:col-span-6">
            <p className="text-xs font-medium tracking-wider text-[#1E4D36] uppercase">
              Southeastern Sri Lanka · Ruhunu National Park
            </p>
            <RevealHeading className="text-gradient-forest mt-3 font-editorial text-3xl font-semibold leading-tight md:text-4xl">
              {t.sections.aboutTitle}
            </RevealHeading>
            <p className="mt-5 text-base leading-relaxed text-[#4B5952]">
              {t.sections.aboutLead}
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#4B5952]">
              From ancient dry-zone irrigation tanks and sacred hilltop monasteries to tidal estuaries where salt meets freshwater, Yala represents one of South Asia’s most complete coastal wilderness reserves.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <RippleButton
                type="button"
                onClick={() => onNavigate('about')}
                className="group inline-flex items-center gap-2 rounded-lg bg-[#1E4D36] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#122E21]"
              >
                <span>Explore History &amp; Blocks</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </RippleButton>
              <RippleButton
                type="button"
                onClick={() => onNavigate('explore')}
                className="glass-surface rounded-lg px-5 py-2.5 text-sm font-semibold text-[#122E21] hover:bg-[#F2F7FA]"
              >
                {t.cta.openMap}
              </RippleButton>
            </div>
          </ScrollReveal>

          <ScrollReveal variant="clip" delay={0.1} className="md:col-span-6">
            <TiltGlassCard className="rounded-2xl border border-[#D6E1DC]">
              <div className="group aspect-[4/3] overflow-hidden">
                <SafePhoto
                  src={YALA_MEDIA.coastRock}
                  alt="Patanangala granite outcrop and wild coastline inside Yala National Park"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </TiltGlassCard>
            <p className="mt-2.5 font-editorial text-xs italic text-[#4B5952]">
              Fig. 1 — Patanangala granite headland overlooking the undeveloped southern shoreline of Block I.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* THE KING OF THE YALA WILDERNESS */}
      <section className="relative overflow-hidden bg-[#F6F2EA] py-20 md:py-24">
        <div
          aria-hidden="true"
          className="orb-drift pointer-events-none absolute -right-24 top-10 h-64 w-64 rounded-full bg-[#E3EFF5]/60 blur-3xl"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-stretch">
            <ScrollReveal variant="clip" className="lg:col-span-7">
              <TiltGlassCard className="h-full rounded-2xl border border-[#E8E0D2]">
                <div className="group h-full overflow-hidden">
                  <SafePhoto
                    src={YALA_MEDIA.leopard}
                    alt="Sri Lankan Leopard walking across sandy dry forest track"
                    className="h-full min-h-[340px] w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </TiltGlassCard>
            </ScrollReveal>

            <ScrollReveal variant="right" className="lg:col-span-5">
              <div className="glass-surface flex h-full flex-col justify-center rounded-2xl p-8 lg:p-10">
                <p className="text-xs font-medium tracking-wider text-[#1E4D36] uppercase">
                  Flagship Species Monograph
                </p>
                <RevealHeading className="mt-3 font-editorial text-3xl font-semibold text-[#122E21] md:text-4xl">
                  {t.sections.leopardKingTitle}
                </RevealHeading>
                <p className="mt-2 font-editorial text-lg italic text-[#1E4D36]">
                  {t.sections.leopardKingSubtitle}
                </p>
                <p className="mt-5 text-sm leading-relaxed text-[#4B5952] md:text-base">
                  As Sri Lanka’s apex terrestrial predator, the endemic Sri Lankan leopard faces no competition from lions or spotted hyenas. This ecological freedom shapes its calm daytime presence along Yala’s sunlit sandy tracks.
                </p>
                <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-[#D6E1DC] pt-5 text-xs">
                  <div>
                    <dt className="text-[#4B5952]">IUCN Status</dt>
                    <dd className="mt-0.5 font-semibold text-[#122E21]">Vulnerable</dd>
                  </div>
                  <div>
                    <dt className="text-[#4B5952]">Typical Male Weight</dt>
                    <dd className="mt-0.5 font-semibold text-[#122E21] tabular-nums">56 – 77 kg</dd>
                  </div>
                  <div>
                    <dt className="text-[#4B5952]">Primary Prey</dt>
                    <dd className="mt-0.5 font-semibold text-[#122E21]">Spotted deer, sambar, boar</dd>
                  </div>
                  <div>
                    <dt className="text-[#4B5952]">Key Habitat</dt>
                    <dd className="mt-0.5 font-semibold text-[#122E21]">Block I scrub &amp; granite domes</dd>
                  </div>
                </dl>
                <div className="mt-7">
                  <button
                    type="button"
                    onClick={() => onNavigate('wildlife', 'leopard-feature')}
                    className="group inline-flex items-center gap-2 text-sm font-semibold text-[#1E4D36] hover:underline"
                  >
                    <span>Read the full leopard monograph</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </button>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ELEPHANTS & BIRDS DUO */}
      <section className="bg-white py-20 md:py-24">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="mb-12 max-w-2xl">
            <p className="text-xs font-medium tracking-wider text-[#1E4D36] uppercase">
              Living Biodiversity
            </p>
            <RevealHeading className="mt-2 font-editorial text-3xl font-semibold text-[#122E21] md:text-4xl">
              Giants of the Lagoon &amp; Wings of the Flyway
            </RevealHeading>
          </div>

          <ScrollReveal variant="stagger" className="grid gap-8 md:grid-cols-2">
            <TiltGlassCard className="group rounded-2xl border border-[#D6E1DC] bg-[#F2F7FA]">
              <div className="aspect-[16/10] overflow-hidden">
                <SafePhoto
                  src={YALA_MEDIA.elephant}
                  alt="Sri Lankan elephant cow and calf wading across a wetland lagoon"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-7">
                <p className="text-xs text-[#4B5952]">Elephas maximus maximus · Endangered</p>
                <h3 className="mt-2 font-editorial text-2xl font-semibold text-[#122E21]">
                  {t.sections.elephantsTitle}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4B5952]">
                  Discover matriarchal herds, migration corridors connecting Yala with Lunugamvehera, feeding habits, and responsible viewing practices around waterholes.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('wildlife', 'elephants-section')}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E4D36] hover:underline"
                >
                  <span>Explore elephants</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </TiltGlassCard>

            <TiltGlassCard className="group rounded-2xl border border-[#D6E1DC] bg-[#F2F7FA]">
              <div className="aspect-[16/10] overflow-hidden">
                <SafePhoto
                  src={YALA_MEDIA.birdsLagoon}
                  alt="Painted storks and Indian peafowl at Buttuwa Lagoon"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="p-7">
                <p className="text-xs text-[#4B5952]">215+ Documented Species · Central Asian Flyway</p>
                <h3 className="mt-2 font-editorial text-2xl font-semibold text-[#122E21]">
                  {t.sections.birdsTitle}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#4B5952]">
                  From rare black-necked storks and painted stork rookeries to endemic Sri Lankan junglefowl and grey hornbills, Yala bridges wetlands, coast, and forest.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('wildlife', 'birds-section')}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E4D36] hover:underline"
                >
                  <span>Explore birdwatching guide</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>
            </TiltGlassCard>
          </ScrollReveal>
        </div>
      </section>

      {/* PARK BLOCKS PREVIEW */}
      <section className="relative overflow-hidden bg-[#E3EFF5] py-20 md:py-24">
        <div
          aria-hidden="true"
          className="orb-drift pointer-events-none absolute -left-16 bottom-8 h-56 w-56 rounded-full bg-white/45 blur-3xl"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-6 md:px-10">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#C7DBE5] pb-6">
            <div className="max-w-xl">
              <p className="text-xs font-medium tracking-wider text-[#1E4D36] uppercase">
                Park Geography
              </p>
              <RevealHeading className="mt-2 font-editorial text-3xl font-semibold text-[#122E21] md:text-4xl">
                {t.sections.blocksTitle}
              </RevealHeading>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('about', 'blocks-section')}
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#122E21] hover:text-[#1E4D36]"
            >
              <span>Compare all five blocks</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>

          <ScrollReveal variant="stagger" className="mt-8 space-y-3">
            {PARK_BLOCKS.map((block) => (
              <div
                key={block.id}
                className="glass-surface grid gap-4 rounded-xl px-6 py-5 transition-transform duration-200 hover:-translate-y-0.5 md:grid-cols-12 md:items-center"
              >
                <div className="md:col-span-3">
                  <span className="font-mono text-xs text-[#1E4D36] tabular-nums">
                    {block.areaKm2} km²
                  </span>
                  <h3 className="font-editorial text-xl font-semibold text-[#122E21]">
                    {block.code} · {block.name}
                  </h3>
                </div>
                <p className="text-sm text-[#4B5952] md:col-span-6">{block.landscape}</p>
                <div className="text-xs font-medium text-[#1E4D36] md:col-span-3 md:text-right">
                  {block.status}
                </div>
              </div>
            ))}
          </ScrollReveal>
        </div>
      </section>

      {/* SAFARI & CONSERVATION CTA */}
      <section className="relative overflow-hidden bg-[#122E21] py-20 text-white md:py-24">
        <div className="absolute inset-0 opacity-25">
          <SafePhoto src={YALA_MEDIA.safariJeep} alt="Safari jeep track in Yala" className="hero-reel-motion h-full w-full object-cover" />
        </div>
        <AmbientAtmosphere intensity="banner" />
        <ScrollReveal variant="blur" className="relative z-10 mx-auto max-w-4xl px-6 text-center md:px-10">
          <p className="text-xs font-medium tracking-[0.2em] text-[#E3EFF5] uppercase">
            Department of Wildlife Conservation · Stewardship
          </p>
          <h2 className="text-gradient-wild mt-4 font-editorial text-3xl font-semibold leading-tight md:text-5xl">
            {t.sections.conservationBanner}
          </h2>
          <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-white/85 md:text-base">
            {t.sections.conservationLead}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <RippleButton
              type="button"
              onClick={() => onNavigate('conservation')}
              className="rounded-lg bg-white px-6 py-3 text-sm font-semibold text-[#122E21] hover:bg-[#F2F7FA]"
            >
              Conservation &amp; Learning Centre
            </RippleButton>
            <RippleButton
              type="button"
              onClick={() => onNavigate('safari')}
              className="glass-hero-panel rounded-lg px-6 py-3 text-sm font-semibold text-white hover:bg-white/25"
            >
              Explore Safari Experiences
            </RippleButton>
          </div>
        </ScrollReveal>
      </section>
    </div>
  );
}
