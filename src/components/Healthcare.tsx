import { useEffect, useRef } from 'react';
import { Pill, Building2, Sparkles, Heart, ShieldCheck, Stethoscope } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { healthcare } from '../data/content';
import { images } from '../data/images';
import SectionHeader from './SectionHeader';
import DnaHelix from './DnaHelix';
import Molecule from './Molecule';
import VitalsMonitor from './VitalsMonitor';

gsap.registerPlugin(ScrollTrigger);
const catIcons = [Pill, Building2, Sparkles, Heart];
const catImages = [images.petriPills, images.doctorPatient, images.labScientist, images.labMonitor];

const pharmaSupport = ['Product Formulation', 'Testing & Certifications', 'Production & Labeling', 'Regulatory Registrations', 'Sales Channel Setup', 'Pharmacovigilance'];

export default function Healthcare() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(el, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, delay: i * 0.12, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', toggleActions: 'play none none none' } });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="healthcare" className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-teal-500 rounded-full blur-[200px]" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-sky-500 rounded-full blur-[200px]" />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto">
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

        {/* Category cards with images */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {healthcare.categories.map((cat, i) => {
            const Icon = catIcons[i];
            return (
              <div key={cat.title} ref={(el) => { cardRefs.current[i] = el; }} className="glass-card rounded-2xl overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
                <div className="relative h-36 overflow-hidden">
                  <img src={catImages[i]} alt={cat.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-base)]/90 to-transparent" />
                  <div className="absolute bottom-3 left-4">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-500/30 to-sky-500/30 backdrop-blur-sm flex items-center justify-center">
                      <Icon className="w-5 h-5 accent-teal" />
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-lg mb-2 font-display tracking-tight" style={{ color: 'var(--text-primary)' }}>{cat.title}</h3>
                  <p className="text-sm md:text-base leading-relaxed mb-3" style={{ color: 'var(--text-muted)' }}>{cat.description}</p>
                  <ul className="space-y-1.5">
                    {cat.items.map(item => (
                      <li key={item} className="flex items-start gap-2 text-sm md:text-base" style={{ color: 'var(--text-muted)' }}>
                        <span className="mt-2 w-1 h-1 rounded-full bg-teal-400 flex-shrink-0" />{item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Health-tech bento with images */}
        <div className="grid lg:grid-cols-3 gap-6 mb-12">
          {/* Vitals monitor */}
          <div className="lg:col-span-2 glass-card rounded-2xl p-6">
            <div className="flex items-center gap-2.5 mb-4">
              <Stethoscope className="w-5 h-5 accent-teal" />
              <h3 className="font-bold text-lg font-display" style={{ color: 'var(--text-primary)' }}>
                Live Health Monitoring — <span className="text-gradient">Powered by AIBots</span>
              </h3>
            </div>
            <VitalsMonitor />
            <p className="text-sm mt-4 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
              Our AIBots monitor clinic operations like a patient's vitals — patient flow, inventory, scheduling,
              and compliance signals — with real-time alerts and auto-reports to your dashboard.
            </p>
          </div>

          {/* DNA helix */}
          <div className="glass-card rounded-2xl p-6 flex flex-col items-center justify-center text-center relative overflow-hidden medical-grid">
            <DnaHelix className="w-32 h-56 md:w-36 md:h-64" />
            <h3 className="font-bold text-lg font-display mt-4" style={{ color: 'var(--text-primary)' }}>Precision Medicine</h3>
            <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>Genomics-ready AI for research &amp; personalized treatment planning</p>
          </div>

          {/* Molecule */}
          <div className="glass-card rounded-2xl p-6 flex flex-col items-center justify-center text-center relative overflow-hidden">
            <Molecule className="w-52 h-44 md:w-60 md:h-48" />
            <h3 className="font-bold text-lg font-display mt-2" style={{ color: 'var(--text-primary)' }}>Drug Discovery</h3>
            <p className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>AI accelerates molecular analysis &amp; formulation</p>
          </div>

          {/* Pharma tech support with image */}
          <div className="lg:col-span-2 glass-card rounded-2xl overflow-hidden grid md:grid-cols-2">
            <div className="relative min-h-52">
              <img src={images.pipette} alt="Pharmaceutical research" className="absolute inset-0 w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[var(--bg-base)]/60" />
            </div>
            <div className="p-6 md:p-7">
              <div className="flex items-center gap-2.5 mb-4">
                <Pill className="w-5 h-5 accent-teal" />
                <h3 className="font-bold text-lg font-display" style={{ color: 'var(--text-primary)' }}>
                  End-to-End <span className="text-gradient">Pharma Support</span>
                </h3>
              </div>
              <p className="text-sm md:text-base mb-4 leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                Complete drug-to-market lifecycle support — formulation, certification, labeling, registration, and distribution — with Health Canada &amp; FDA compliance built in.
              </p>
              <div className="flex flex-wrap gap-2.5">
                {pharmaSupport.map(item => (
                  <span key={item} className="capsule">{item}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Regulatory banner */}
        <div className="glass rounded-3xl p-8 flex items-start gap-4 electric-border">
          <div className="w-12 h-12 rounded-xl bg-teal-500/10 flex items-center justify-center flex-shrink-0 pulse-ring">
            <ShieldCheck className="w-6 h-6 accent-teal" />
          </div>
          <div>
            <h3 className="font-bold text-lg mb-2" style={{ color: 'var(--text-primary)' }}>Regulatory Expertise — Health Canada • FDA • EMA</h3>
            <p className="text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>{healthcare.regulatoryNote}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
