import { useEffect, useRef, useState } from 'react';

interface AnimatedCounterProps {
  value: string;
  label: string;
}

export function AnimatedCounter({ value, label }: AnimatedCounterProps) {
  const ref = useRef<HTMLDivElement>(null);
  const numericMatch = value.match(/^(\d+)(.*)$/);
  const target = numericMatch ? Number(numericMatch[1]) : 0;
  const suffix = numericMatch ? numericMatch[2] : '';

  const [display, setDisplay] = useState<string>(value);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !numericMatch || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(value);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const duration = 900;
          const start = performance.now();
          const step = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            const current = Math.round(target * eased);
            setDisplay(`${current}${suffix}`);
            if (progress < 1) {
              requestAnimationFrame(step);
            } else {
              setDisplay(value);
            }
          };
          requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value, target, suffix, numericMatch]);

  return (
    <div ref={ref} className="text-center md:text-left">
      <div className="font-editorial text-3xl font-semibold tracking-tight text-[#122E21] tabular-nums md:text-4xl">
        {display}
      </div>
      <div className="mt-1 text-xs font-medium tracking-wide text-[#4B5952] md:text-sm">
        {label}
      </div>
    </div>
  );
}
