import { useEffect, useRef } from 'react';
import { Globe, Shield, Cloud, Monitor } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { itDigital } from '../data/content';
import SectionHeader from './SectionHeader';

gsap.registerPlugin(ScrollTrigger);

/* ── geometry ──────────────────────────────────────────── */
const VW = 1000, VH = 140;
const NODE_Y = 70;
const NODE_X = [110, 370, 630, 890];
const TRACE_D = `M ${NODE_X[0]},${NODE_Y} L ${NODE_X[3]},${NODE_Y}`;

/* ── content ───────────────────────────────────────────── */
const SERVICES = [
  { num: '01', Icon: Globe,   title: 'Branding & Marketing',   items: itDigital.services[0].items },
  { num: '02', Icon: Shield,  title: 'Cybersecurity',          items: itDigital.services[1].items },
  { num: '03', Icon: Cloud,   title: 'Cloud & Infrastructure', items: itDigital.services[2].items },
  { num: '04', Icon: Monitor, title: 'Hardware & Devices',     items: itDigital.services[3].items },
];

const STATS = [
  { end: 500, suffix: '+', label: 'Clients Served' },
  { end: 10,  suffix: '+', label: 'Years Expertise' },
  { end: 3,   suffix: '',  label: 'Continents' },
  { end: 98,  suffix: '%', label: 'Satisfaction' },
];

const COL_SPAN = [
  'col-span-12 md:col-span-7',
  'col-span-12 md:col-span-5',
  'col-span-12 md:col-span-5',
  'col-span-12 md:col-span-7',
];

/* ── packet delays ─────────────────────────────────────── */
const PACKET_DELAYS = [0, 1.1, 2.2];

