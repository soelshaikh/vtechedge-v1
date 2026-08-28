import { useEffect, useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  {
    num: '01',
    title: 'Healthcare Tech',
    sub: 'AI clinic management · EHR integrations · patient analytics',
    href: '/healthcare',
    accent: '#4ade80',
  },
  {
    num: '02',
    title: 'Pharmaceuticals',
    sub: 'Drug compliance · labeling · cold-chain traceability',
    href: '/pharma',
    accent: '#4ade80',
  },
  {
    num: '03',
    title: 'AI & Automation',
    sub: 'AIBots · RPA workflows · intelligent inventory · scheduling',
    href: '/ai-automation',
    accent: '#4ade80',
  },
  {
    num: '04',
    title: 'IT & Digital',
    sub: 'Cloud infrastructure · cybersecurity · managed services',
    href: '/it-digital',
    accent: '#4ade80',
  },
  {
    num: '05',
    title: 'Startups & eCommerce',
    sub: 'Launch-ready platforms · Shopify · growth engineering',
    href: '/startups-ecommerce',
    accent: '#4ade80',
  },
  {
    num: '06',
    title: 'Business Solutions',
    sub: 'Accounting · legal compliance · operations consulting',
    href: '/business',
    accent: '#4ade80',
  },
] as const;

export default function ServicesPreview() {
  const sectionRef = useRef<HTMLElement>(null);
  const rowRefs    = useRef<(HTMLAnchorElement | null)[]>([]);
  const lineRefs   = useRef<(HTMLSpanElement | null)[]>([]);
  const eyebrowRef = useRef<HTMLDivElement>(null);
  const headRef    = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* ── Header reveal ── */
      gsap.fromTo(
        [eyebrowRef.current, headRef.current],
        { y: 28, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.7, stagger: 0.14, ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      );

      /* ── Row clip-reveal ── */
      rowRefs.current.forEach((row, i) => {
        if (!row) return;
        gsap.fromTo(
          row,
          { x: -60, opacity: 0 },
          {
            x: 0, opacity: 1, duration: 0.65, ease: 'power3.out',
            scrollTrigger: {
              trigger: row,
              start: 'top 82%',
              toggleActions: 'play none none none',
            },
            delay: i * 0.05,
          }
        );

        /* Expanding line on reveal */
        const line = lineRefs.current[i];
        if (line) {
          gsap.fromTo(
            line,
            { scaleX: 0, transformOrigin: 'left' },
            {
              scaleX: 1, duration: 0.75, ease: 'power2.out',
              scrollTrigger: {
                trigger: row,
                start: 'top 82%',
                toggleActions: 'play none none none',
              },
              delay: i * 0.05 + 0.15,
            }
          );
        }
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">

      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <div
          className="absolute top-1/2 left-1/4 -translate-y-1/2 rounded-full"
          style={{
            width: '600px', height: '600px',
            background: 'radial-gradient(circle, rgba(74,222,128,0.045) 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="max-w-6xl mx-auto relative z-10">

        {/* ── Header ── */}
        <div className="mb-16 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
          <div>
            <div
              ref={eyebrowRef}
              className="font-mono text-[0.68rem] tracking-[0.32em] uppercase mb-3"
              style={{ color: 'var(--accent-primary)' }}
            >
              What We Build For You
            </div>
            <h2
              ref={headRef}
              className="font-display font-extrabold tracking-tight leading-none"
              style={{
                fontSize: 'clamp(2rem, 5vw, 3.6rem)',
                color: 'var(--text-primary)',
              }}
            >
              Six Pillars of{' '}
              <span className="text-gradient">Excellence</span>
            </h2>
          </div>

          <p
            className="text-sm leading-relaxed max-w-[280px] sm:text-right"
            style={{ color: 'var(--text-muted)' }}
          >
            Every vertical — one integrated partner that speaks your industry's language.
          </p>
        </div>

        {/* ── Service rows ── */}
        <div style={{ borderTop: '1px solid rgba(74,222,128,0.12)' }}>
          {SERVICES.map((svc, i) => (
            <a
              key={svc.num}
              href={svc.href}
              ref={el => { rowRefs.current[i] = el; }}
              className="group flex items-center gap-5 py-6 sm:py-7 relative cursor-pointer select-none"
              style={{
                borderBottom: '1px solid rgba(74,222,128,0.08)',
                textDecoration: 'none',
              }}
            >
              {/* Hover highlight bar */}
              <span
                className="absolute inset-0 pointer-events-none transition-opacity duration-300 opacity-0 group-hover:opacity-100"
                style={{
                  background: 'linear-gradient(90deg, rgba(74,222,128,0.07) 0%, transparent 70%)',
                }}
              />

              {/* Number */}
              <span
                className="font-mono font-bold tabular-nums shrink-0 transition-colors duration-300 group-hover:text-green-400"
                style={{
                  fontSize: 'clamp(0.78rem, 1.1vw, 0.9rem)',
                  color: 'var(--text-muted)',
                  minWidth: '2rem',
                }}
              >
                {svc.num}
              </span>

              {/* Expanding horizontal rule */}
              <span
                ref={el => { lineRefs.current[i] = el; }}
                className="shrink-0 hidden sm:block transition-all duration-300 group-hover:opacity-60"
                style={{
                  display: 'block',
                  width: 'clamp(3rem, 6vw, 7rem)',
                  height: '1px',
                  background: 'var(--accent-primary)',
                  opacity: 0.35,
                }}
              />

              {/* Title + sub */}
              <div className="flex-1 min-w-0">
                <div
                  className="font-display font-extrabold tracking-tight leading-none transition-colors duration-300 group-hover:text-green-400"
                  style={{
                    fontSize: 'clamp(1.4rem, 3.2vw, 2.4rem)',
                    color: 'var(--text-primary)',
                  }}
                >
                  {svc.title}
                </div>
                <div
                  className="mt-1.5 font-mono transition-colors duration-300"
                  style={{
                    fontSize: 'clamp(0.6rem, 1vw, 0.72rem)',
                    color: 'var(--text-muted)',
                    letterSpacing: '0.04em',
                  }}
                >
                  {svc.sub}
                </div>
              </div>

              {/* Arrow */}
              <span
                className="shrink-0 w-10 h-10 rounded-full border flex items-center justify-center ml-auto transition-all duration-300 group-hover:border-green-400 group-hover:bg-green-400/10 group-hover:scale-110"
                style={{ borderColor: 'rgba(74,222,128,0.22)' }}
              >
                <ArrowUpRight
                  className="w-4 h-4 transition-colors duration-300 group-hover:text-green-400"
                  style={{ color: 'var(--text-muted)' }}
                />
              </span>
            </a>
          ))}
        </div>

      </div>
    </section>
  );
}
