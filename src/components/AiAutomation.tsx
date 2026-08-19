import { useEffect, useRef } from 'react';
import { Bot, Brain, Cpu, Network, Microscope, Cog } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { aiAutomation } from '../data/content';
import { images } from '../data/images';
import SectionHeader from './SectionHeader';

gsap.registerPlugin(ScrollTrigger);
const icons = [Bot, Brain, Cpu, Microscope, Network, Cog];
const cardImages = [images.robotHand, images.robotNetwork, images.robotClose, images.robotDark, images.robotMechanical, images.robotWhite];

export default function AiAutomation() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardRefs.current.forEach((card, i) => {
        if (!card) return;
        gsap.fromTo(card, { y: 60, opacity: 0, scale: 0.85 }, { y: 0, opacity: 1, scale: 1, duration: 0.7, delay: i * 0.1, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', toggleActions: 'play none none none' } });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="ai-automation" className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="absolute inset-0"><div className="absolute top-0 right-0 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-[150px]" /></div>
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
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {aiAutomation.services.map((service, i) => {
            const Icon = icons[i];
            return (
              <div key={service.title} ref={(el) => { cardRefs.current[i] = el; }} className="glass-card rounded-2xl overflow-hidden group" style={{ borderColor: 'var(--border-card)' }}>
                <div className="relative h-44 overflow-hidden">
                  <img src={cardImages[i]} alt={service.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-base)]/90 via-[var(--bg-base)]/20 to-transparent" />
                  <div className="absolute bottom-3 left-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500/30 to-teal-500/30 backdrop-blur-sm flex items-center justify-center">
                      <Icon className="w-6 h-6 accent-violet" />
                    </div>
                  </div>
                </div>
                <div className="p-7">
                  <h3 className="text-xl md:text-2xl font-bold font-display mb-3 tracking-tight" style={{ color: 'var(--text-primary)' }}>{service.title}</h3>
                  <p className="leading-relaxed mb-5 text-base" style={{ color: 'var(--text-muted)' }}>{service.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {service.tags.map(tag => (
                      <span key={tag} className="px-3 py-1 text-xs md:text-sm font-medium rounded-full border" style={{ background: 'var(--tag-bg)', borderColor: 'var(--tag-border)', color: 'var(--tag-text)' }}>{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
