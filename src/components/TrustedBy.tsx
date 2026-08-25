import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const row1 = [
  { name: 'BioSynth Labs',    icon: '⬡' },
  { name: 'PharmaCare',       icon: '✚' },
  { name: 'MedSupply Co.',    icon: '◈' },
  { name: 'NutraWell',        icon: '◎' },
  { name: 'HealthCore',       icon: '⬢' },
  { name: 'SkinScience',      icon: '✦' },
  { name: 'WellnessPlus',     icon: '⊕' },
];

const row2 = [
  { name: 'MedTech Inc.',     icon: '◇' },
  { name: 'CloudRx',          icon: '⬟' },
  { name: 'BioPharma Co.',    icon: '◉' },
  { name: 'LuxeCart',         icon: '◆' },
  { name: 'CarePath',         icon: '✧' },
  { name: 'VitaLab',          icon: '⬡' },
  { name: 'HelixMed',         icon: '◈' },
];

const row3 = [
  { name: 'NovaPharma',       icon: '◎' },
  { name: 'TechClinics',      icon: '⬢' },
  { name: 'RxDirect',         icon: '✦' },
  { name: 'SupaHealth',       icon: '⊕' },
  { name: 'BioEdge',          icon: '◇' },
  { name: 'MedFirst',         icon: '◉' },
  { name: 'PharmaNet',        icon: '⬟' },
];

function LogoCard({ name, icon }: { name: string; icon: string }) {
  return (
    <div
      className="flex-shrink-0 flex items-center justify-center gap-2.5 mr-4 rounded-2xl px-7 py-5 transition-all duration-300 group cursor-default"
      style={{
        width: '200px',
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.08)',
      }}
    >
      <span
        className="text-base leading-none select-none transition-colors duration-300 group-hover:text-green-400"
        style={{ color: 'rgba(255,255,255,0.3)' }}
      >
        {icon}
      </span>
      <span
        className="font-bold text-sm tracking-tight whitespace-nowrap transition-colors duration-300 group-hover:text-white"
        style={{ color: 'rgba(255,255,255,0.55)', fontFamily: 'var(--font-display, sans-serif)' }}
      >
        {name}
      </span>
    </div>
  );
}

const MASK = 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)';

function ScrollRow({ cards, animClass }: { cards: typeof row1; animClass: string }) {
  return (
    <div
      className="overflow-hidden mb-4"
      style={{ maskImage: MASK, WebkitMaskImage: MASK }}
    >
      <div className={`flex ${animClass}`} style={{ width: 'max-content' }}>
        {[...cards, ...cards].map((c, i) => (
          <LogoCard key={`${c.name}-${i}`} name={c.name} icon={c.icon} />
        ))}
      </div>
    </div>
  );
}

export default function TrustedBy() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current,
        { opacity: 0, y: 30 },
        {
          opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top bottom', once: true },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-20 overflow-hidden">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-12">
        <div
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-[0.65rem] font-bold uppercase tracking-[0.25em] mb-5"
          style={{
            background: 'rgba(74,222,128,0.08)',
            border: '1px solid rgba(74,222,128,0.2)',
            color: 'var(--accent-primary)',
          }}
        >
          Happy Customers
        </div>
        <h2
          className="text-3xl sm:text-4xl md:text-5xl font-extrabold font-display tracking-tight"
          style={{ color: 'var(--text-primary)' }}
        >
          Trusted by Global Teams
        </h2>
      </div>

      {/* 3 auto-scrolling rows */}
      <ScrollRow cards={row1} animClass="testimonial-row-left" />
      <ScrollRow cards={row2} animClass="testimonial-row-right" />
      <ScrollRow cards={row3} animClass="testimonial-row-left-slow" />
    </section>
  );
}
