import { useEffect, useRef } from 'react';
import { Star, Quote } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeader from './SectionHeader';
import { avatars } from '../data/images';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    name: 'Dr. Sarah Chen',
    role: 'CEO, BioPharma Innovations',
    avatar: avatars.drChen,
    content: 'VTechEdge transformed our drug discovery pipeline. We reduced R&D timelines by 60% and identified three promising candidates in months instead of years.',
    industry: 'Pharmaceuticals',
    metric: '60% faster R&D',
  },
  {
    name: 'Marcus Rivera',
    role: 'Founder, HealthTech Solutions',
    avatar: avatars.marcus,
    content: 'As a startup founder, VTechEdge delivered a stunning platform and guided us through Health Canada compliance — helping us raise our Series A.',
    industry: 'Healthcare Startup',
    metric: 'Series A raised',
  },
  {
    name: 'Dr. Emily Watson',
    role: 'Medical Director, MedSupply Clinics',
    avatar: avatars.drWatson,
    content: 'Their AIBots automate our inventory and patient scheduling — a 40% workload reduction and happier staff across all our locations.',
    industry: 'Medical Centers',
    metric: '40% workload cut',
  },
  {
    name: 'James Nakamoto',
    role: 'CEO, LuxeCart',
    avatar: avatars.james,
    content: 'VTechEdge built our multi-vendor marketplace and launched us on Amazon and Walmart. 50K daily transactions with AI recommendations that doubled our sales.',
    industry: 'eCommerce',
    metric: '2× sales growth',
  },
  {
    name: 'Priya Sharma',
    role: 'Co-founder, NutraWell',
    avatar: null,
    content: 'The regulatory guidance and formulation support were exceptional. We launched a fully compliant supplement line and hit $200K revenue in our first two quarters.',
    industry: 'Supplements',
    metric: '$200K revenue',
  },
  {
    name: 'Dr. Ahmed Hassan',
    role: 'Director, PharmaCare Network',
    avatar: null,
    content: "VTechEdge's AIBot scheduling system across our 12 locations cut wait times by half and boosted patient satisfaction scores significantly.",
    industry: 'Pharmacies',
    metric: '50% less wait time',
  },
  {
    name: 'Lisa Chen',
    role: 'CMO, SkinScience Labs',
    avatar: null,
    content: 'From brand identity to Health Canada approval, VTechEdge was with us every step. Our cosmetics line is now in over 200 retail locations across Canada.',
    industry: 'Cosmetics',
    metric: '200+ retail locations',
  },
  {
    name: 'Robert Kim',
    role: 'Head of Operations, MedTech Inc',
    avatar: null,
    content: 'The cloud migration and cybersecurity overhaul delivered HIPAA compliance and reduced our IT overhead by 35%. Outstanding technical expertise.',
    industry: 'Medical Tech',
    metric: '35% IT cost savings',
  },
  {
    name: 'Aisha Osei',
    role: 'Founder, Wellness Culture',
    avatar: null,
    content: "VTechEdge's startup launchpad took us from idea to market in 8 months. Their branding team created an identity that truly resonates with our community.",
    industry: 'Wellness',
    metric: '8-month launch',
  },
];

const col1 = testimonials.slice(0, 3);
const col2 = testimonials.slice(3, 6);
const col3 = testimonials.slice(6, 9);

function Card({ t }: { t: typeof testimonials[0] }) {
  return (
    <div
      className="relative rounded-2xl p-5 mb-4 group cursor-default transition-all duration-300"
      style={{
        background: 'var(--glass-card-bg)',
        border: '1px solid var(--border-card)',
        boxShadow: 'var(--glow-card)',
      }}
    >
      {/* Top green accent */}
      <div
        className="absolute top-0 left-0 right-0 h-[2px] rounded-t-2xl opacity-50 group-hover:opacity-100 transition-opacity duration-300"
        style={{ background: 'linear-gradient(90deg, #22c55e, #4ade80, #86efac)' }}
      />

      <Quote className="w-5 h-5 mb-3 opacity-25 accent-teal" />

      {/* Content */}
      <p className="text-sm leading-relaxed mb-3" style={{ color: 'var(--text-secondary)' }}>
        "{t.content}"
      </p>

      {/* Metric */}
      <div
        className="inline-block px-2.5 py-0.5 rounded-full text-[0.58rem] font-bold mb-3 font-mono"
        style={{ background: 'var(--tag-bg)', border: '1px solid var(--tag-border)', color: 'var(--tag-text)' }}
      >
        ↑ {t.metric}
      </div>

      {/* Stars */}
      <div className="flex gap-0.5 mb-3">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
        ))}
      </div>

      {/* Author */}
      <div className="flex items-center gap-2.5">
        {t.avatar ? (
          <img
            src={t.avatar}
            alt={t.name}
            className="w-8 h-8 rounded-full object-cover flex-shrink-0"
            style={{ border: '1px solid var(--border-card-hover)' }}
          />
        ) : (
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-[0.6rem] font-bold font-mono flex-shrink-0"
            style={{ background: 'var(--icon-bg)', color: 'var(--accent-primary)' }}
          >
            {t.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
          </div>
        )}
        <div className="min-w-0">
          <div className="text-sm font-bold font-display truncate" style={{ color: 'var(--text-primary)' }}>
            {t.name}
          </div>
          <div className="text-[0.65rem] truncate" style={{ color: 'var(--text-muted)' }}>
            {t.role}
          </div>
        </div>
        {/* Industry badge */}
        <div
          className="ml-auto shrink-0 px-2 py-0.5 rounded-full text-[0.55rem] font-semibold"
          style={{ background: 'var(--tag-bg)', border: '1px solid var(--tag-border)', color: 'var(--tag-text)' }}
        >
          {t.industry}
        </div>
      </div>

      {/* Hover glow */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{ boxShadow: 'inset 0 0 0 1px rgba(74,222,128,0.2)' }}
      />
    </div>
  );
}

const MASK = 'linear-gradient(to bottom, transparent, black 14%, black 86%, transparent)';

interface ColProps {
  cards: typeof testimonials;
  animClass: string;
  className?: string;
}

function ScrollCol({ cards, animClass, className = '' }: ColProps) {
  return (
    <div
      className={`flex-1 overflow-hidden ${className}`}
      style={{ maskImage: MASK, WebkitMaskImage: MASK }}
    >
      <div className={animClass}>
        {[...cards, ...cards].map((t, i) => (
          <Card key={`${t.name}-${i}`} t={t} />
        ))}
      </div>
    </div>
  );
}

export default function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        sectionRef.current,
        { opacity: 0, y: 40 },
        {
          opacity: 1, y: 0, duration: 0.9, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 85%', once: true },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Client Stories"
          accent="emerald"
          title={
            <>
              <span style={{ color: 'var(--text-primary)' }}>What Our </span>
              <span className="text-gradient">Clients Say</span>
            </>
          }
          subtitle="Real results from healthcare leaders, founders, and enterprises who trusted VTechEdge."
        />

        {/* ── Wall of Love — 3 auto-scrolling columns ── */}
        <div className="flex gap-4 sm:gap-5" style={{ height: '580px' }}>
          <ScrollCol cards={col1} animClass="testimonial-col-up" />
          <ScrollCol cards={col2} animClass="testimonial-col-down" className="hidden sm:block" />
          <ScrollCol cards={col3} animClass="testimonial-col-up-slow" className="hidden lg:block" />
        </div>
      </div>
    </section>
  );
}
