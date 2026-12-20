import {
  ButtonHTMLAttributes,
  CSSProperties,
  MouseEvent,
  ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Language } from '../types/yala';

gsap.registerPlugin(ScrollTrigger);

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/* ==================== 1. SPLIT 3D HERO HEADING ==================== */
interface SplitHeroHeadingProps {
  text: string;
  language: Language;
  className?: string;
}

export function SplitHeroHeading({ text, language, className = '' }: SplitHeroHeadingProps) {
  const ref = useRef<HTMLHeadingElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const chars = el.querySelectorAll('[data-split-unit]');
      gsap.fromTo(
        chars,
        {
          opacity: 0,
          y: 34,
          rotateX: -62,
          filter: 'blur(6px)',
          transformPerspective: 800,
        },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          filter: 'blur(0px)',
          duration: 0.78,
          stagger: language === 'en' ? 0.032 : 0.09,
          ease: 'power3.out',
          clearProps: 'transform,filter',
        },
      );
    }, el);

    return () => ctx.revert();
  }, [text, language]);

  // Keep Sinhala/Tamil graphemes intact by animating words instead of splitting code points
  const words = text.split(' ');

  return (
    <h1
      ref={ref}
      className={className}
      style={{ perspective: '900px' }}
      aria-label={text}
    >
      {words.map((word, wIdx) => (
        <span key={`${word}-${wIdx}`} className="inline-block whitespace-nowrap">
          {language === 'en' ? (
            word.split('').map((ch, cIdx) => (
              <span
                key={`${ch}-${cIdx}`}
                data-split-unit
                aria-hidden="true"
                className="inline-block will-change-transform"
              >
                {ch}
              </span>
            ))
          ) : (
            <span
              data-split-unit
              aria-hidden="true"
              className="inline-block will-change-transform"
            >
              {word}
            </span>
          )}
          {wIdx < words.length - 1 ? <span aria-hidden="true">&nbsp;</span> : null}
        </span>
      ))}
    </h1>
  );
}

/* ==================== 2. BLUR-TO-CLEAR ANIMATED SUBTITLE ==================== */
interface AnimatedSubtitleProps {
  text: string;
  className?: string;
  delay?: number;
}

