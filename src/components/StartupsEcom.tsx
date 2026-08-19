import { useEffect, useRef } from 'react';
import { Store, Users, Rocket, Globe, CheckCircle2 } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { startupsEcom } from '../data/content';
import { images } from '../data/images';
import SectionHeader from './SectionHeader';

gsap.registerPlugin(ScrollTrigger);
const sIcons = [Users, Rocket, Globe];
const sImages = [images.startupWomen, images.startupTeam, images.startupStrategy];
const eImages = [images.amazonPackage, images.ecomLaptop, images.courier, images.onlineShopping];

export default function StartupsEcom() {
  const sectionRef = useRef<HTMLElement>(null);
  const startupRefs = useRef<(HTMLDivElement | null)[]>([]);
  const ecomRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      startupRefs.current.forEach((el, i) => { if (!el) return; gsap.fromTo(el, { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, delay: i * 0.12, ease: 'back.out(1.4)', scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', toggleActions: 'play none none none' } }); });
      ecomRefs.current.forEach((el, i) => { if (!el) return; gsap.fromTo(el, { scale: 0.85, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.7, delay: 0.4 + i * 0.12, ease: 'back.out(1.4)', scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', toggleActions: 'play none none none' } }); });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="startups-ecom" className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="absolute inset-0"><div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-rose-500/3 rounded-full blur-[150px]" /></div>
      <div className="relative z-10 max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Startups & eCommerce"
          accent="rose"
          title={
            <>
              <span style={{ color: 'var(--text-primary)' }}>Launch, Scale &amp; </span>
              <span className="text-gradient">Dominate</span>
            </>
          }
          subtitle={startupsEcom.subtitle}
        />

        {/* Startup services with images */}
        <h3 className="text-xl md:text-2xl font-bold font-display tracking-tight mb-8 text-center">
          <span style={{ color: 'var(--text-primary)' }}>For Startups &amp; </span><span className="text-gradient">Entrepreneurs</span>
        </h3>
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {startupsEcom.startupServices.map((s, i) => {
            const Icon = sIcons[i];
            return (
              <div
                key={s.title}
                ref={(el) => { startupRefs.current[i] = el; }}
                className="flip-card"
                style={{ height: '340px' }}
              >
                <div className="flip-card-inner">

                  {/* FRONT — image only */}
                  <div className="flip-card-front">
                    <img
                      src={sImages[i]}
                      alt={s.title}
                      className="w-full h-full object-cover"
                    />
                    {/* gradient overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
                    {/* icon badge bottom-left */}
                    <div className="absolute bottom-5 left-5">
                      <div className="w-11 h-11 rounded-xl bg-white/15 backdrop-blur-sm border border-white/25 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                    </div>
                    {/* flip hint */}
                    <div className="absolute top-4 right-4">
                      <span className="text-white text-[11px] font-medium px-2.5 py-1 rounded-full bg-black/30 backdrop-blur-sm border border-white/15">
                        Hover to explore →
                      </span>
                    </div>
                    {/* title teaser at bottom */}
                    <div className="absolute bottom-5 left-20 right-4">
                      <p className="text-white font-bold text-base leading-tight font-display drop-shadow-md">
                        {s.title}
                      </p>
                    </div>
                  </div>

                  {/* BACK — details */}
                  <div className="flip-card-back glass-card p-6 flex flex-col justify-center">
                    <div
                      className="w-11 h-11 rounded-xl flex items-center justify-center mb-4"
                      style={{ background: 'var(--icon-bg)' }}
                    >
                      <Icon className="w-5 h-5 accent-rose" />
                    </div>
                    <h4 className="font-bold text-lg mb-4 font-display tracking-tight" style={{ color: 'var(--text-primary)' }}>
                      {s.title}
                    </h4>
                    <ul className="space-y-2.5">
                      {s.items.map(item => (
                        <li key={item} className="flex items-start gap-2 text-sm" style={{ color: 'var(--text-muted)' }}>
                          <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0 accent-rose" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

        {/* eCommerce with images */}
        <h3 className="text-xl md:text-2xl font-bold font-display tracking-tight mb-8 text-center">
          <span style={{ color: 'var(--text-primary)' }}>eCommerce &amp; </span><span className="text-gradient">Marketplace</span>
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {startupsEcom.ecommerceServices.map((s, i) => (
            <div key={s.title} ref={(el) => { ecomRefs.current[i] = el; }} className="glass-card rounded-2xl overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
              <div className="relative h-32 overflow-hidden">
                <img src={eImages[i]} alt={s.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-base)]/90 to-transparent" />
              </div>
              <div className="p-6">
                <h4 className="font-bold text-lg mb-3 font-display flex items-center gap-2 tracking-tight" style={{ color: 'var(--text-primary)' }}>
                  <Store className="w-4 h-4 accent-teal" />{s.title}
                </h4>
                <ul className="space-y-1.5">
                  {s.items.map(item => (
                    <li key={item} className="flex items-start gap-2 text-sm md:text-base" style={{ color: 'var(--text-muted)' }}>
                      <CheckCircle2 className="w-4 h-4 mt-1 flex-shrink-0 accent-teal" />{item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
