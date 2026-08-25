import { useEffect, useRef } from 'react';
import { Globe, Shield, Cloud, Monitor } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { itDigital } from '../data/content';
import SectionHeader from './SectionHeader';

gsap.registerPlugin(ScrollTrigger);

const icons = [Globe, Shield, Cloud, Monitor];
const nums = ['01', '02', '03', '04'];

export default function ItDigital() {
  const sectionRef = useRef<HTMLElement>(null);
  const rowRefs = useRef<(HTMLDivElement | null)[]>([]);
  const descRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      rowRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { x: -40, opacity: 0 },
          {
            x: 0, opacity: 1, duration: 0.8, delay: i * 0.12, ease: 'power3.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', toggleActions: 'play none none none' },
          }
        );
      });
      descRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(
          el,
          { y: 30, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.8, delay: i * 0.15, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 80%', toggleActions: 'play none none none' },
          }
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="it-digital" className="relative py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="IT & Digital Services"
          accent="teal"
          title={
            <>
              <span style={{ color: 'var(--text-primary)' }}>End-to-End </span>
              <span className="text-gradient">Digital Transformation</span>
            </>
          }
          subtitle={itDigital.subtitle}
        />

        {/* Vertical timeline */}
        <div className="relative pl-10 md:pl-16 mb-20">
          {/* Vertical line */}
          <div
            className="absolute left-0 top-2 bottom-2 w-px"
            style={{ background: 'linear-gradient(to bottom, var(--accent-primary), transparent)', opacity: 0.35 }}
          />

          <div className="space-y-0">
            {itDigital.services.map((service, i) => {
              const Icon = icons[i];
              const isLast = i === itDigital.services.length - 1;

              return (
                <div
                  key={service.title}
                  ref={el => { rowRefs.current[i] = el; }}
                  className={`relative ${isLast ? 'pb-0' : 'pb-14'}`}
                >
                  {/* Timeline dot */}
                  <div
                    className="absolute -left-[42px] md:-left-[58px] top-1.5 w-4 h-4 rounded-full flex items-center justify-center"
                    style={{ background: 'var(--bg-base)', border: '2px solid var(--accent-primary)' }}
                  >
                    <div
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ background: 'var(--accent-primary)' }}
                    />
                  </div>

                  {/* Row header */}
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span
                      className="text-xs font-bold uppercase tracking-[0.25em]"
                      style={{ color: 'var(--accent-primary)', opacity: 0.6 }}
                    >
                      {nums[i]}
                    </span>
                    <div
                      className="w-8 h-8 rounded-lg flex items-center justify-center"
                      style={{ background: 'rgba(34,197,94,0.1)', border: '1px solid rgba(34,197,94,0.2)' }}
                    >
                      <Icon className="w-4 h-4" style={{ color: '#4ade80' }} />
                    </div>
                    <h3
                      className="text-xl md:text-2xl font-bold font-display tracking-tight"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {service.title}
                    </h3>
                  </div>

                  {/* Service tags */}
                  <div className="flex flex-wrap gap-2.5">
                    {service.items.map(item => (
                      <span key={item} className="capsule text-sm">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Editorial descriptions */}
        <div className="grid md:grid-cols-2 gap-10 md:gap-16">
          <div ref={el => { descRefs.current[0] = el; }}>
            <h3
              className="text-2xl md:text-3xl font-bold font-display mb-8 text-gradient tracking-tight"
            >
              Branding &amp; Marketing
            </h3>
            <div className="space-y-7">
              {itDigital.brandingDescription.split('\n\n').filter(Boolean).map((para, i) => {
                const [heading, ...rest] = para.split('\n');
                return (
                  <div key={i}>
                    <p
                      className="font-semibold text-base mb-2"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {heading}
                    </p>
                    {rest.map((line, j) => (
                      <p
                        key={j}
                        className="text-sm md:text-base leading-relaxed"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {line}
                      </p>
                    ))}
                  </div>
                );
              })}
            </div>
          </div>

          <div ref={el => { descRefs.current[1] = el; }}>
            <h3
              className="text-2xl md:text-3xl font-bold font-display mb-8 text-gradient tracking-tight"
            >
              IT Infrastructure
            </h3>
            <div className="space-y-7">
              {itDigital.itDescription.split('\n\n').filter(Boolean).map((para, i) => {
                const [heading, ...rest] = para.split('\n');
                return (
                  <div key={i}>
                    <p
                      className="font-semibold text-base mb-2"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {heading}
                    </p>
                    {rest.map((line, j) => (
                      <p
                        key={j}
                        className="text-sm md:text-base leading-relaxed"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        {line}
                      </p>
                    ))}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
