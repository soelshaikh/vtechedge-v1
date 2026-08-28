import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeader from './SectionHeader';
import { Rocket, FlaskConical, Bot, Globe, Brain, Award } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const MILESTONES = [
  { year: '2015', icon: Rocket,       tag: 'Founded',   title: 'Founded in Canada',    text: 'A boutique consultancy born with a vision for regulated industries.' },
  { year: '2017', icon: FlaskConical, tag: 'Pharma',    title: 'Pharma & Healthcare',  text: 'First pharmacy & clinic clients — compliance-first consulting.' },
  { year: '2019', icon: Bot,          tag: 'AIBots',    title: 'AIBots Launch',        text: 'AIBots automate inventory, scheduling and production.' },
  { year: '2021', icon: Globe,        tag: 'Global',    title: 'Global Expansion',     text: 'Serving clients across 3 continents with eCommerce programs.' },
  { year: '2023', icon: Brain,        tag: 'Gen AI',    title: 'Gen AI Platform',      text: 'Google Cloud Gen AI integrations and patient analytics.' },
  { year: '2025', icon: Award,        tag: '10 Years',  title: 'Decade of Excellence', text: '500+ projects, 98% satisfaction — a new era of health-tech.' },
];

/* SVG viewBox */
const VW = 1000, VH = 300;

/* Dot positions — upward-sloping growth chart */
const DOTS = [
  { x:  90, y: 255 },
  { x: 256, y: 210 },
  { x: 422, y: 165 },
  { x: 588, y: 118 },
  { x: 754, y:  76 },
  { x: 910, y:  38 },
];

