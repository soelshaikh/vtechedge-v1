import { useEffect, useRef } from 'react';
import { Globe, Shield, Cloud, Monitor, CheckCircle2 } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { itDigital } from '../data/content';
import { images } from '../data/images';
import SectionHeader from './SectionHeader';

gsap.registerPlugin(ScrollTrigger);
const icons = [Globe, Shield, Cloud, Monitor];
const cardImages = [images.businessWomen, images.serverError, images.serverRack, images.serverRoom];

export default function ItDigital() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(el, { y: 60, opacity: 0, rotateY: 15 }, { y: 0, opacity: 1, rotateY: 0, duration: 0.7, delay: i * 0.12, ease: 'back.out(1.4)', scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', toggleActions: 'play none none none' } });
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

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {itDigital.services.map((service, i) => {
            const Icon = icons[i];
            return (
              <div key={service.title} ref={(el) => { cardRefs.current[i] = el; }} className="glass-card rounded-2xl overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
                <div className="relative h-36 overflow-hidden">
                  <img src={cardImages[i]} alt={service.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-base)]/90 to-transparent" />
                  <div className="absolute bottom-3 left-4">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-500/30 to-teal-500/30 backdrop-blur-sm flex items-center justify-center">
                      <Icon className="w-5 h-5" style={{ color: '#4ade80' }} />
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-lg mb-3 font-display tracking-tight" style={{ color: 'var(--text-primary)' }}>{service.title}</h3>
                  <ul className="space-y-2">
                    {service.items.map(item => (
                      <li key={item} className="flex items-start gap-2 text-sm md:text-base" style={{ color: 'var(--text-muted)' }}>
                        <CheckCircle2 className="w-4 h-4 mt-1 flex-shrink-0" style={{ color: '#4ade80' }} />{item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Branding with image */}
          <div className="glass-card rounded-2xl overflow-hidden">
            <div className="relative h-44">
              <img src={images.shoppingBags} alt="Branding and marketing" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-base)]/85 to-transparent" />
            </div>
            <div className="p-8">
              <h3 className="text-xl md:text-2xl font-bold font-display mb-4 text-gradient tracking-tight">Branding & Marketing</h3>
              {itDigital.brandingDescription.split('\n\n').filter(Boolean).map((para, i) => (
                <p key={i} className="text-base leading-relaxed mb-3" style={{ color: 'var(--text-muted)' }}>{para}</p>
              ))}
            </div>
          </div>
          {/* IT infrastructure with image */}
          <div className="glass-card rounded-2xl overflow-hidden">
            <div className="relative h-44">
              <img src={images.serverIlluminated} alt="IT infrastructure" className="w-full h-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-base)]/85 to-transparent" />
            </div>
            <div className="p-8">
              <h3 className="text-xl md:text-2xl font-bold font-display mb-4 text-gradient tracking-tight">IT Infrastructure</h3>
              {itDigital.itDescription.split('\n\n').filter(Boolean).map((para, i) => (
                <p key={i} className="text-base leading-relaxed mb-3" style={{ color: 'var(--text-muted)' }}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
