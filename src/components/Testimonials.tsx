import { useEffect, useRef } from 'react';
import { Star, Play, Quote, TrendingUp } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeader from './SectionHeader';

gsap.registerPlugin(ScrollTrigger);

/* ─── Data ─── */
const FEATURED_VIDEO = {
  name: 'Dr. Sarah Chen',
  role: 'CEO, BioPharma Innovations',
  industry: 'Pharmaceuticals',
  quote: '"VTechEdge transformed our drug discovery pipeline. We reduced R&D timelines by 60% and identified three promising candidates in months instead of years."',
  metric: '60%',
  metricLabel: 'Faster R&D',
  initials: 'SC',
  duration: '2:34',
};

const VIDEO_2 = {
  name: 'James Nakamoto',
  role: 'CEO, LuxeCart',
  industry: 'eCommerce',
  quote: '"50K daily transactions with AI that doubled our sales."',
  metric: '2×',
  metricLabel: 'Sales Growth',
  initials: 'JN',
  duration: '1:52',
};

const VIDEO_3 = {
  name: 'Lisa Chen',
  role: 'CMO, SkinScience Labs',
  industry: 'Cosmetics',
  quote: '"Now in 200+ retail locations across Canada."',
  metric: '200+',
  metricLabel: 'Retail Stores',
  initials: 'LC',
  duration: '1:18',
};

const QUOTES = [
  {
    name: 'Marcus Rivera',
    role: 'Founder, HealthTech Solutions',
    industry: 'Healthcare Startup',
    stars: 5,
    quote: 'As a startup founder, VTechEdge delivered a stunning platform and guided us through Health Canada compliance — helping us raise our Series A.',
    metric: 'Series A raised',
    initials: 'MR',
  },
  {
    name: 'Dr. Emily Watson',
    role: 'Medical Director, MedSupply',
    industry: 'Medical Centers',
    stars: 5,
    quote: 'Their AIBots automate inventory and patient scheduling — a 40% workload reduction across all our locations.',
    metric: '40% workload cut',
    initials: 'EW',
  },
  {
    name: 'Priya Sharma',
    role: 'Co-founder, NutraWell',
    industry: 'Supplements',
    stars: 5,
    quote: 'Launched a fully compliant supplement line and hit $200K revenue in our first two quarters.',
    metric: '$200K revenue',
    initials: 'PS',
  },
  {
    name: 'Robert Kim',
    role: 'Head of Operations, MedTech',
    industry: 'Medical Tech',
    stars: 5,
    quote: 'HIPAA compliant cloud migration with 35% IT cost reduction. Outstanding technical expertise.',
    metric: '35% IT savings',
    initials: 'RK',
  },
];

const BIG_STATS = [
  { value: '500+', label: 'Clients Empowered', sub: 'across 3 continents' },
  { value: '98%', label: 'Satisfaction Rate', sub: 'across all projects' },
];