export default function ItDigital() {
  const sectionRef   = useRef<HTMLElement>(null);
  const traceRef     = useRef<SVGPathElement>(null);
  const nodeRefs     = useRef<(SVGGElement | null)[]>([]);
  const labelRefs    = useRef<(HTMLDivElement | null)[]>([]);
  const liveRef      = useRef<SVGGElement>(null);   /* packets + pulse rings */
  const blockRefs    = useRef<(HTMLDivElement | null)[]>([]);
  const counterEls   = useRef<(HTMLSpanElement | null)[]>([]);
  const statContRef  = useRef<HTMLDivElement>(null);
  const descRef0     = useRef<HTMLDivElement>(null);
  const descRef1     = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cleanups: (() => void)[] = [];

    const ctx = gsap.context(() => {

      /* ─ initial hidden states ─ */
      const trace = traceRef.current;
      if (trace) {
        const len = trace.getTotalLength();
        gsap.set(trace, { strokeDasharray: len, strokeDashoffset: len });
      }
      NODE_X.forEach((x, i) => {
        const el = nodeRefs.current[i];
        if (el) gsap.set(el, { svgOrigin: `${x} ${NODE_Y}`, scale: 0 });
      });
      gsap.set(labelRefs.current, { opacity: 0, y: 10 });
      gsap.set(liveRef.current, { opacity: 0 });
      gsap.set(blockRefs.current, { opacity: 0, y: 32 });

      /* ─ 1. Circuit trace scrub → nodes pop → labels appear ─ */
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 62%',
          end:   'center 58%',
          scrub: 0.9,
        },
      });
      if (trace) tl.to(trace, { strokeDashoffset: 0, ease: 'none', duration: 4 }, 0);
      NODE_X.forEach((_, i) => {
        const at      = (i / (NODE_X.length - 1)) * 4;
        const nodeEl  = nodeRefs.current[i];
        const labelEl = labelRefs.current[i];
        if (nodeEl)  tl.to(nodeEl,  { scale: 1, ease: 'back.out(2.2)', duration: 0.28 }, at);
        if (labelEl) tl.to(labelEl, { opacity: 1, y: 0, duration: 0.28 }, at + 0.14);
      });

      /* ─ 2. After trace is complete: reveal live-group (packets + pulses) ─ */
      ScrollTrigger.create({
        trigger:     sectionRef.current,
        start:       'center 58%',
        onEnter:     () => { if (liveRef.current) gsap.to(liveRef.current,  { opacity: 1, duration: 0.7 }); },
        onLeaveBack: () => { if (liveRef.current) gsap.set(liveRef.current, { opacity: 0 }); },
      });

      /* ─ 3. Stats counters ─ */
      STATS.forEach((stat, i) => {
        const el = counterEls.current[i];
        if (!el) return;
        const proxy = { val: 0 };
        gsap.to(proxy, {
          val:       stat.end,
          duration:  1.8,
          ease:      'power2.out',
          onUpdate:  () => { el.textContent = Math.round(proxy.val).toString(); },
          scrollTrigger: {
            trigger:       statContRef.current,
            start:         'top 78%',
            toggleActions: 'play none none none',
          },
        });
      });

      /* ─ 4. Bento hover tilt (GSAP 3D) ─ */
      blockRefs.current.forEach(card => {
        if (!card) return;
        const onMove = (e: MouseEvent) => {
          const r = card.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width  - 0.5;
          const y = (e.clientY - r.top)  / r.height - 0.5;
          gsap.to(card, {
            rotateX:           -y * 10,
            rotateY:            x * 10,
            scale:              1.028,
            transformPerspective: 900,
            duration:           0.3,
            ease:               'power2.out',
            overwrite:          'auto',
          });
        };
        const onLeave = () => {
          gsap.to(card, {
            rotateX: 0, rotateY: 0, scale: 1,
            duration: 0.55, ease: 'power2.out', overwrite: 'auto',
          });
        };
        card.addEventListener('mousemove', onMove);
        card.addEventListener('mouseleave', onLeave);
        cleanups.push(() => {
          card.removeEventListener('mousemove', onMove);
          card.removeEventListener('mouseleave', onLeave);
        });
      });

      /* ─ 5. Bento stagger ─ */
      const firstBlock = blockRefs.current[0];
      if (firstBlock) {
        gsap.to(blockRefs.current, {
          opacity: 1, y: 0, stagger: 0.1, duration: 0.65, ease: 'power3.out',
          scrollTrigger: { trigger: firstBlock, start: 'top 80%', toggleActions: 'play none none none' },
        });
      }

      /* ─ 6. Description panels ─ */
      [descRef0.current, descRef1.current].forEach((el, i) => {
        if (!el) return;
        gsap.fromTo(el,
          { x: i === 0 ? -44 : 44, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.8, ease: 'power3.out',
            scrollTrigger: { trigger: el, start: 'top 82%', toggleActions: 'play none none none' } }
        );
      });

    }, sectionRef);

    return () => { ctx.revert(); cleanups.forEach(fn => fn()); };
  }, []);

  return (
    <section ref={sectionRef} id="it-digital" className="relative py-24 px-4 sm:px-6 lg:px-8 overflow-hidden">

      {/* ambient bloom */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden>
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
          style={{ width:'900px', height:'700px', background:'radial-gradient(ellipse, rgba(74,222,128,0.042) 0%, transparent 66%)' }}
        />
      </div>
      <div className="absolute inset-0 grid-pattern pointer-events-none" style={{ opacity:0.08 }} aria-hidden/>

      <div className="max-w-6xl mx-auto relative z-10">
        <SectionHeader
          eyebrow="IT & Digital Services"
          accent="teal"
          title={<><span style={{ color:'var(--text-primary)' }}>End-to-End </span><span className="text-gradient">Digital Transformation</span></>}
          subtitle={itDigital.subtitle}
        />

        {/* ── Stats strip with GSAP counters ──────────────────── */}
        <div ref={statContRef} className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {STATS.map((s, i) => (
            <div key={i} className="text-center group">
              <div className="font-display font-extrabold leading-none mb-1"
                style={{ fontSize:'clamp(2.2rem, 5vw, 3.2rem)' }}>
                <span
                  className="text-gradient"
                  ref={el => { counterEls.current[i] = el; }}
                >
                  0
                </span>
                <span className="text-gradient">{s.suffix}</span>
              </div>
              <div className="text-xs font-mono tracking-widest uppercase"
                style={{ color:'var(--text-muted)', letterSpacing:'0.25em' }}>
                {s.label}
              </div>
            </div>
          ))}
        </div>

        {/* ── PCB circuit trace ───────────────────────────────── */}
        <div className="hidden sm:block mb-16">
          <div className="relative w-full" style={{ aspectRatio:`${VW}/${VH}` }}>

            <svg
              className="absolute inset-0 w-full h-full"
              viewBox={`0 0 ${VW} ${VH}`}
              preserveAspectRatio="none"
              style={{ overflow:'visible' }}
            >
              <defs>
                <filter id="idt-glow" x="-40%" y="-40%" width="180%" height="180%">
                  <feGaussianBlur stdDeviation="4" result="b"/>
                  <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
                </filter>
                <filter id="idt-pkt" x="-100%" y="-100%" width="300%" height="300%">
                  <feGaussianBlur stdDeviation="2.5" result="b"/>
                  <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
                </filter>
              </defs>

              {/* Faint background guide rail */}
              <line x1={NODE_X[0]} y1={NODE_Y} x2={NODE_X[3]} y2={NODE_Y}
                stroke="#4ade80" strokeOpacity="0.07" strokeWidth="2"/>

              {/* Animated circuit trace */}
              <path
                ref={traceRef}
                id="idt-trace"
                d={TRACE_D}
                stroke="#4ade80"
                strokeWidth="2"
                fill="none"
                filter="url(#idt-glow)"
                strokeLinecap="square"
              />

              {/* Tick marks + square junction caps below each node */}
              {NODE_X.map((x, i) => (
                <g key={`tick-${i}`}>
                  <line x1={x} y1={NODE_Y + 13} x2={x} y2={NODE_Y + 40}
                    stroke="#4ade80" strokeOpacity="0.22" strokeWidth="1.5"/>
                  <rect x={x - 4} y={NODE_Y + 37} width={8} height={8}
                    fill="none" stroke="#4ade80" strokeWidth="1" strokeOpacity="0.2" rx="1"/>
                </g>
              ))}

              {/* Static nodes — drawn by GSAP scale */}
              {NODE_X.map((x, i) => (
                <g key={`node-${i}`} ref={el => { nodeRefs.current[i] = el; }}>
                  <circle cx={x} cy={NODE_Y} r="28" fill="#4ade80" opacity="0.055"/>
                  <circle cx={x} cy={NODE_Y} r="18" fill="none"
                    stroke="#4ade80" strokeWidth="1" strokeOpacity="0.2" strokeDasharray="3 7"/>
                  <circle cx={x} cy={NODE_Y} r="11" fill="#0a0a0a" stroke="#4ade80" strokeWidth="2.2"/>
                  <circle cx={x} cy={NODE_Y} r="3.5" fill="#4ade80"/>
                </g>
              ))}

              {/* ── Live group: appears after trace completes ── */}
              <g ref={liveRef}>

                {/* Data packets travelling the trace */}
                {PACKET_DELAYS.map((delay, i) => (
                  <circle key={`pkt-${i}`} r="4" fill="#4ade80" filter="url(#idt-pkt)">
                    {/* @ts-ignore — SMIL animateMotion */}
                    <animateMotion
                      dur="3s"
                      begin={`${delay}s`}
                      repeatCount="indefinite"
                      path={TRACE_D}
                    />
                    <animate
                      attributeName="opacity"
                      values="0;0.9;0.9;0"
                      keyTimes="0;0.05;0.88;1"
                      dur="3s"
                      begin={`${delay}s`}
                      repeatCount="indefinite"
                    />
                  </circle>
                ))}

                {/* Node pulse rings — expand and fade outward */}
                {NODE_X.map((x, i) => (
                  <g key={`pulse-${i}`} transform={`translate(${x}, ${NODE_Y})`}>
                    <circle r="11" fill="none" stroke="#4ade80" strokeWidth="1.5">
                      <animateTransform
                        attributeName="transform"
                        type="scale"
                        from="1"
                        to="3.2"
                        dur="2.6s"
                        begin={`${i * 0.55}s`}
                        repeatCount="indefinite"
                      />
                      <animate
                        attributeName="stroke-opacity"
                        values="0.5;0"
                        dur="2.6s"
                        begin={`${i * 0.55}s`}
                        repeatCount="indefinite"
                      />
                    </circle>
                  </g>
                ))}

              </g>
            </svg>

            {/* Node labels above each dot */}
            {NODE_X.map((x, i) => (
              <div
                key={`lbl-${i}`}
                ref={el => { labelRefs.current[i] = el; }}
                className="absolute pointer-events-none text-center"
                style={{
                  left:      `${(x / VW) * 100}%`,
                  top:       `${(NODE_Y / VH) * 100}%`,
                  transform: 'translate(-50%, calc(-100% - 24px))',
                  whiteSpace:'nowrap',
                }}
              >
                <span className="font-mono font-bold block"
                  style={{ fontSize:'0.55rem', letterSpacing:'0.46em', color:'var(--accent-primary)', textTransform:'uppercase' }}>
                  {SERVICES[i].num}
                </span>
                <span className="font-display font-bold"
                  style={{ fontSize:'clamp(0.58rem, 1.05vw, 0.82rem)', color:'var(--text-secondary)' }}>
                  {SERVICES[i].title}
                </span>
              </div>
            ))}

            {/* Edge decorations */}
            <div className="absolute left-0 bottom-0 font-mono font-bold text-[0.44rem] tracking-[0.46em] uppercase"
              style={{ color:'var(--accent-primary)', opacity:0.2 }}>
              INPUT
            </div>
            <div className="absolute right-0 bottom-0 font-mono font-bold text-[0.44rem] tracking-[0.46em] uppercase"
              style={{ color:'var(--accent-primary)', opacity:0.2 }}>
              OUTPUT →
            </div>
          </div>
        </div>

        {/* ── Asymmetric bento grid ───────────────────────────── */}
        <div className="grid grid-cols-12 gap-4 mb-20">
          {SERVICES.map((s, i) => (
            <div
              key={s.num}
              ref={el => { blockRefs.current[i] = el; }}
              className={`${COL_SPAN[i]} relative glass-card rounded-2xl p-6 md:p-8 overflow-hidden`}
              style={{ transformStyle:'preserve-3d' }}
            >
              {/* Ghost number */}
              <span
                className="absolute -bottom-2 -right-1 font-display font-extrabold leading-none select-none pointer-events-none"
                aria-hidden
                style={{ fontSize:'7rem', color:'var(--accent-primary)', opacity:0.048 }}
              >
                {s.num}
              </span>

              {/* Top-right active indicator */}
              <div className="absolute top-4 right-4 flex items-center gap-1.5" aria-hidden>
                <span className="w-1.5 h-1.5 rounded-full pulse-ring"
                  style={{ background:'var(--accent-primary)', display:'block' }}/>
                <span className="font-mono text-[0.45rem] tracking-widest uppercase"
                  style={{ color:'var(--accent-primary)', opacity:0.5 }}>
                  active
                </span>
              </div>

              {/* Card header */}
              <div className="flex items-start gap-4 mb-5 relative z-10">
                <div
                  className="flex-shrink-0 w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background:'var(--icon-bg)', border:'1px solid var(--border-card)' }}
                >
                  <s.Icon className="w-5 h-5 accent-teal"/>
                </div>
                <div>
                  <span className="font-mono font-bold block mb-0.5"
                    style={{ fontSize:'0.56rem', letterSpacing:'0.46em', color:'var(--accent-primary)', textTransform:'uppercase' }}>
                    {s.num}
                  </span>
                  <h3 className="font-display font-bold text-lg md:text-xl leading-tight"
                    style={{ color:'var(--text-primary)' }}>
                    {s.title}
                  </h3>
                </div>
              </div>

              {/* Service tags */}
              <div className="flex flex-wrap gap-2 relative z-10">
                {s.items.map(item => (
                  <span key={item} className="text-xs px-3 py-1.5 rounded-full"
                    style={{ background:'var(--tag-bg)', border:'1px solid var(--tag-border)', color:'var(--tag-text)' }}>
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* ── Editorial descriptions ──────────────────────────── */}
        <div className="grid md:grid-cols-2 gap-10 md:gap-16">

          <div ref={descRef0}>
            <div className="flex items-center gap-3 mb-7">
              <div className="w-[3px] h-8 rounded-full flex-shrink-0"
                style={{ background:'var(--accent-primary)' }}/>
              <h3 className="text-xl md:text-2xl font-bold font-display text-gradient tracking-tight">
                Branding &amp; Marketing
              </h3>
            </div>
            <div className="space-y-6">
              {itDigital.brandingDescription.split('\n\n').filter(Boolean).map((para, pi) => {
                const [heading, ...rest] = para.split('\n');
                return (
                  <div key={pi} className="pl-4" style={{ borderLeft:'2px solid var(--border-subtle)' }}>
                    <p className="font-semibold text-sm mb-1.5" style={{ color:'var(--text-primary)' }}>{heading}</p>
                    {rest.map((line, li) => (
                      <p key={li} className="text-sm leading-relaxed" style={{ color:'var(--text-muted)' }}>{line}</p>
                    ))}
                  </div>
                );
              })}
            </div>
          </div>

          <div ref={descRef1}>
            <div className="flex items-center gap-3 mb-7">
              <div className="w-[3px] h-8 rounded-full flex-shrink-0"
                style={{ background:'var(--accent-primary)' }}/>
              <h3 className="text-xl md:text-2xl font-bold font-display text-gradient tracking-tight">
                IT Infrastructure
              </h3>
            </div>
            <div className="space-y-6">
              {itDigital.itDescription.split('\n\n').filter(Boolean).map((para, pi) => {
                const [heading, ...rest] = para.split('\n');
                return (
                  <div key={pi} className="pl-4" style={{ borderLeft:'2px solid var(--border-subtle)' }}>
                    <p className="font-semibold text-sm mb-1.5" style={{ color:'var(--text-primary)' }}>{heading}</p>
                    {rest.map((line, li) => (
                      <p key={li} className="text-sm leading-relaxed" style={{ color:'var(--text-muted)' }}>{line}</p>
                    ))}
                  </div>
                );
              })}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
