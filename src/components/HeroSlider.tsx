import { useState, useEffect, useLayoutEffect, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Bot, Pill, Microscope, Cloud, ShoppingCart, Rocket } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const AUTOPLAY_MS = 4200;
const GAP_PX = 20;

const slides = [
  {
    Icon: Bot,
    category: 'AI Automation',
    title: 'AIBots for Clinics & Pharmacies',
    description: 'Intelligent bots that automate scheduling, inventory, and patient workflows — cutting operational workload by up to 40%.',
    tags: ['RPA', 'Healthcare AI', 'Workflow'],
    num: '01',
  },
  {
    Icon: Pill,
    category: 'Pharma Compliance',
    title: 'Drug-to-Market Consulting',
    description: 'End-to-end support from formulation through Health Canada and FDA regulatory approval to a successful market launch.',
    tags: ['Health Canada', 'FDA', 'Regulatory'],
    num: '02',
  },
  {
    Icon: Microscope,
    category: 'R&D Acceleration',
    title: 'AI Drug Discovery Platform',
    description: 'Generative AI models that cut R&D timelines by 60%, identifying promising drug candidates months ahead of schedule.',
    tags: ['Generative AI', 'R&D', 'Clinical'],
    num: '03',
  },
  {
    Icon: Cloud,
    category: 'IT & Security',
    title: 'Cloud & Cybersecurity',
    description: 'HIPAA-compliant cloud infrastructure, cybersecurity audits, and modern digital workspace for healthcare enterprises.',
    tags: ['Cloud', 'HIPAA', 'Security'],
    num: '04',
  },
  {
    Icon: ShoppingCart,
    category: 'eCommerce',
    title: 'Amazon & Marketplace Mastery',
    description: 'Full-stack marketplace management on Amazon and Walmart with AI-powered recommendations that double conversion rates.',
    tags: ['Amazon', 'Walmart', 'AI'],
    num: '05',
  },
  {
    Icon: Rocket,
    category: 'Startup Launchpad',
    title: 'From Vision to Venture',
    description: 'Complete startup ecosystem — brand identity, compliance, market entry strategy, and investor-ready business positioning.',
    tags: ['Branding', 'Strategy', 'Launch'],
    num: '06',
  },
];

