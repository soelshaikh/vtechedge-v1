import { useState, useEffect, useRef } from 'react';
import { Bot, Brain, Cpu, Network, Microscope, Cog, ChevronRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { aiAutomation } from '../data/content';
import SectionHeader from './SectionHeader';

gsap.registerPlugin(ScrollTrigger);

const icons = [Bot, Brain, Cpu, Microscope, Network, Cog];

export default function AiAutomation() {
  const sectionRef = useRef<HTMLElement>(null);
  const detailRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (listRef.current) {
        gsap.fromTo(
          listRef.current,
          { x: -40, opacity: 0 },
          {
            x: 0, opacity: 1, duration: 0.9, ease: 'power3.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', toggleActions: 'play none none none' },
          }
        );
      }
      if (detailRef.current) {
        gsap.fromTo(
          detailRef.current,
          { x: 40, opacity: 0 },
          {
            x: 0, opacity: 1, duration: 0.9, delay: 0.15, ease: 'power3.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', toggleActions: 'play none none none' },
          }
        );
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  const handleSelect = (i: number) => {
    if (i === active) return;
    const el = detailRef.current;
    if (el) {
      gsap.to(el, {
        opacity: 0, y: 8, duration: 0.18, onComplete: () => {
          setActive(i);
          gsap.fromTo(el, { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.3, ease: 'power2.out' });
        },
      });
    } else {
      setActive(i);
    }
  };

  const current = aiAutomation.services[active];
  const ActiveIcon = icons[active];

  return (
    <section ref={sectionRef} id="ai-automation" className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-teal-500/5 rounded-full blur-[150px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="AI Automation"
          accent="violet"
          title={
            <>
              <span style={{ color: 'var(--text-primary)' }}>Powering Care with </span>
              <span className="text-gradient">AIBots</span>
            </>
          }
          subtitle={aiAutomation.subtitle}
        />

        <div className="grid lg:grid-cols-[1fr_440px] gap-6 lg:gap-12 items-start">

          {/* Left — service selector list */}
          <div ref={listRef} className="space-y-1">
            {aiAutomation.services.map((service, i) => {
              const NodeIcon = icons[i];
              const isActive = i === active;
              return (
                <button
                  key={service.title}
                  onClick={() => handleSelect(i)}
                  className="w-full flex items-center gap-4 px-5 py-4 rounded-xl text-left transition-all duration-200 group cursor-pointer"
                  style={{
                    background: isActive ? 'var(--glass-bg)' : 'transparent',
                    border: `1px solid ${isActive ? 'var(--border-card-hover)' : 'transparent'}`,
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-200"
                    style={{
                      background: isActive ? 'rgba(34,197,94,0.15)' : 'var(--icon-bg)',
                      border: isActive ? '1px solid rgba(34,197,94,0.2)' : '1px solid transparent',
                    }}
                  >
                    <NodeIcon
                      className="w-5 h-5 transition-colors duration-200"
                      style={{ color: isActive ? '#4ade80' : 'var(--text-muted)' }}
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div
                      className="font-semibold font-display text-base truncate transition-colors duration-200"
                      style={{ color: isActive ? 'var(--text-primary)' : 'var(--text-secondary)' }}
                    >
                      {service.title}
                    </div>
                    <div
                      className="text-xs mt-0.5 truncate transition-all duration-300"
                      style={{ color: '#4ade80', opacity: isActive ? 1 : 0 }}
                    >
                      {service.tags[0]}
                    </div>
                  </div>
                  <ChevronRight
                    className="w-4 h-4 flex-shrink-0 transition-all duration-200"
                    style={{
                      color: 'var(--text-muted-2)',
                      transform: isActive ? 'translateX(2px)' : 'translateX(0)',
                    }}
                  />
                </button>
              );
            })}
          </div>

          {/* Right — detail panel */}
          <div ref={detailRef} className="lg:sticky lg:top-28">
            <div
              className="rounded-2xl p-8 md:p-10"
              style={{ background: 'var(--glass-bg)', border: '1px solid var(--border-card-hover)' }}
            >
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6"
                style={{ background: 'rgba(34,197,94,0.12)', border: '1px solid rgba(34,197,94,0.2)' }}
              >
                <ActiveIcon className="w-8 h-8" style={{ color: '#4ade80' }} />
              </div>

              <h3
                className="text-2xl md:text-3xl font-bold font-display tracking-tight mb-4"
                style={{ color: 'var(--text-primary)' }}
              >
                {current.title}
              </h3>

              <p
                className="text-base md:text-lg leading-relaxed mb-8"
                style={{ color: 'var(--text-muted)' }}
              >
                {current.description}
              </p>

              <div className="flex flex-wrap gap-2.5 mb-8">
                {current.tags.map(tag => (
                  <span
                    key={tag}
                    className="px-4 py-1.5 text-sm font-medium rounded-full"
                    style={{
                      background: 'rgba(34,197,94,0.1)',
                      border: '1px solid rgba(34,197,94,0.2)',
                      color: '#4ade80',
                    }}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="pt-6" style={{ borderTop: '1px solid var(--border-subtle)' }}>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 text-sm font-bold transition-opacity hover:opacity-70"
                  style={{ color: 'var(--accent-primary)' }}
                >
                  Request a demo <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
