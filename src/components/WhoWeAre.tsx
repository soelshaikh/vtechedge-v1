import { useEffect, useRef } from 'react';
import { Quote, Eye, Target, HeartPulse, Award } from 'lucide-react';
import StatCounter from './StatCounter';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { whoWeAre } from '../data/content';
import { images } from '../data/images';
import SectionHeader from './SectionHeader';
import EcgLine from './EcgLine';

gsap.registerPlugin(ScrollTrigger);

const storyImages = [images.microscope, images.doctorSmiling, images.petriPills];

export default function WhoWeAre() {
  const sectionRef = useRef<HTMLElement>(null);
  const storyRefs = useRef<(HTMLDivElement | null)[]>([]);
  const imgRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      storyRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(el, { y: 60, opacity: 0, scale: 0.9 }, { y: 0, opacity: 1, scale: 1, duration: 0.8, delay: i * 0.15, ease: 'back.out(1.4)', scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', toggleActions: 'play none none none' } });
      });
      imgRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(el, { x: i === 0 ? -50 : 50, opacity: 0, rotate: i === 0 ? -4 : 4 }, { x: 0, opacity: 1, rotate: 0, duration: 1, delay: i * 0.2, ease: 'power3.out', scrollTrigger: { trigger: sectionRef.current, start: 'top 70%', toggleActions: 'play none none none' } });
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="who-we-are" className="relative py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Who We Are"
          accent="emerald"
          title={
            <>
              <span style={{ color: 'var(--text-primary)' }}>A Decade of </span>
              <span className="text-gradient">Care &amp; Innovation</span>
            </>
          }
          subtitle={whoWeAre.subtitle}
        />

        {/* Image collage + vision/mission */}
        <div className="grid lg:grid-cols-2 gap-10 items-center mb-16">
          {/* Collage */}
          <div className="relative">
            <div ref={(el) => { imgRefs.current[0] = el; }} className="rounded-2xl overflow-hidden glass-card">
              <img src={images.doctorTablet} alt="Doctor using digital health technology" className="w-full h-72 md:h-80 object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-base)]/80 via-transparent to-transparent" />
            </div>
            <div ref={(el) => { imgRefs.current[1] = el; }} className="absolute -bottom-10 -right-4 md:-right-8 w-44 md:w-60 rounded-2xl overflow-hidden glass-card border-4" style={{ borderColor: 'var(--bg-base)' }}>
              <img src={images.labScientist} alt="Pharmaceutical scientist in laboratory" className="w-full h-32 md:h-40 object-cover" />
            </div>
            {/* Floating badge */}
            <div className="absolute -top-5 -left-3 md:-left-6 glass rounded-2xl px-5 py-4 flex items-center gap-3 electric-border" style={{ background: 'var(--glass-bg)' }}>
              <Award className="w-8 h-8 accent-teal" />
              <div>
                <div className="font-display font-extrabold text-xl leading-none">10+</div>
                <div className="text-[10px] uppercase tracking-widest" style={{ color: 'var(--text-muted-2)' }}>Years of Trust</div>
              </div>
            </div>
          </div>

          {/* Vision & Mission */}
          <div className="space-y-6 mt-12 lg:mt-0">
            {[{ icon: Eye, title: 'Our Vision', content: whoWeAre.vision.split('. ').slice(0, 3).join('. ') + '.' },
              { icon: Target, title: 'Our Mission', content: whoWeAre.mission.split('. ').slice(0, 3).join('. ') + '.' }].map((card) => (
              <div key={card.title} className="glass-card rounded-2xl p-8 medical-grid">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-teal-500/20 to-sky-500/20 flex items-center justify-center">
                    <card.icon className="w-6 h-6 accent-teal" />
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold font-display tracking-tight" style={{ color: 'var(--text-primary)' }}>{card.title}</h3>
                </div>
                <p className="text-base md:text-lg leading-relaxed" style={{ color: 'var(--text-muted)' }}>{card.content}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Client stories */}
        <div className="mb-8 text-center">
          <h3 className="text-2xl md:text-3xl font-bold font-display tracking-tight mt-2 mb-4" style={{ color: 'var(--text-primary)' }}>
            Real Results, <span className="text-gradient">Real Impact</span>
          </h3>
          <div className="flex justify-center">
            <EcgLine className="w-56 h-10" />
          </div>
        </div>
        <div className="grid md:grid-cols-3 gap-6">
          {whoWeAre.clientStories.map((story, i) => (
            <div key={story.title} ref={(el) => { storyRefs.current[i] = el; }} className="glass-card rounded-2xl overflow-hidden group hover:-translate-y-2 transition-transform duration-300">
              <div className="relative h-44 overflow-hidden">
                <img src={storyImages[i]} alt={story.title} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-base)]/90 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 flex items-center gap-2">
                  <HeartPulse className="heartbeat w-5 h-5 accent-teal" />
                  <div className="text-4xl font-extrabold text-gradient font-display leading-none tabular-nums">
                    <StatCounter value={story.metric} duration={1400} />
                  </div>
                </div>
              </div>
              <div className="p-6 relative">
                <Quote className="absolute top-4 right-4 w-8 h-8 accent-teal" style={{ opacity: 0.12 }} />
                <div className="text-xs font-semibold accent-teal mb-3 uppercase tracking-widest">{story.metricLabel}</div>
                <h4 className="font-bold text-lg mb-2" style={{ color: 'var(--text-primary)' }}>{story.title}</h4>
                <p className="text-sm md:text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>{story.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