export function AnimatedSubtitle({
  text,
  className = '',
  delay = 0.45,
}: AnimatedSubtitleProps) {
  const ref = useRef<HTMLParagraphElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const units = el.querySelectorAll('[data-word]');
      gsap.fromTo(
        units,
        { opacity: 0, y: 14, filter: 'blur(6px)' },
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          duration: 0.65,
          delay,
          stagger: 0.055,
          ease: 'power2.out',
          clearProps: 'transform,filter',
        },
      );
    }, el);

    return () => ctx.revert();
  }, [text, delay]);

  return (
    <p ref={ref} className={className} aria-label={text}>
      {text.split(' ').map((word, idx, arr) => (
        <span key={`${word}-${idx}`} data-word aria-hidden="true" className="inline-block">
          {word}
          {idx < arr.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </p>
  );
}

/* ==================== 3. SCROLL REVEAL WRAPPER ==================== */
interface ScrollRevealProps {
  children: ReactNode;
  variant?: 'up' | 'left' | 'right' | 'blur' | 'clip' | 'stagger';
  delay?: number;
  className?: string;
}

export function ScrollReveal({
  children,
  variant = 'up',
  delay = 0,
  className = '',
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      if (variant === 'stagger') {
        const items = el.children;
        gsap.fromTo(
          items,
          { opacity: 0, y: 24 },
          {
            opacity: 1,
            y: 0,
            duration: 0.62,
            stagger: 0.075,
            delay,
            ease: 'power3.out',
            clearProps: 'transform,opacity',
            scrollTrigger: {
              trigger: el,
              start: 'top 90%',
              once: true,
            },
          },
        );
        return;
      }

      const fromVars: gsap.TweenVars =
        variant === 'left'
          ? { opacity: 0, x: -28 }
          : variant === 'right'
            ? { opacity: 0, x: 28 }
            : variant === 'blur'
              ? { opacity: 0, y: 18, filter: 'blur(6px)' }
              : variant === 'clip'
                ? { opacity: 0.2, clipPath: 'inset(6% 0% 6% 0% round 16px)', scale: 1.04 }
                : { opacity: 0, y: 24 };

      const toVars: gsap.TweenVars = {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        filter: 'blur(0px)',
        clipPath: 'inset(0% 0% 0% 0% round 16px)',
        duration: variant === 'clip' ? 0.85 : 0.68,
        delay,
        ease: 'power3.out',
        clearProps: 'transform,opacity,filter,clipPath',
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          once: true,
        },
      };

      gsap.fromTo(el, fromVars, toVars);
    }, el);

    return () => ctx.revert();
  }, [variant, delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/* ==================== 4. HEADING WITH ANIMATED UNDERLINE ==================== */
interface RevealHeadingProps {
  children: ReactNode;
  className?: string;
  align?: 'left' | 'center';
  as?: 'h1' | 'h2';
}

export function RevealHeading({
  children,
  className = '',
  align = 'left',
  as = 'h2',
}: RevealHeadingProps) {
  const ref = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      const text = el.querySelector('[data-heading-text]');
      const line = el.querySelector('[data-heading-line]');
      if (text) {
        gsap.fromTo(
          text,
          { opacity: 0, y: 18, filter: 'blur(4px)' },
          {
            opacity: 1,
            y: 0,
            filter: 'blur(0px)',
            duration: 0.65,
            ease: 'power3.out',
            clearProps: 'transform,filter',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          },
        );
      }
      if (line) {
        gsap.fromTo(
          line,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 0.72,
            delay: 0.16,
            ease: 'power3.out',
            transformOrigin: align === 'center' ? 'center center' : 'left center',
            scrollTrigger: { trigger: el, start: 'top 90%', once: true },
          },
        );
      }
    }, el);

    return () => ctx.revert();
  }, [align]);

  const Tag = as;

  return (
    <div ref={ref} className={align === 'center' ? 'text-center' : ''}>
      <Tag data-heading-text className={className}>
        {children}
      </Tag>
      <div
        data-heading-line
        aria-hidden="true"
        className={`mt-3 h-[2px] w-16 rounded-full bg-gradient-to-r from-[#1E4D36] via-[#4C96B8] to-[#1E4D36]/40 ${
          align === 'center' ? 'mx-auto' : ''
        }`}
      />
    </div>
  );
}

/* ==================== 5. 3D TILT GLASS CARD ==================== */
interface TiltGlassCardProps {
  children: ReactNode;
  className?: string;
}