function buildCurve(pts: { x: number; y: number }[]) {
  let d = `M ${pts[0].x},${pts[0].y}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const mx = (pts[i].x + pts[i + 1].x) / 2;
    d += ` C ${mx},${pts[i].y} ${mx},${pts[i + 1].y} ${pts[i + 1].x},${pts[i + 1].y}`;
  }
  return d;
}

const CURVE = buildCurve(DOTS);
const FILL  = `${CURVE} L ${DOTS[DOTS.length - 1].x},${VH} L ${DOTS[0].x},${VH} Z`;

export default function Timeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const pathRef    = useRef<SVGPathElement>(null);
  const fillRef    = useRef<SVGPathElement>(null);
  const dotRefs    = useRef<(SVGCircleElement | null)[]>([]);
  const yearRefs   = useRef<(HTMLDivElement | null)[]>([]);
  const tagRefs    = useRef<(HTMLDivElement | null)[]>([]);
  const rowRefs    = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const path = pathRef.current;
      if (!path) return;
      const len = path.getTotalLength();

      /* initial states */
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      gsap.set(fillRef.current, { opacity: 0 });
      dotRefs.current.forEach(d => d && gsap.set(d, { attr: { r: 0 } }));
      gsap.set([...yearRefs.current, ...tagRefs.current], { opacity: 0 });
      gsap.set(rowRefs.current, { opacity: 0, y: 18 });

      /* master scrub timeline — line draws as you scroll */
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 58%',
          end:   'bottom 72%',
          scrub: 1,
        },
      });

      tl.to(path, { strokeDashoffset: 0, ease: 'none', duration: 5 }, 0);
      tl.to(fillRef.current, { opacity: 1, ease: 'power1.in', duration: 5 }, 0.4);

      DOTS.forEach((_, i) => {
        const at = (i / (DOTS.length - 1)) * 5;
        tl.to(dotRefs.current[i],  { attr: { r: 11 }, ease: 'back.out(2.5)', duration: 0.25 }, at);
        tl.to(yearRefs.current[i], { opacity: 1, duration: 0.3 }, at + 0.1);
        tl.to(tagRefs.current[i],  { opacity: 1, duration: 0.3 }, at + 0.18);
      });

      /* detail strip below — stagger after graph loads */
      gsap.to(rowRefs.current, {
        opacity: 1, y: 0, stagger: 0.07, duration: 0.55, ease: 'power2.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 48%', toggleActions: 'play none none none' },
      });
    }, sectionRef);
    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">

      {/* ambient bloom */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ width:'700px', height:'700px', background:'radial-gradient(circle, rgba(74,222,128,0.055) 0%, transparent 65%)' }}/>
      </div>
      <div className="absolute inset-0 grid-pattern pointer-events-none" style={{ opacity:0.09 }} aria-hidden/>

      <div className="max-w-5xl mx-auto relative z-10">
        <SectionHeader
          eyebrow="Our Journey"
          accent="teal"
          title={<><span style={{ color:'var(--text-primary)' }}>10 Years of </span><span className="text-gradient">Growth</span></>}
          subtitle="From a boutique consultancy to a global health-tech partner — the milestones that shaped us."
        />

        {/* ── Desktop graph ── */}
        <div className="hidden sm:block">

          {/* Aspect-ratio container = SVG fills perfectly, so pt% = CSS% */}
          <div className="relative w-full" style={{ aspectRatio: `${VW} / ${VH}` }}>
            <svg
              className="absolute inset-0 w-full h-full"
              viewBox={`0 0 ${VW} ${VH}`}
              preserveAspectRatio="none"
              style={{ overflow:'visible' }}
            >
              <defs>
                <linearGradient id="tl-area" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%"   stopColor="#4ade80" stopOpacity="0.16"/>
                  <stop offset="100%" stopColor="#4ade80" stopOpacity="0"/>
                </linearGradient>
                <filter id="tl-glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3.5" result="b"/>
                  <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
                </filter>
              </defs>

              {/* x-axis baseline */}
              <line x1="60" y1={VH} x2={VW - 10} y2={VH} stroke="#4ade80" strokeOpacity="0.12" strokeWidth="1"/>
              {/* y-axis */}
              <line x1="60" y1="0" x2="60" y2={VH} stroke="#4ade80" strokeOpacity="0.08" strokeWidth="1"/>

              {/* Horizontal grid rules at each milestone y */}
              {DOTS.map((pt, i) => (
                <line key={i} x1="60" y1={pt.y} x2={VW - 10} y2={pt.y}
                  stroke="#4ade80" strokeOpacity="0.05" strokeDasharray="6,18" strokeWidth="1"/>
              ))}

              {/* Tick marks on x-axis */}
              {DOTS.map((pt, i) => (
                <line key={`tk-${i}`} x1={pt.x} y1={VH} x2={pt.x} y2={VH + 8}
                  stroke="#4ade80" strokeOpacity="0.3" strokeWidth="1.5"/>
              ))}

              {/* Fill area */}
              <path ref={fillRef} d={FILL} fill="url(#tl-area)"/>

              {/* Growth curve */}
              <path
                ref={pathRef}
                d={CURVE}
                stroke="#4ade80"
                strokeWidth="2.5"
                fill="none"
                strokeLinecap="round"
                filter="url(#tl-glow)"
              />

              {/* Outer glow rings (static, always visible) */}
              {DOTS.map((pt, i) => (
                <circle key={`ring-${i}`} cx={pt.x} cy={pt.y} r="20" fill="#4ade80" opacity="0.06"/>
              ))}

              {/* Dots — GSAP animates r from 0 → 11 */}
              {DOTS.map((pt, i) => (
                <circle
                  key={`dot-${i}`}
                  ref={el => { dotRefs.current[i] = el; }}
                  cx={pt.x} cy={pt.y} r="0"
                  fill="#080808"
                  stroke="#4ade80"
                  strokeWidth="2.5"
                />
              ))}
            </svg>

            {/* HTML labels positioned at each dot (% maps 1:1 with SVG coords) */}
            {DOTS.map((pt, i) => (
              <div
                key={i}
                className="absolute pointer-events-none"
                style={{ left:`${(pt.x / VW) * 100}%`, top:`${(pt.y / VH) * 100}%` }}
              >
                {/* Year — below dot */}
                <div
                  ref={el => { yearRefs.current[i] = el; }}
                  className="absolute"
                  style={{ transform:'translate(-50%, 20px)', whiteSpace:'nowrap' }}
                >
                  <span className="font-mono font-extrabold"
                    style={{ fontSize:'clamp(0.75rem, 1.4vw, 1rem)', letterSpacing:'0.1em', color:'var(--accent-primary)' }}>
                    {MILESTONES[i].year}
                  </span>
                </div>

                {/* Tag — above dot */}
                <div
                  ref={el => { tagRefs.current[i] = el; }}
                  className="absolute"
                  style={{ transform:'translate(-50%, calc(-100% - 16px))', whiteSpace:'nowrap' }}
                >
                  <span className="font-display font-bold"
                    style={{ fontSize:'clamp(0.6rem, 1.1vw, 0.82rem)', color:'var(--text-secondary)', letterSpacing:'0.02em' }}>
                    {MILESTONES[i].tag}
                  </span>
                </div>
              </div>
            ))}

            {/* Graph label */}
            <div className="absolute left-0 top-0 font-mono font-bold text-[0.48rem] tracking-[0.45em] uppercase"
              style={{ color:'var(--accent-primary)', opacity:0.22, writingMode:'vertical-rl', transform:'rotate(180deg)', paddingBottom:'8px' }}>
              GROWTH
            </div>
            <div className="absolute right-0 bottom-0 font-mono font-bold text-[0.48rem] tracking-[0.45em] uppercase"
              style={{ color:'var(--accent-primary)', opacity:0.22, transform:'translateY(28px)' }}>
              2015 → 2025
            </div>
          </div>

          {/* ── Detail strip ── */}
          <div className="grid grid-cols-6 mt-10 pt-5" style={{ borderTop:'1px solid var(--border-subtle)' }}>
            {MILESTONES.map((m, i) => (
              <div
                key={m.year}
                ref={el => { rowRefs.current[i] = el; }}
                className="text-center px-1"
              >
                <div className="flex justify-center mb-2">
                  <div className="w-7 h-7 rounded-full flex items-center justify-center" style={{ background:'var(--icon-bg)' }}>
                    <m.icon className="w-3.5 h-3.5 accent-teal"/>
                  </div>
                </div>
                <h4 className="font-display font-bold leading-tight"
                  style={{ fontSize:'clamp(0.6rem, 1vw, 0.78rem)', color:'var(--text-primary)' }}>
                  {m.title}
                </h4>
                <p className="mt-1 leading-relaxed"
                  style={{ fontSize:'clamp(0.52rem, 0.85vw, 0.65rem)', color:'var(--text-muted)' }}>
                  {m.text}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Mobile layout ── */}
        <div className="sm:hidden grid grid-cols-2 gap-5">
          {MILESTONES.map((m) => (
            <div key={m.year} className="flex flex-col gap-1">
              <div className="font-display font-extrabold leading-none"
                style={{ fontSize:'2.2rem', color:'var(--accent-primary)' }}>
                {m.year}
              </div>
              <div className="flex items-center gap-1.5">
                <m.icon className="w-3.5 h-3.5 accent-teal flex-shrink-0"/>
                <span className="font-display font-bold text-sm" style={{ color:'var(--text-primary)' }}>
                  {m.tag}
                </span>
              </div>
              <p className="text-xs leading-relaxed" style={{ color:'var(--text-muted)' }}>
                {m.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
