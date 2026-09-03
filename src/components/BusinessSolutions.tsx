import { useEffect, useRef } from 'react';
import {
  ArrowRight,
  BarChart2, ShieldCheck, FileText, Rocket, Compass,
  Server, Monitor, TrendingUp, Bot, Cloud, ShoppingBag, Zap,
  Pill, Heart, Sparkles, Building2, Factory, Hammer, Stethoscope, Leaf,
  Palette, Share2, Megaphone, User, Search,
  type LucideIcon,
} from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { businessSolutions } from '../data/content';
import SectionHeader from './SectionHeader';

gsap.registerPlugin(ScrollTrigger);

const cols = Object.entries(businessSolutions.columns);
const nums = ['01', '02', '03', '04'];

/* ────────────────────────────────────────────────────
   Icon map: full service name → short label + icon
──────────────────────────────────────────────────── */
const ICON_MAP: Record<string, { icon: LucideIcon; label: string }> = {
  'Strategic Planning & Business Strategy': { icon: Compass,     label: 'Strategy'      },
  'Compliance & Regulatory Guidance':       { icon: ShieldCheck, label: 'Compliance'     },
  'Business Registration (Canada)':         { icon: FileText,    label: 'Registration'   },
  'Market Research & Feasibility':          { icon: Search,      label: 'Research'       },
  'Business Strategy':                      { icon: BarChart2,   label: 'Roadmap'        },

  'IT Infrastructure Support':              { icon: Server,      label: 'Infrastructure' },
  'Web Design & Development':               { icon: Monitor,     label: 'Web Dev'        },
  'SEO & Digital Marketing':                { icon: TrendingUp,  label: 'SEO'            },
  'AI & RPA Automation (AIBots)':           { icon: Bot,         label: 'AI & RPA'       },
  'Cloud & Backup / Restore':               { icon: Cloud,       label: 'Cloud'          },
  'IT Procurement':                         { icon: ShoppingBag, label: 'Procurement'    },
  'IT Modernization':                       { icon: Zap,         label: 'Modernize'      },

  'Pharmaceuticals':                        { icon: Pill,        label: 'Pharma'         },
  'Health & Wellness':                      { icon: Heart,       label: 'Wellness'       },
  'Skincare & Haircare':                    { icon: Sparkles,    label: 'Skincare'       },
  'Supplements':                            { icon: Leaf,        label: 'Supplements'    },
  'Medical Centers':                        { icon: Stethoscope, label: 'Medical'        },
  'Manufacturing Units':                    { icon: Factory,     label: 'Mfg'            },
  'Construction':                           { icon: Hammer,      label: 'Construction'   },
  'Enterprise Organizations':               { icon: Building2,   label: 'Enterprise'     },

  'Brand Identity Development':             { icon: Palette,     label: 'Brand'          },
  'Social Media Strategy':                  { icon: Share2,      label: 'Social'         },
  'Content Creation':                       { icon: Megaphone,   label: 'Content'        },
  'Digital Marketing & SEO':                { icon: TrendingUp,  label: 'Digital Mktg'   },
  'Personal Brand Development':             { icon: User,        label: 'Personal Brand' },
};

/* Organic scatter config — rotations + vertical offsets + box sizes */
const SCATTER = [
  { rot: -2.2, mt: 0,   boxSize: 50 },
  { rot:  1.4, mt: 10,  boxSize: 42 },
  { rot: -0.8, mt: -6,  boxSize: 46 },
  { rot:  2.0, mt: 14,  boxSize: 40 },
  { rot: -1.5, mt: 4,   boxSize: 48 },
  { rot:  0.6, mt: -10, boxSize: 44 },
  { rot: -2.5, mt: 8,   boxSize: 40 },
  { rot:  1.2, mt: 2,   boxSize: 46 },
];