/* ─── Video Placeholder Card ─── */
function VideoCard({
  data, tall = false, className = '',
}: {
  data: typeof FEATURED_VIDEO;
  tall?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`relative rounded-2xl overflow-hidden group cursor-pointer ${className}`}
      style={{
        background: 'linear-gradient(155deg, #0d2018 0%, #071510 60%, #040e08 100%)',
        border: '1px solid rgba(1,162,60,0.2)',
        boxShadow: '0 8px 40px rgba(0,0,0,0.5)',
      }}
    >
      {/* Fake video noise / grain texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse 80% 60% at 50% 30%, rgba(1,162,60,0.08) 0%, transparent 70%)',
        }}
      />

      {/* Duration badge */}
      <div
        className="absolute top-3 right-3 z-10 px-2 py-0.5 rounded-md text-[0.6rem] font-bold font-mono"
        style={{ background: 'rgba(0,0,0,0.6)', color: 'rgba(255,255,255,0.8)', backdropFilter: 'blur(4px)' }}
      >
        {data.duration}
      </div>

      {/* Industry tag */}
      <div
        className="absolute top-3 left-3 z-10 px-2.5 py-0.5 rounded-full text-[0.58rem] font-bold uppercase tracking-wider"
        style={{ background: 'rgba(1,162,60,0.2)', color: '#4dce7a', border: '1px solid rgba(1,162,60,0.3)', backdropFilter: 'blur(4px)' }}
      >
        {data.industry}
      </div>

      {/* Center play area */}
      <div className={`flex items-center justify-center ${tall ? 'py-16' : 'py-10'}`}>
        {/* Avatar ring */}
        <div className="relative">
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center text-xl font-black font-display"
            style={{
              background: 'rgba(1,162,60,0.12)',
              border: '2px solid rgba(1,162,60,0.3)',
              color: '#4dce7a',
            }}
          >
            {data.initials}
          </div>
          {/* Pulsing ring (static, no animation on request) */}
          <div
            className="absolute inset-0 rounded-full"
            style={{ border: '1px solid rgba(1,162,60,0.15)', transform: 'scale(1.4)' }}
          />
        </div>
      </div>

      {/* Play overlay on hover */}
      <div
        className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300"
        style={{ background: 'rgba(0,0,0,0.5)' }}
      >
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center shadow-lg"
          style={{ background: '#01a23c' }}
        >
          <Play className="w-6 h-6 text-white fill-white ml-1" />
        </div>
      </div>

      {/* Bottom info */}
      <div
        className="absolute bottom-0 left-0 right-0 p-4"
        style={{ background: 'linear-gradient(to top, rgba(0,0,0,0.88) 0%, transparent 100%)' }}
      >
        {tall && (
          <p className="text-[0.72rem] leading-snug mb-3 italic" style={{ color: 'rgba(255,255,255,0.78)' }}>
            {data.quote}
          </p>
        )}
        <div className="flex items-end justify-between">
          <div>
            <div className="text-[0.75rem] font-bold text-white">{data.name}</div>
            <div className="text-[0.62rem]" style={{ color: 'rgba(255,255,255,0.5)' }}>{data.role}</div>
          </div>
          <div className="text-right">
            <div className="text-xl font-black font-display leading-none" style={{ color: '#4dce7a' }}>
              {data.metric}
            </div>
            <div className="text-[0.55rem] uppercase tracking-wider" style={{ color: 'rgba(255,255,255,0.45)' }}>
              {data.metricLabel}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Quote Card ─── */
function QuoteCard({ q, className = '' }: { q: typeof QUOTES[0]; className?: string }) {
  return (
    <div
      className={`relative rounded-2xl p-5 flex flex-col justify-between group ${className}`}
      style={{
        background: 'var(--glass-card-bg)',
        border: '1px solid var(--border-card)',
        boxShadow: '0 4px 24px rgba(0,0,0,0.35)',
        transition: 'border-color 0.25s ease, box-shadow 0.25s ease',
      }}
      onMouseEnter={e => {
        (e.currentTarget as HTMLElement).style.borderColor = 'rgba(1,162,60,0.35)';
        (e.currentTarget as HTMLElement).style.boxShadow = '0 8px 32px rgba(1,162,60,0.08)';
      }}
      onMouseLeave={e => {
        (e.currentTarget as HTMLElement).style.borderColor = 'var(--border-card)';
        (e.currentTarget as HTMLElement).style.boxShadow = '0 4px 24px rgba(0,0,0,0.35)';
      }}
    >
      <Quote className="w-5 h-5 mb-3 opacity-20" style={{ color: '#01a23c' }} />
      <p className="text-[0.8rem] leading-relaxed flex-1 mb-4" style={{ color: 'var(--text-secondary)' }}>
        "{q.quote}"
      </p>
      <div>
        <div className="flex gap-0.5 mb-3">
          {Array.from({ length: q.stars }).map((_, i) => (
            <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
          ))}
        </div>
        <div className="flex items-center gap-2.5">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-[0.62rem] font-black flex-shrink-0"
            style={{ background: 'rgba(1,162,60,0.1)', color: '#01a23c', border: '1px solid rgba(1,162,60,0.2)' }}
          >
            {q.initials}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-[0.72rem] font-bold truncate" style={{ color: 'var(--text-primary)' }}>{q.name}</div>
            <div className="text-[0.6rem] truncate" style={{ color: 'var(--text-muted)' }}>{q.role}</div>
          </div>
          <div
            className="px-2 py-0.5 rounded-full text-[0.55rem] font-bold uppercase shrink-0"
            style={{ background: 'var(--tag-bg)', color: 'var(--tag-text)', border: '1px solid var(--tag-border)' }}
          >
            {q.industry}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Big Stat Card ─── */
function StatCard({ stat, className = '' }: { stat: typeof BIG_STATS[0]; className?: string }) {
  return (
    <div
      className={`rounded-2xl p-6 flex flex-col justify-between ${className}`}
      style={{
        background: 'linear-gradient(145deg, rgba(1,162,60,0.1) 0%, rgba(11,19,28,0.9) 100%)',
        border: '1px solid rgba(1,162,60,0.2)',
        boxShadow: '0 4px 24px rgba(0,0,0,0.35)',
      }}
    >
      <TrendingUp className="w-5 h-5 mb-4 opacity-60" style={{ color: '#01a23c' }} />
      <div>
        <div className="text-5xl font-black font-display leading-none mb-1" style={{ color: '#01a23c' }}>
          {stat.value}
        </div>
        <div className="text-sm font-semibold mb-0.5" style={{ color: 'var(--text-primary)' }}>
          {stat.label}
        </div>
        <div className="text-[0.68rem]" style={{ color: 'var(--text-muted)' }}>
          {stat.sub}
        </div>
      </div>
    </div>
  );
}

/* ─── Main ─── */
export default function Testimonials() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sectionRef.current || !gridRef.current) return;
    const ctx = gsap.context(() => {
      const cells = gridRef.current!.children;
      gsap.fromTo(
        cells,
        { opacity: 0, y: 36, scale: 0.97 },
        {
          opacity: 1, y: 0, scale: 1,
          duration: 0.7, stagger: 0.08, ease: 'power3.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 72%', once: true },
        }
      );
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Client Stories"
          title={
            <>
              <span style={{ color: 'var(--text-primary)' }}>What Our </span>
              <span className="text-gradient">Clients Say</span>
            </>
          }
          subtitle="Real results from healthcare leaders, founders, and enterprises who trusted VTechEdge."
        />

        {/*
          ── Bento Grid ──────────────────────────────────────────────
          Desktop: 4 columns
          Col layout:
            [Large Video 2col×2row] [Quote] [Stat]
                                    [Quote] [Video 2]
            [Stat] [Quote] [Quote×2col wide]
                           [Video 3 - 2col]
          ─────────────────────────────────────────────────────────── */}
        {/* Desktop bento grid */}
        <div
          ref={gridRef}
          className="hidden lg:grid gap-4"
          style={{ gridTemplateColumns: 'repeat(4, 1fr)' }}
        >
          {/* Featured Video — 2 col × 2 row */}
          <div style={{ gridColumn: '1 / 3', gridRow: '1 / 3', minHeight: '380px' }}>
            <VideoCard data={FEATURED_VIDEO} tall className="h-full" />
          </div>
          {/* Quote top-right */}
          <div style={{ gridColumn: '3 / 4' }}>
            <QuoteCard q={QUOTES[0]} className="h-full" />
          </div>
          {/* Stat top-far-right */}
          <div style={{ gridColumn: '4 / 5' }}>
            <StatCard stat={BIG_STATS[0]} className="h-full" />
          </div>
          {/* Quote mid-right */}
          <div style={{ gridColumn: '3 / 4' }}>
            <QuoteCard q={QUOTES[1]} className="h-full" />
          </div>
          {/* Video 2 mid-far-right */}
          <div style={{ gridColumn: '4 / 5', minHeight: '180px' }}>
            <VideoCard data={VIDEO_2} className="h-full" />
          </div>
          {/* Stat bottom-left */}
          <div style={{ gridColumn: '1 / 2' }}>
            <StatCard stat={BIG_STATS[1]} className="h-full" />
          </div>
          {/* Quote bottom */}
          <div style={{ gridColumn: '2 / 3' }}>
            <QuoteCard q={QUOTES[2]} className="h-full" />
          </div>
          {/* Quote bottom wide */}
          <div style={{ gridColumn: '3 / 5' }}>
            <QuoteCard q={QUOTES[3]} className="h-full" />
          </div>
          {/* Video 3 bottom wide */}
          <div style={{ gridColumn: '1 / 3', minHeight: '180px' }}>
            <VideoCard data={VIDEO_3} className="h-full" />
          </div>
        </div>

        {/* Mobile — simplified stack */}
        <div className="lg:hidden grid gap-4">
          <div style={{ minHeight: '320px' }}><VideoCard data={FEATURED_VIDEO} tall className="h-full" /></div>
          <QuoteCard q={QUOTES[0]} />
          <div className="grid grid-cols-2 gap-4">
            <StatCard stat={BIG_STATS[0]} />
            <StatCard stat={BIG_STATS[1]} />
          </div>
          <QuoteCard q={QUOTES[1]} />
          <div style={{ minHeight: '240px' }}><VideoCard data={VIDEO_2} className="h-full" /></div>
          <QuoteCard q={QUOTES[2]} />
        </div>
      </div>
    </section>
  );
}
