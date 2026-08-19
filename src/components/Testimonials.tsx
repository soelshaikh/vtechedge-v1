import { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import gsap from 'gsap';
import SectionHeader from './SectionHeader';
import { avatars } from '../data/images';

const testimonials = [
  {
    name: 'Dr. Sarah Chen',
    role: 'CEO, BioPharma Innovations',
    avatar: avatars.drChen,
    content: 'VTechEdge transformed our drug discovery pipeline with their AI platform. We reduced R&D timelines by 60% and identified three promising candidates in months instead of years.',
    industry: 'Pharmaceuticals',
  },
  {
    name: 'Marcus Rivera',
    role: 'Founder, HealthTech Solutions',
    avatar: avatars.marcus,
    content: 'As a startup founder, I needed a partner who could build both tech and brand. VTechEdge delivered a stunning platform and guided us through Health Canada compliance to raise our Series A.',
    industry: 'Healthcare Startup',
  },
  {
    name: 'Dr. Emily Watson',
    role: 'Medical Director, MedSupply Clinics',
    avatar: avatars.drWatson,
    content: 'Their AIBots automate our inventory and patient scheduling — a 40% workload reduction and happier staff. The vitals-style dashboard gives us real-time clarity across all locations.',
    industry: 'Medical Centers',
  },
  {
    name: 'James Nakamoto',
    role: 'CEO, LuxeCart',
    avatar: avatars.james,
    content: 'VTechEdge built our multi-vendor marketplace and launched us on Amazon and Walmart. 50K daily transactions, zero downtime, and AI recommendations that doubled our sales.',
    industry: 'eCommerce',
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const slideRef = useRef<HTMLDivElement>(null);

  const animateOut = useCallback((dir: number) => {
    if (!slideRef.current) return;
    gsap.fromTo(slideRef.current, { x: 0, opacity: 1 }, { x: dir > 0 ? -70 : 70, opacity: 0, duration: 0.22, ease: 'power2.in' });
  }, []);

  const paginate = useCallback((dir: number) => {
    animateOut(dir);
    setCurrent(prev => {
      let next = prev + dir;
      if (next < 0) next = testimonials.length - 1;
      if (next >= testimonials.length) next = 0;
      return next;
    });
  }, [animateOut]);

  useEffect(() => {
    if (!slideRef.current) return;
    gsap.fromTo(slideRef.current, { x: 30, opacity: 0 }, { x: 0, opacity: 1, duration: 0.4, ease: 'power2.out', delay: 0.24 });
  }, [current]);

  useEffect(() => {
    const id = setInterval(() => paginate(1), 6500);
    return () => clearInterval(id);
  }, [paginate]);

  const t = testimonials[current];

  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <SectionHeader
          eyebrow="Testimonials"
          accent="emerald"
          title={
            <>
              <span style={{ color: 'var(--text-primary)' }}>What Our </span>
              <span className="text-gradient">Clients Say</span>
            </>
          }
        />

        <div className="relative glass rounded-3xl p-10 md:p-14 overflow-hidden">
          <Quote className="absolute top-8 left-8 w-16 h-16 accent-teal" style={{ opacity: 0.12 }} />
          <div className="relative min-h-[360px] flex flex-col justify-center">
            <div ref={slideRef} className="text-center">
              {/* Avatar */}
              <div className="relative inline-block mb-6">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-24 h-24 rounded-full object-cover"
                  style={{ border: '3px solid var(--accent-primary)' }}
                />
                <span className="absolute -bottom-1 -right-1 w-8 h-8 rounded-full bg-gradient-to-br from-teal-500 to-sky-500 flex items-center justify-center text-white text-xs font-bold shadow-lg">✓</span>
              </div>

              <p className="text-lg md:text-2xl leading-relaxed italic mb-8" style={{ color: 'var(--text-secondary)' }}>
                "{t.content}"
              </p>
              <div className="flex justify-center gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <div className="text-lg font-bold font-display" style={{ color: 'var(--text-primary)' }}>{t.name}</div>
              <div className="text-sm mt-1" style={{ color: 'var(--text-muted)' }}>{t.role}</div>
              <div className="mt-3 inline-block px-3 py-1 rounded-full text-xs font-semibold" style={{ background: 'var(--tag-bg)', border: '1px solid var(--tag-border)', color: 'var(--tag-text)' }}>
                {t.industry}
              </div>
            </div>
          </div>

          <div className="flex justify-center items-center gap-4 mt-8">
            <button onClick={() => paginate(-1)} className="w-12 h-12 rounded-full glass flex items-center justify-center transition-all hover:scale-110 active:scale-90" aria-label="Previous testimonial">
              <ChevronLeft className="w-5 h-5" style={{ color: 'var(--text-primary)' }} />
            </button>
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { animateOut(i > current ? 1 : -1); setCurrent(i); }}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className="h-2.5 rounded-full transition-all duration-300"
                  style={{
                    background: i === current ? 'var(--section-dot-active)' : 'var(--section-dot)',
                    width: i === current ? 28 : 10,
                  }}
                />
              ))}
            </div>
            <button onClick={() => paginate(1)} className="w-12 h-12 rounded-full glass flex items-center justify-center transition-all hover:scale-110 active:scale-90" aria-label="Next testimonial">
              <ChevronRight className="w-5 h-5" style={{ color: 'var(--text-primary)' }} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
