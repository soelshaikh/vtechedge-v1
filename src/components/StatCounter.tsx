import { useEffect, useRef, useState } from 'react';

interface Props {
  value: string; // e.g. "10+", "500+", "40%", "3"
  duration?: number;
  className?: string;
}

interface Parsed {
  target: number;
  prefix: string;
  suffix: string;
  animated: boolean;
}

function parse(raw: string): Parsed {
  /* "10+", "500+", "40%", "3" */
  const simple = raw.match(/^(\d+)([+%]?)$/);
  if (simple) return { target: parseInt(simple[1], 10), prefix: '', suffix: simple[2], animated: true };

  /* "$50K", "₹1Cr", etc. — show as-is, no animation */
  return { target: 0, prefix: '', suffix: raw, animated: false };
}

export default function StatCounter({ value, duration = 1600, className = '' }: Props) {
  const parsed = parse(value);
  const [display, setDisplay] = useState(parsed.animated ? '0' : parsed.suffix);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    if (!parsed.animated) return;

    const el = ref.current;
    if (!el) return;

    /* Respect prefers-reduced-motion — show final value immediately */
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(String(parsed.target));
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const begin = performance.now();
          const tick = (now: number) => {
            const t = Math.min((now - begin) / duration, 1);
            const eased = 1 - Math.pow(1 - t, 3); // cubic ease-out
            setDisplay(String(Math.round(eased * parsed.target)));
            if (t < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [parsed.animated, parsed.target, duration]);

  if (!parsed.animated) {
    return (
      <span className={className} aria-label={value}>
        {parsed.suffix}
      </span>
    );
  }

  return (
    <span ref={ref} className={className} aria-label={value}>
      {parsed.prefix}
      {display}
      {parsed.suffix}
    </span>
  );
}