export default function HeroSlider() {
  const [current, setCurrent] = useState(0);
  const [progress, setProgress] = useState(0);
  const [cardWidthPx, setCardWidthPx] = useState(0);
  const [cardsPerView, setCardsPerView] = useState(3);
  const outerRef = useRef<HTMLDivElement>(null);
  const sectionRef = useRef<HTMLDivElement>(null);
  const startTimeRef = useRef(Date.now());
  const rafRef = useRef<number>(0);

  const maxIndex = Math.max(0, slides.length - cardsPerView);

  useLayoutEffect(() => {
    const compute = () => {
      if (!outerRef.current) return;
      const cpv = window.innerWidth >= 1024 ? 3 : window.innerWidth >= 640 ? 2 : 1;
      const totalWidth = outerRef.current.getBoundingClientRect().width;
      const cardW = (totalWidth - (cpv - 1) * GAP_PX) / cpv;
      setCardsPerView(cpv);
      setCardWidthPx(cardW);
    };
    compute();
    window.addEventListener('resize', compute);
    return () => window.removeEventListener('resize', compute);
  }, []);

  const paginate = useCallback(
    (dir: number) => {
      setCurrent(prev => {
        const next = prev + dir;
        if (next < 0) return maxIndex;
        if (next > maxIndex) return 0;
        return next;
      });
      startTimeRef.current = Date.now();
      setProgress(0);
    },
    [maxIndex]
  );

  /* Auto-advance + live progress bar */
  useEffect(() => {
    cancelAnimationFrame(rafRef.current);
    startTimeRef.current = Date.now();
    const tick = () => {
      const elapsed = Date.now() - startTimeRef.current;
      const pct = Math.min((elapsed / AUTOPLAY_MS) * 100, 100);
      setProgress(pct);
      if (elapsed >= AUTOPLAY_MS) {
        paginate(1);
      } else {
        rafRef.current = requestAnimationFrame(tick);
      }
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [current, paginate]);

  /* Scroll-triggered entrance */
  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top bottom', once: true },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const goTo = (i: number) => {
    setCurrent(i);
    startTimeRef.current = Date.now();
    setProgress(0);
  };

  const translateX = cardWidthPx > 0 ? -(current * (cardWidthPx + GAP_PX)) : 0;

  return (
    <div
      ref={sectionRef}
      className="py-14 px-4 sm:px-6 lg:px-8 relative"
      style={{
        background: 'radial-gradient(ellipse 80% 100% at 30% 50%, rgba(0,80,40,0.72) 0%, rgba(0,30,15,0.6) 45%, rgba(2,8,14,0.85) 100%)',
        borderTop: '1px solid rgba(74,222,128,0.15)',
      }}
    >
      <div className="max-w-7xl mx-auto">

        {/* ── Header row ── */}
        <div className="flex items-end justify-between mb-10">
          <div>
            <p
              className="text-[0.68rem] font-mono font-semibold uppercase tracking-[0.32em] mb-2"
              style={{ color: 'var(--accent-primary)' }}
            >
              Our Expertise
            </p>
            <h2
              className="text-2xl sm:text-3xl font-display font-bold leading-tight"
              style={{ color: 'var(--text-primary)' }}
            >
              What We Do <span className="text-gradient">Best</span>
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span
              className="font-mono text-xs tracking-widest hidden sm:block tabular-nums"
              style={{ color: 'var(--text-muted-2)' }}
            >
              {String(current + 1).padStart(2, '0')} / {String(maxIndex + 1).padStart(2, '0')}
            </span>
            <button
              onClick={() => paginate(-1)}
              className="w-10 h-10 rounded-full glass flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-90"
              style={{ border: '1px solid var(--border-card)' }}
              aria-label="Previous slide"
            >
              <ChevronLeft className="w-4 h-4" style={{ color: 'var(--text-primary)' }} />
            </button>
            <button
              onClick={() => paginate(1)}
              className="w-10 h-10 rounded-full glass flex items-center justify-center transition-all duration-200 hover:scale-110 active:scale-90"
              style={{ border: '1px solid var(--border-card)' }}
              aria-label="Next slide"
            >
              <ChevronRight className="w-4 h-4" style={{ color: 'var(--text-primary)' }} />
            </button>
          </div>
        </div>

        {/* ── Slider viewport ── */}
        <div ref={outerRef} className="overflow-hidden">
          <div
            className="flex"
            style={{
              gap: `${GAP_PX}px`,
              transform: `translateX(${translateX}px)`,
              transition: 'transform 500ms cubic-bezier(0.25, 0.46, 0.45, 0.94)',
            }}
          >
            {slides.map(slide => {
              const { Icon } = slide;
              return (
                <div
                  key={slide.num}
                  className="flex-shrink-0"
                  style={{ width: cardWidthPx > 0 ? `${cardWidthPx}px` : `${100 / cardsPerView}%` }}
                >
                  <div
                    className="relative overflow-hidden rounded-2xl p-6 h-full group cursor-default transition-all duration-300"
                    style={{
                      background: 'var(--glass-card-bg)',
                      border: '1px solid var(--border-card)',
                      boxShadow: 'var(--glow-card)',
                      minHeight: '260px',
                    }}
                  >
                    {/* Green gradient top accent */}
                    <div
                      className="absolute top-0 left-0 right-0 h-[2px] opacity-60 group-hover:opacity-100 transition-opacity duration-300"
                      style={{ background: 'linear-gradient(90deg, #22c55e, #4ade80, #86efac)' }}
                    />

                    {/* Slide number */}
                    <div
                      className="absolute top-5 right-5 font-mono text-[0.65rem] font-bold tracking-widest"
                      style={{ color: 'var(--text-muted-2)' }}
                    >
                      {slide.num}
                    </div>

                    {/* Icon */}
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                      style={{ background: 'var(--icon-bg)' }}
                    >
                      <Icon className="w-5 h-5 accent-teal" />
                    </div>

                    {/* Category label */}
                    <p
                      className="text-[0.62rem] font-mono font-semibold uppercase tracking-[0.26em] mb-1.5"
                      style={{ color: 'var(--accent-primary)' }}
                    >
                      {slide.category}
                    </p>

                    {/* Title */}
                    <h3
                      className="text-base font-bold font-display leading-snug mb-3 transition-colors duration-200 group-hover:text-teal-400"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {slide.title}
                    </h3>

                    {/* Description */}
                    <p
                      className="text-sm leading-relaxed mb-5"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {slide.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {slide.tags.map(tag => (
                        <span
                          key={tag}
                          className="px-2.5 py-0.5 rounded-full text-[0.6rem] font-semibold"
                          style={{
                            background: 'var(--tag-bg)',
                            border: '1px solid var(--tag-border)',
                            color: 'var(--tag-text)',
                          }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Hover glow overlay */}
                    <div
                      className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                      style={{
                        boxShadow: 'inset 0 0 0 1px rgba(74,222,128,0.2)',
                        background: 'radial-gradient(ellipse at 20% 0%, rgba(74,222,128,0.06), transparent 60%)',
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Progress bar + dots ── */}
        <div className="mt-8 flex flex-col items-center gap-3">
          {/* Thin progress bar */}
          <div
            className="w-44 h-px rounded-full overflow-hidden"
            style={{ background: 'var(--border-subtle)' }}
          >
            <div
              className="h-full rounded-full"
              style={{
                width: `${progress}%`,
                background: 'linear-gradient(90deg, #22c55e, #4ade80)',
                transition: 'width 0.08s linear',
              }}
            />
          </div>

          {/* Dot navigation */}
          <div className="flex items-center gap-2">
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className="h-1.5 rounded-full transition-all duration-300"
                style={{
                  width: i === current ? 26 : 8,
                  background: i === current ? 'var(--section-dot-active)' : 'var(--section-dot)',
                }}
                aria-label={`Go to slide group ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