export function TiltGlassCard({ children, className = '' }: TiltGlassCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);

  const handleMove = (e: MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rx = (0.5 - py) * 6; // subtle max ±3deg
    const ry = (px - 0.5) * 6;

    el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-4px)`;
    if (sheenRef.current) {
      sheenRef.current.style.opacity = '1';
      sheenRef.current.style.background = `radial-gradient(280px circle at ${(px * 100).toFixed(1)}% ${(py * 100).toFixed(1)}%, rgba(255,255,255,0.38), transparent 65%)`;
    }
  };

  const handleLeave = () => {
    const el = ref.current;
    if (el) {
      el.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)';
    }
    if (sheenRef.current) {
      sheenRef.current.style.opacity = '0';
    }
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={`tilt-card-shell relative overflow-hidden ${className}`}
    >
      <div
        ref={sheenRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 opacity-0 transition-opacity duration-200"
      />
      {children}
    </div>
  );
}

/* ==================== 6. AMBIENT PARTICLES, FOG & GLASS ORBS ==================== */
const PARTICLES = [
  { left: '12%', bottom: '18%', size: 4, dur: '12s', delay: '0s', drift: '22px' },
  { left: '24%', bottom: '10%', size: 3, dur: '14s', delay: '2.2s', drift: '-18px' },
  { left: '38%', bottom: '22%', size: 5, dur: '11s', delay: '1.1s', drift: '26px' },
  { left: '54%', bottom: '12%', size: 3, dur: '15s', delay: '3.6s', drift: '-22px' },
  { left: '68%', bottom: '19%', size: 4, dur: '13s', delay: '0.8s', drift: '16px' },
  { left: '81%', bottom: '14%', size: 3, dur: '16s', delay: '4.1s', drift: '-20px' },
  { left: '89%', bottom: '25%', size: 4, dur: '12.5s', delay: '2.7s', drift: '-14px' },
];

export function AmbientAtmosphere({ intensity = 'hero' }: { intensity?: 'hero' | 'banner' }) {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {/* Subtle drifting sunlit mist bands */}
      <div
        className="fog-layer absolute -left-1/4 top-1/3 h-64 w-[150%] rounded-full"
        style={{
          background:
            intensity === 'hero'
              ? 'radial-gradient(ellipse at center, rgba(227,239,245,0.22) 0%, rgba(255,255,255,0) 70%)'
              : 'radial-gradient(ellipse at center, rgba(227,239,245,0.14) 0%, rgba(255,255,255,0) 70%)',
        }}
      />
      <div
        className="fog-layer-slow absolute -right-1/4 bottom-8 h-52 w-[140%] rounded-full"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(246,242,234,0.18) 0%, rgba(255,255,255,0) 70%)',
        }}
      />

      {/* Floating glass atmospheric circles */}
      {intensity === 'hero' && (
        <>
          <div className="orb-drift absolute left-[8%] top-[24%] h-28 w-28 rounded-full border border-white/15 bg-white/5 backdrop-blur-[2px]" />
          <div
            className="orb-drift absolute right-[10%] top-[28%] h-20 w-20 rounded-full border border-white/15 bg-[#E3EFF5]/10 backdrop-blur-[2px]"
            style={{ animationDelay: '-5s' }}
          />
        </>
      )}

      {/* Subtle golden morning pollen/dust particles */}
      {PARTICLES.map((p, idx) => (
        <span
          key={idx}
          className="particle-dot absolute rounded-full bg-[#F6E9C8]/75 blur-[0.5px]"
          style={
            {
              left: p.left,
              bottom: p.bottom,
              width: `${p.size}px`,
              height: `${p.size}px`,
              '--dur': p.dur,
              '--delay': p.delay,
              '--drift-x': p.drift,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

/* ==================== 7. TACTILE RIPPLE BUTTON ==================== */
interface RippleButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
}

export function RippleButton({
  children,
  className = '',
  onClick,
  ...props
}: RippleButtonProps) {
  const [ripples, setRipples] = useState<{ id: number; x: number; y: number }[]>([]);

  const handleClick = (e: MouseEvent<HTMLButtonElement>) => {
    if (!prefersReducedMotion()) {
      const rect = e.currentTarget.getBoundingClientRect();
      const id = Date.now() + Math.random();
      setRipples((prev) => [
        ...prev,
        { id, x: e.clientX - rect.left, y: e.clientY - rect.top },
      ]);
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== id));
      }, 600);
    }
    onClick?.(e);
  };

  return (
    <button
      {...props}
      onClick={handleClick}
      className={`btn-ripple-effect transition-transform duration-200 hover:-translate-y-0.5 active:translate-y-0 ${className}`}
    >
      {children}
      {ripples.map((r) => (
        <span
          key={r.id}
          aria-hidden="true"
          className="btn-ripple-dot"
          style={{ left: r.x, top: r.y }}
        />
      ))}
    </button>
  );
}

/* ==================== 8. ROUTE TRANSITION SHIMMER BAR ==================== */
export function RouteTransitionBar({ routeKey }: { routeKey: string }) {
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    setActive(true);
    const t = setTimeout(() => setActive(false), 700);
    return () => clearTimeout(t);
  }, [routeKey]);

  if (!active) return null;

  return (
    <div className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] overflow-hidden" aria-hidden="true">
      <div
        key={routeKey}
        className="route-shimmer-bar h-full w-full bg-gradient-to-r from-transparent via-[#4C96B8] to-[#1E4D36]"
      />
    </div>
  );
}
