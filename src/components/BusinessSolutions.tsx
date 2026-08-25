import { useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { businessSolutions } from '../data/content';
import SectionHeader from './SectionHeader';

gsap.registerPlugin(ScrollTrigger);

const cols = Object.entries(businessSolutions.columns);
const nums = ['01', '02', '03', '04'];
const summaries = [
  'We decode complexity into actionable roadmaps — strategy, compliance, and registration handled with precision for regulated industries.',
  'Every modern business runs on technology. We make yours faster, safer, and smarter with AI-first infrastructure and cloud solutions.',
  'Pharma, wellness, cosmetics, manufacturing — each industry has its own rules. We know them intimately and navigate them for you.',
  'A brand is a promise. We help you craft one that resonates with your audience, converts visitors, and endures over time.',
];

export default function BusinessSolutions() {
  const sectionRef = useRef<HTMLElement>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      rowRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { x: -50, opacity: 0 },
          {
            x: 0, opacity: 1, duration: 0.9, delay: i * 0.12, ease: 'power3.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 65%', toggleActions: 'play none none none' },
          }
        );
      });
      if (ctaRef.current) {
        gsap.fromTo(ctaRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
            scrollTrigger: { trigger: ctaRef.current, start: 'top 85%', toggleActions: 'play none none none' } }
        );
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="business-solutions" className="relative py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Business Solutions"
          accent="amber"
          title={
            <>
              <span style={{ color: 'var(--text-primary)' }}>Strategic Consulting </span>
              <span className="text-gradient">&amp; Technology</span>
            </>
          }
          subtitle={businessSolutions.subtitle}
        />

        {/* Numbered editorial list */}
        <div>
          {cols.map(([title, items], i) => (
            <div key={title}>
              <div
                ref={el => { rowRefs.current[i] = el; }}
                className="grid grid-cols-[56px_1fr] lg:grid-cols-[96px_300px_1fr] gap-x-6 lg:gap-x-10 gap-y-4 py-10 md:py-14 items-start"
              >
                {/* Number */}
                <div
                  className="text-4xl md:text-5xl lg:text-6xl font-black font-display leading-none tabular-nums select-none pt-1"
                  style={{ color: 'var(--accent-primary)', opacity: 0.22 }}
                >
                  {nums[i]}
                </div>

                {/* Title + editorial summary */}
                <div className="lg:border-r lg:pr-10" style={{ borderColor: 'var(--border-subtle)' }}>
                  <h3
                    className="text-xl md:text-2xl font-bold font-display tracking-tight mb-3"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {title}
                  </h3>
                  <p className="text-sm md:text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                    {summaries[i]}
                  </p>
                </div>

                {/* Service tags */}
                <div className="col-start-2 lg:col-start-3 flex flex-wrap gap-2 pt-1">
                  {items.map(item => (
                    <span key={item} className="capsule text-xs md:text-sm">
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              {i < cols.length - 1 && (
                <div className="w-full h-px" style={{ background: 'var(--border-subtle)' }} />
              )}
            </div>
          ))}
        </div>

        {/* CTA strip */}
        <div
          ref={ctaRef}
          className="mt-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 px-8 py-10 rounded-2xl"
          style={{ background: 'var(--glass-bg)', border: '1px solid var(--border-card)' }}
        >
          <div>
            <h3
              className="text-xl md:text-2xl font-bold font-display tracking-tight mb-1"
              style={{ color: 'var(--text-primary)' }}
            >
              Ready to build your strategy?
            </h3>
            <p className="text-base" style={{ color: 'var(--text-muted)' }}>
              Book a free consultation and get a custom roadmap in 48 hours.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-base text-black bg-teal-500 hover:bg-teal-400 transition-all duration-200 hover:scale-105 flex-shrink-0"
          >
            Book a Consultation <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
