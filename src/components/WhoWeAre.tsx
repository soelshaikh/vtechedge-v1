import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { whoWeAre } from '../data/content';
import SectionHeader from './SectionHeader';

gsap.registerPlugin(ScrollTrigger);

const editorialStats = [
  {
    value: '10+',
    label: 'Years',
    story: 'Founded in 2015, VTechEdge has grown from a boutique consultancy into a trusted AI and compliance partner across 3 continents.',
  },
  {
    value: '500+',
    label: 'Clients',
    story: 'From solo entrepreneurs to pharmaceutical enterprises — every client receives a dedicated team, never a template.',
  },
  {
    value: '40%',
    label: 'Efficiency Gain',
    story: 'Our AIBots consistently deliver measurable results within 90 days of deployment — not theoretical projections.',
  },
  {
    value: '3',
    label: 'Continents',
    story: 'Canada, India, Europe. The same rigor. The same standards. The same outcome: a business that runs better.',
  },
];

export default function WhoWeAre() {
  const sectionRef = useRef<HTMLElement>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const storyRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      rowRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { x: i % 2 === 0 ? -40 : 40, opacity: 0 },
          {
            x: 0, opacity: 1, duration: 0.9, delay: i * 0.1, ease: 'power3.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 65%', toggleActions: 'play none none none' },
          }
        );
      });
      storyRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { y: 40, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.8, delay: 0.2 + i * 0.15, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 80%', toggleActions: 'play none none none' },
          }
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="who-we-are" className="relative py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Who We Are"
          accent="emerald"
          title={
            <>
              <span style={{ color: 'var(--text-primary)' }}>A Decade of </span>
              <span className="text-gradient">Care &amp; Innovation</span>
            </>
          }
          subtitle={whoWeAre.subtitle}
        />

        {/* Editorial stat rows */}
        <div className="mb-24">
          {editorialStats.map((stat, i) => (
            <div key={stat.label}>
              <div
                ref={el => { rowRefs.current[i] = el; }}
                className="grid grid-cols-1 md:grid-cols-[140px_1fr] lg:grid-cols-[180px_1fr] gap-6 md:gap-10 py-8 md:py-12 items-center"
              >
                {/* Huge number + label */}
                <div>
                  <div
                    className="text-5xl md:text-6xl font-black font-display leading-none tabular-nums text-gradient"
                  >
                    {stat.value}
                  </div>
                  <div
                    className="text-xs font-bold uppercase tracking-[0.2em] mt-2"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    {stat.label}
                  </div>
                </div>

                {/* Editorial statement */}
                <p
                  className="text-xl md:text-2xl lg:text-3xl font-light leading-relaxed"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {stat.story}
                </p>
              </div>

              {i < editorialStats.length - 1 && (
                <div className="w-full h-px" style={{ background: 'var(--border-subtle)' }} />
              )}
            </div>
          ))}
        </div>

        {/* Client stories — milestone layout */}
        <div>
          <h3
            className="text-2xl md:text-3xl font-bold font-display tracking-tight mb-16 text-center"
            style={{ color: 'var(--text-primary)' }}
          >
            Real Results, <span className="text-gradient">Real Impact</span>
          </h3>

          <div className="relative">
            {/* Horizontal connector line (desktop) */}
            <div
              className="hidden md:block absolute top-[10px] left-[5%] right-[5%] h-px"
              style={{ background: 'var(--border-card)' }}
            />

            <div className="grid md:grid-cols-3 gap-12">
              {whoWeAre.clientStories.map((story, i) => (
                <div
                  key={story.title}
                  ref={el => { storyRefs.current[i] = el; }}
                  className="relative"
                >
                  {/* Timeline dot */}
                  <div className="hidden md:flex justify-center mb-8">
                    <div
                      className="w-[18px] h-[18px] rounded-full z-10 relative flex-shrink-0"
                      style={{ background: '#4ade80', boxShadow: '0 0 16px rgba(74,222,128,0.5)' }}
                    />
                  </div>

                  {/* Metric */}
                  <div
                    className="text-5xl md:text-6xl font-black font-display text-gradient tabular-nums mb-2 leading-none"
                  >
                    {story.metric}
                  </div>
                  <div
                    className="text-xs font-bold uppercase tracking-[0.2em] mb-5"
                    style={{ color: 'var(--accent-primary)' }}
                  >
                    {story.metricLabel}
                  </div>
                  <h4
                    className="text-lg font-bold font-display mb-3 tracking-tight"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {story.title}
                  </h4>
                  <p
                    className="text-sm md:text-base leading-relaxed"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    {story.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
