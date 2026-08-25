import { useState, useEffect, useRef } from 'react';
import { Pill, Building2, Sparkles, Heart, ShieldCheck, Plus, Minus } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { healthcare } from '../data/content';
import SectionHeader from './SectionHeader';
import DnaHelix from './DnaHelix';
import VitalsMonitor from './VitalsMonitor';

gsap.registerPlugin(ScrollTrigger);

const catIcons = [Pill, Building2, Sparkles, Heart];

export default function Healthcare() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState<number | null>(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', toggleActions: 'play none none none' },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const toggle = (i: number) => setOpen(prev => (prev === i ? null : i));

  return (
    <section ref={sectionRef} id="healthcare" className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-teal-500 rounded-full blur-[200px]" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-500 rounded-full blur-[200px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div ref={headerRef}>
          <SectionHeader
            eyebrow="Healthcare & Pharma Tech"
            accent="emerald"
            title={
              <>
                <span style={{ color: 'var(--text-primary)' }}>Clinical-Grade </span>
                <span className="text-gradient">Tech Support</span>
              </>
            }
            subtitle="From molecular research to the patient's bedside — we support pharma, medical centers, cosmetics, and wellness brands with compliance-first technology."
          />
        </div>

        {/* Accordion */}
        <div className="mb-16">
          {healthcare.categories.map((cat, i) => {
            const Icon = catIcons[i];
            const isOpen = open === i;

            return (
              <div key={cat.title} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
                <button
                  onClick={() => toggle(i)}
                  className="w-full flex items-center gap-5 md:gap-8 py-8 text-left group cursor-pointer"
                >
                  {/* Number */}
                  <span
                    className="text-3xl md:text-5xl font-black font-display tabular-nums select-none flex-shrink-0 transition-all duration-300"
                    style={{
                      color: 'var(--accent-primary)',
                      opacity: isOpen ? 1 : 0.2,
                      minWidth: '2.5rem',
                    }}
                  >
                    {String(i + 1).padStart(2, '0')}
                  </span>

                  {/* Icon */}
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all duration-300"
                    style={{
                      background: isOpen ? 'rgba(34,197,94,0.15)' : 'var(--icon-bg)',
                      border: isOpen ? '1px solid rgba(34,197,94,0.25)' : '1px solid transparent',
                    }}
                  >
                    <Icon
                      className="w-5 h-5 transition-colors duration-300"
                      style={{ color: isOpen ? '#4ade80' : 'var(--text-muted)' }}
                    />
                  </div>

                  {/* Title */}
                  <h3
                    className="flex-1 text-xl md:text-2xl lg:text-3xl font-bold font-display tracking-tight transition-colors duration-300"
                    style={{ color: isOpen ? 'var(--text-primary)' : 'var(--text-secondary)' }}
                  >
                    {cat.title}
                  </h3>

                  {/* Toggle indicator */}
                  <div className="flex-shrink-0 transition-colors duration-200" style={{ color: 'var(--text-muted)' }}>
                    {isOpen ? <Minus className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
                  </div>
                </button>

                {/* Expandable content */}
                <div
                  className="overflow-hidden transition-all duration-500"
                  style={{ maxHeight: isOpen ? '500px' : '0', opacity: isOpen ? 1 : 0 }}
                >
                  <div className="pb-10 grid md:grid-cols-[1fr_auto] gap-8 items-start">
                    <p className="text-base md:text-lg leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                      {cat.description}
                    </p>
                    <div className="flex flex-wrap gap-2.5 md:max-w-xs">
                      {cat.items.map(item => (
                        <span key={item} className="capsule text-sm">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Science visuals */}
        <div className="grid lg:grid-cols-3 gap-6 mb-12">
          <div
            className="lg:col-span-2 rounded-2xl p-6"
            style={{ background: 'var(--glass-bg)', border: '1px solid var(--border-card)' }}
          >
            <h3 className="font-bold text-lg font-display mb-4" style={{ color: 'var(--text-primary)' }}>
              Live Health Monitoring — <span className="text-gradient">Powered by AIBots</span>
            </h3>
            <VitalsMonitor />
            <p className="text-sm mt-4 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              Our AIBots monitor clinic operations like a patient's vitals — patient flow, inventory, scheduling, and compliance signals — with real-time alerts and auto-reports to your dashboard.
            </p>
          </div>

          <div
            className="rounded-2xl p-6 flex flex-col items-center justify-center text-center"
            style={{ background: 'var(--glass-bg)', border: '1px solid var(--border-card)' }}
          >
            <DnaHelix className="w-32 h-56 md:w-36 md:h-64" />
            <h3 className="font-bold text-lg font-display mt-4" style={{ color: 'var(--text-primary)' }}>
              Precision Medicine
            </h3>
            <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>
              Genomics-ready AI for research &amp; personalized treatment planning
            </p>
          </div>
        </div>

        {/* Regulatory banner */}
        <div className="glass rounded-3xl p-8 flex items-start gap-4 electric-border">
          <div className="w-12 h-12 rounded-xl bg-teal-500/10 flex items-center justify-center flex-shrink-0 pulse-ring">
            <ShieldCheck className="w-6 h-6 accent-teal" />
          </div>
          <div>
            <h3 className="font-bold text-lg mb-2" style={{ color: 'var(--text-primary)' }}>
              Regulatory Expertise — Health Canada • FDA • EMA
            </h3>
            <p className="text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              {healthcare.regulatoryNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