/* ────────────────────────────────────────────────────
   ServiceCloud — Japanese seal/hanko style icon cards
──────────────────────────────────────────────────── */
function ServiceCloud({ items }: { items: readonly string[] }) {
  return (
    <div className="flex flex-wrap gap-4 items-end pt-1">
      {items.map((item, i) => {
        const data = ICON_MAP[item] ?? { icon: Rocket, label: item.split(' ').slice(0, 2).join(' ') };
        const { rot, mt, boxSize } = SCATTER[i % SCATTER.length];
        const Icon = data.icon;
        const depth = i % 4; // 0-3 for opacity layering

        return (
          <div
            key={item}
            className="flex flex-col items-center gap-1.5 cursor-default select-none"
            style={{
              transform: `rotate(${rot}deg) translateY(${mt}px)`,
              transition: 'transform 0.25s ease, filter 0.25s ease',
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.transform = `rotate(0deg) translateY(-4px)`;
              (e.currentTarget as HTMLElement).style.filter = `drop-shadow(0 4px 12px rgba(1,162,60,0.3))`;
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.transform = `rotate(${rot}deg) translateY(${mt}px)`;
              (e.currentTarget as HTMLElement).style.filter = 'none';
            }}
          >
            {/* Icon box — the "seal" */}
            <div
              className="rounded-xl flex items-center justify-center flex-shrink-0"
              style={{
                width:  `${boxSize}px`,
                height: `${boxSize}px`,
                background: `rgba(1,162,60,${0.06 + depth * 0.04})`,
                border: `1px solid rgba(1,162,60,${0.14 + depth * 0.07})`,
              }}
            >
              <Icon
                style={{
                  width:  `${Math.round(boxSize * 0.38)}px`,
                  height: `${Math.round(boxSize * 0.38)}px`,
                  color:  '#01a23c',
                  opacity: 0.85 + depth * 0.05,
                }}
              />
            </div>

            {/* Short label beneath */}
            <span
              className="text-center font-semibold leading-tight"
              style={{
                fontSize:      '0.56rem',
                letterSpacing: '0.05em',
                color:         'var(--text-muted)',
                maxWidth:      `${boxSize + 8}px`,
              }}
            >
              {data.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}

/* ────────────────────────────────────────────────────
   Visual 1 — Business Consultation: step flow
──────────────────────────────────────────────────── */
function ConsultationFlow() {
  const steps: { icon: LucideIcon; label: string }[] = [
    { icon: BarChart2,   label: 'Analyze'    },
    { icon: FileText,    label: 'Strategize' },
    { icon: ShieldCheck, label: 'Comply'     },
    { icon: Rocket,      label: 'Launch'     },
  ];
  return (
    <div className="flex items-end gap-0 pt-2">
      {steps.map((step, i) => (
        <div key={step.label} className="flex items-center">
          <div className="flex flex-col items-center gap-2">
            <div
              className="rounded-xl flex items-center justify-center"
              style={{
                width: '44px', height: `${34 + i * 10}px`,
                background: `rgba(1,162,60,${0.08 + i * 0.05})`,
                border: `1px solid rgba(1,162,60,${0.15 + i * 0.08})`,
              }}
            >
              <step.icon className="w-4 h-4" style={{ color: '#01a23c' }} />
            </div>
            <span className="text-[0.56rem] font-bold uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
              {step.label}
            </span>
          </div>
          {i < steps.length - 1 && (
            <div className="relative mx-1.5 flex items-center" style={{ marginBottom: '18px' }}>
              <div className="w-6 h-px" style={{ background: 'rgba(1,162,60,0.25)' }} />
              <span
                className="absolute w-1.5 h-1.5 rounded-full"
                style={{ background: '#01a23c', left: 0, animation: `bizDot ${1.8 + i * 0.4}s ease-in-out ${i * 0.6}s infinite alternate` }}
              />
            </div>
          )}
        </div>
      ))}
      <style>{`@keyframes bizDot { from { transform:translateX(0); opacity:1; } to { transform:translateX(20px); opacity:0.3; } }`}</style>
    </div>
  );
}

/* ─── Visual 2 — IT stack layers ─── */
function TechStack() {
  const layers: { icon: LucideIcon; label: string; w: string }[] = [
    { icon: Bot,     label: 'AI & Automation', w: '100%' },
    { icon: Monitor, label: 'Web & Apps',       w: '80%'  },
    { icon: ShieldCheck, label: 'Security',     w: '62%'  },
    { icon: Cloud,   label: 'Cloud',            w: '46%'  },
  ];
  return (
    <div className="flex flex-col gap-1.5 pt-2">
      {layers.map((l, i) => (
        <div key={l.label}
          className="h-7 rounded-lg flex items-center gap-2 px-3"
          style={{
            width: l.w,
            background: `rgba(1,162,60,${0.07 + i * 0.04})`,
            border: `1px solid rgba(1,162,60,${0.12 + i * 0.05})`,
            animation: `layerPulse ${3 + i}s ease-in-out ${i * 0.5}s infinite alternate`,
          }}
        >
          <l.icon className="w-3 h-3 flex-shrink-0" style={{ color: '#01a23c' }} />
          <span className="text-[0.56rem] font-bold uppercase tracking-wider whitespace-nowrap" style={{ color: 'var(--text-muted)' }}>
            {l.label}
          </span>
        </div>
      ))}
      <style>{`@keyframes layerPulse { from { opacity:0.7; } to { opacity:1; border-color:rgba(1,162,60,0.45); } }`}</style>
    </div>
  );
}

/* ─── Visual 3 — Industry mosaic ─── */
function IndustryMosaic() {
  const industries: { icon: LucideIcon; label: string }[] = [
    { icon: Pill,        label: 'Pharma'    },
    { icon: Heart,       label: 'Wellness'  },
    { icon: Sparkles,    label: 'Skincare'  },
    { icon: Stethoscope, label: 'Medical'   },
    { icon: Factory,     label: 'Mfg'       },
    { icon: Hammer,      label: 'Construct' },
  ];
  return (
    <div className="grid grid-cols-3 gap-2 pt-2 w-fit">
      {industries.map((ind, i) => (
        <div key={ind.label}
          className="flex flex-col items-center gap-1 p-2 rounded-xl"
          style={{
            background: 'rgba(1,162,60,0.06)',
            border: '1px solid rgba(1,162,60,0.12)',
            width: '62px',
            animation: `iconFloat ${2.5 + i * 0.3}s ease-in-out ${i * 0.4}s infinite alternate`,
          }}
        >
          <ind.icon className="w-4 h-4" style={{ color: '#01a23c' }} />
          <span className="text-[0.5rem] font-bold uppercase tracking-wide text-center" style={{ color: 'var(--text-muted)' }}>
            {ind.label}
          </span>
        </div>
      ))}
      <style>{`@keyframes iconFloat { from { transform:translateY(0); } to { transform:translateY(-3px); border-color:rgba(1,162,60,0.3); } }`}</style>
    </div>
  );
}

/* ─── Visual 4 — Brand funnel ─── */
function BrandFunnel() {
  const stages: { icon: LucideIcon; label: string; pct: number }[] = [
    { icon: Palette,    label: 'Brand Identity',  pct: 100 },
    { icon: Share2,     label: 'Social & Content', pct: 74  },
    { icon: TrendingUp, label: 'Scale & Growth',   pct: 48  },
  ];
  return (
    <div className="flex flex-col items-start gap-1.5 pt-2">
      {stages.map((s, i) => (
        <div key={s.label}
          className="h-7 rounded-lg flex items-center gap-2 px-3"
          style={{
            width: `${s.pct * 1.65}px`,
            background: `rgba(1,162,60,${0.1 + i * 0.06})`,
            border: `1px solid rgba(1,162,60,${0.18 + i * 0.08})`,
            animation: `funnelGlow ${2.8 + i * 0.5}s ease-in-out ${i * 0.7}s infinite alternate`,
          }}
        >
          <s.icon className="w-3.5 h-3.5 flex-shrink-0" style={{ color: '#01a23c' }} />
          <span className="text-[0.56rem] font-bold uppercase tracking-wider whitespace-nowrap" style={{ color: 'var(--text-muted)' }}>
            {s.label}
          </span>
        </div>
      ))}
      <style>{`@keyframes funnelGlow { from { opacity:0.7; } to { opacity:1; box-shadow:0 0 10px rgba(1,162,60,0.12); } }`}</style>
    </div>
  );
}

const VISUALS = [ConsultationFlow, TechStack, IndustryMosaic, BrandFunnel];

/* ────────────────────────────────────────────────────
   Main
──────────────────────────────────────────────────── */
export default function BusinessSolutions() {
  const sectionRef = useRef<HTMLElement>(null);
  const rowRefs    = useRef<(HTMLDivElement | null)[]>([]);
  const ctaRef     = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      rowRefs.current.forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(el,
          { x: -50, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.9, delay: i * 0.12, ease: 'power3.out',
            scrollTrigger: { trigger: sectionRef.current, start: 'top 65%', toggleActions: 'play none none none' } }
        );
      });
      if (ctaRef.current) {
        gsap.fromTo(ctaRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
            scrollTrigger: { trigger: ctaRef.current, start: 'top 85%', toggleActions: 'play none none none' } }
        );
      }
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} id="business-solutions" className="relative py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          eyebrow="Business Solutions"
          title={<><span style={{ color: 'var(--text-primary)' }}>Strategic Consulting </span><span className="text-gradient">&amp; Technology</span></>}
          subtitle={businessSolutions.subtitle}
        />

        <div>
          {cols.map(([title, items], i) => {
            const Visual = VISUALS[i];
            return (
              <div key={title}>
                <div
                  ref={el => { rowRefs.current[i] = el; }}
                  className="grid grid-cols-[56px_1fr] lg:grid-cols-[96px_260px_1fr] gap-x-6 lg:gap-x-12 gap-y-6 py-10 md:py-14 items-start"
                >
                  {/* Large faded number */}
                  <div
                    className="text-4xl md:text-5xl lg:text-6xl font-black font-display leading-none tabular-nums select-none pt-1"
                    style={{ color: 'var(--accent-primary)', opacity: 0.18 }}
                  >
                    {nums[i]}
                  </div>

                  {/* Title + mini process visual */}
                  <div className="lg:border-r lg:pr-10" style={{ borderColor: 'var(--border-subtle)' }}>
                    <h3 className="text-xl md:text-2xl font-bold font-display tracking-tight mb-4" style={{ color: 'var(--text-primary)' }}>
                      {title}
                    </h3>
                    <Visual />
                  </div>

                  {/* ── Icon seal cloud (replaces text capsules) ── */}
                  <div className="col-start-2 lg:col-start-3">
                    <ServiceCloud items={items} />
                  </div>
                </div>

                {i < cols.length - 1 && (
                  <div className="w-full h-px" style={{ background: 'var(--border-subtle)' }} />
                )}
              </div>
            );
          })}
        </div>

        {/* CTA strip */}
        <div
          ref={ctaRef}
          className="mt-16 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 px-8 py-10 rounded-2xl"
          style={{ background: 'var(--glass-bg)', border: '1px solid var(--border-card)' }}
        >
          <div>
            <h3 className="text-xl md:text-2xl font-bold font-display tracking-tight mb-1" style={{ color: 'var(--text-primary)' }}>
              Ready to build your strategy?
            </h3>
            <p className="text-base" style={{ color: 'var(--text-muted)' }}>
              Book a free consultation and get a custom roadmap in 48 hours.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-base text-black bg-teal-500 hover:bg-teal-400 transition-all duration-200 hover:scale-105 flex-shrink-0"
          >
            Book a Consultation <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
