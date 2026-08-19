import { useEffect, useRef } from 'react';
import { Briefcase, Monitor, Building2, Palette, CheckCircle2 } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { businessSolutions } from '../data/content';
import { images } from '../data/images';
import SectionHeader from './SectionHeader';

gsap.registerPlugin(ScrollTrigger);

const colIcons = [Briefcase, Monitor, Building2, Palette];
const cols = Object.entries(businessSolutions.columns);

export default function BusinessSolutions() {
  const sectionRef = useRef<HTMLElement>(null);
  const colRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      colRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(el, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, delay: i * 0.12, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', toggleActions: 'play none none none' } });
      });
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

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {cols.map(([title, items], i) => {
            const Icon = colIcons[i];
            return (
              <div key={title} ref={(el) => { colRefs.current[i] = el; }} className="glass-card rounded-2xl overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
                {/* Image header */}
                <div className="relative h-32 overflow-hidden">
                  <img src={[images.consultingTeam, images.dataCenterWoman, images.labWhiteboard, images.businessWomen][i]} alt={title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-base)]/90 to-transparent" />
                  <div className="absolute bottom-3 left-4 flex items-center gap-2">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500/30 to-teal-500/30 backdrop-blur-sm flex items-center justify-center">
                      <Icon className="w-5 h-5 accent-amber" />
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-lg mb-3 font-display tracking-tight" style={{ color: 'var(--text-primary)' }}>{title}</h3>
                  <ul className="space-y-2">
                    {items.map(item => (
                      <li key={item} className="flex items-start gap-2 text-sm md:text-base" style={{ color: 'var(--text-muted)' }}>
                        <CheckCircle2 className="w-4 h-4 mt-1 flex-shrink-0 accent-teal" />{item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        {/* Consultation panel with image */}
        <div className="glass rounded-3xl overflow-hidden grid lg:grid-cols-2">
          <div className="relative min-h-64 lg:min-h-full">
            <img src={images.officeTeam} alt="Business consultation" className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-r from-transparent to-[var(--bg-base)]/60" />
            <div className="absolute bottom-6 left-6 glass rounded-xl px-4 py-3 flex items-center gap-2">
              <Briefcase className="w-5 h-5 accent-teal" />
              <span className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>Consultation-first approach</span>
            </div>
          </div>
          <div className="p-8 md:p-12 medical-grid">
            <h3 className="text-2xl md:text-3xl font-bold font-display mb-6 text-gradient tracking-tight">Business Consultation</h3>
            <div className="space-y-6">
              {businessSolutions.consultationDescription.split('\n\n').filter(Boolean).map((para, i) => (
                <div key={i} className="leading-relaxed text-base" style={{ color: 'var(--text-muted)' }}>
                  {para.split('\n').map((line, j) => (
                    <p key={j} className={j === 0 ? 'font-semibold mb-2 text-lg' : 'mb-2'} style={{ color: j === 0 ? 'var(--text-primary)' : 'var(--text-muted)' }}>{line}</p>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
