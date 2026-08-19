import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeader from './SectionHeader';
import { Rocket, FlaskConical, Bot, Globe, Brain, Award } from 'lucide-react';
import { images } from '../data/images';

gsap.registerPlugin(ScrollTrigger);

const milestones = [
  { year: '2015', icon: Rocket, title: 'Founded in Canada', text: 'VTechEdge is born — a boutique business & IT consultancy with a vision for regulated industries.', image: images.consultingTeam },
  { year: '2017', icon: FlaskConical, title: 'Pharma & Healthcare Division', text: 'First wave of pharmacy, clinic, and cosmetics clients — compliance-first consulting takes shape.', image: images.labScientist },
  { year: '2019', icon: Bot, title: 'AIBots Launch', text: 'Proprietary AIBots automate inventory, scheduling, and production for pharmacies and manufacturers.', image: images.robotWhite },
  { year: '2021', icon: Globe, title: 'Global Expansion', text: 'Serving clients across 3 continents with marketplace and eCommerce launch programs.', image: images.amazonPackage },
  { year: '2023', icon: Brain, title: 'Generative AI Platform', text: 'Google Cloud Gen AI integrations — intelligent regulatory reporting and patient analytics.', image: images.labMonitor },
  { year: '2025', icon: Award, title: 'A Decade of Excellence', text: '500+ projects delivered, 98% client satisfaction, and a new era of health-tech innovation.', image: images.doctorConsult },
];

export default function Timeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      itemRefs.current.forEach((el, i) => {
        if (!el) return;
        const fromLeft = i % 2 === 0;
        gsap.fromTo(
          el,
          { x: fromLeft ? -60 : 60, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.8, delay: i * 0.1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 80%', toggleActions: 'play none none none' } }
        );
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <SectionHeader
          eyebrow="Our Journey"
          accent="teal"
          title={
            <>
              <span style={{ color: 'var(--text-primary)' }}>10 Years of </span>
              <span className="text-gradient">Growth</span>
            </>
          }
          subtitle="From a boutique consultancy to a global health-tech partner — the milestones that shaped us."
        />

        <div className="relative">
          <div className="timeline-line hidden md:block" />

          <div className="space-y-10 md:space-y-0">
            {milestones.map((m, i) => (
              <div key={m.year} ref={el => { itemRefs.current[i] = el; }} className="relative md:grid md:grid-cols-2 md:gap-16 items-center">
                {/* Dot */}
                <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="timeline-dot w-12 h-12 rounded-full glass flex items-center justify-center z-10">
                    <m.icon className="w-5 h-5 accent-teal" />
                  </div>
                </div>

                {/* Card */}
                <div className={`md:col-span-1 ${i % 2 === 0 ? 'md:pr-20' : 'md:pl-20 md:col-start-2'}`}>
                  <div className="glass-card rounded-2xl overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
                    <div className="relative h-36 overflow-hidden">
                      <img src={m.image} alt={m.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                      <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-base)]/90 to-transparent" />
                      <span className="absolute bottom-2 left-4 font-display font-extrabold text-3xl text-gradient">{m.year}</span>
                    </div>
                    <div className="p-6">
                      <h3 className="font-bold text-lg font-display tracking-tight mb-1.5 flex items-center gap-2" style={{ color: 'var(--text-primary)' }}>
                        <m.icon className="w-4 h-4 accent-teal hidden lg:block" />{m.title}
                      </h3>
                      <p className="text-sm md:text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>{m.text}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
