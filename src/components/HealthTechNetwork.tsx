import { useEffect, useRef } from 'react';
import gsap from 'gsap';

interface Props { className?: string }

const CX = 240, CY = 240;

const NODES = [
  { x: 240, y:  80, label: 'Healthcare',   abbr: 'HC', lx: 240, ly:  50, ta: 'middle', delay: 0   },
  { x: 378, y: 160, label: 'Pharma',       abbr: 'Rx', lx: 416, ly: 165, ta: 'start',  delay: 0.1 },
  { x: 378, y: 320, label: 'AI & RPA',     abbr: 'AI', lx: 416, ly: 325, ta: 'start',  delay: 0.2 },
  { x: 240, y: 400, label: 'eCommerce',    abbr: 'eC', lx: 240, ly: 432, ta: 'middle', delay: 0.3 },
  { x: 102, y: 320, label: 'IT & Cloud',   abbr: 'IT', lx:  64, ly: 325, ta: 'end',    delay: 0.4 },
  { x: 102, y: 160, label: 'Startups',     abbr: 'ST', lx:  64, ly: 165, ta: 'end',    delay: 0.5 },
] as const;

const PKT_DURS = [1.6, 2.0, 1.8, 1.6, 2.2, 1.9];

export default function HealthTechNetwork({ className = '' }: Props) {
  const svgRef       = useRef<SVGSVGElement>(null);
  const centerRef    = useRef<SVGGElement>(null);
  const edgeRefs     = useRef<(SVGPathElement | null)[]>([]);
  const nodeRefs     = useRef<(SVGGElement | null)[]>([]);
  const labelRefs    = useRef<(SVGTextElement | null)[]>([]);
  const liveGroupRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* ── initial states ── */
      if (centerRef.current)
        gsap.set(centerRef.current, { svgOrigin: `${CX} ${CY}`, scale: 0 });

      NODES.forEach((n, i) => {
        const el = nodeRefs.current[i];
        if (el) gsap.set(el, { svgOrigin: `${n.x} ${n.y}`, scale: 0 });
      });

      edgeRefs.current.forEach(el => {
        if (!el) return;
        const len = el.getTotalLength();
        gsap.set(el, { strokeDasharray: len, strokeDashoffset: len });
      });

      gsap.set(labelRefs.current, { opacity: 0 });
      gsap.set(liveGroupRef.current, { opacity: 0 });

      /* ── animation sequence ── */
      const tl = gsap.timeline({ delay: 0.4 });

      // 1. Center blooms in
      tl.to(centerRef.current, {
        scale: 1, duration: 0.65, ease: 'back.out(2)',
      });

      // 2. Edges draw outward from center
      edgeRefs.current.forEach((el, i) => {
        if (!el) return;
        tl.to(el, {
          strokeDashoffset: 0, duration: 0.55, ease: 'power2.out',
        }, 0.25 + i * 0.07);
      });

      // 3. Outer nodes pop in
      NODES.forEach((n, i) => {
        const el = nodeRefs.current[i];
        if (!el) return;
        tl.to(el, {
          scale: 1, duration: 0.5, ease: 'back.out(2.5)',
        }, 0.4 + n.delay);
      });

      // 4. Labels fade in
      labelRefs.current.forEach((el, i) => {
        if (!el) return;
        tl.to(el, {
          opacity: 1, duration: 0.4,
        }, 0.7 + NODES[i].delay);
      });

      // 5. Live group (packets + pulse rings) appear
      tl.to(liveGroupRef.current, {
        opacity: 1, duration: 0.5,
      }, 1.4);

    }, svgRef);
    return () => ctx.revert();
  }, []);

  return (
    <div className={`select-none ${className}`} aria-hidden="true">
      <svg
        ref={svgRef}
        viewBox="0 0 480 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="htn-center" cx="50%" cy="50%" r="50%">
            <stop offset="0%"   stopColor="#4ade80" stopOpacity="1"/>
            <stop offset="100%" stopColor="#22c55e" stopOpacity="0.9"/>
          </radialGradient>
          <radialGradient id="htn-nodeFill" cx="50%" cy="50%" r="50%">
            <stop offset="0%"   stopColor="#4ade80" stopOpacity="0.22"/>
            <stop offset="100%" stopColor="#4ade80" stopOpacity="0.06"/>
          </radialGradient>
          <filter id="htn-centerGlow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="htn-nodeGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="3.5" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="htn-pktGlow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="2.5" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
        </defs>

        {/* ── Outer decorative rings ── */}
        <circle cx={CX} cy={CY} r="192" stroke="#4ade80" strokeWidth="0.5"
          strokeDasharray="6 6" fill="none" strokeOpacity="0.12"/>
        <circle cx={CX} cy={CY} r="155" stroke="#4ade80" strokeWidth="0.5"
          strokeDasharray="3 9" fill="none" strokeOpacity="0.08"/>

        {/* ── Hex ring edges (static) ── */}
        {NODES.map((n, i) => {
          const next = NODES[(i + 1) % NODES.length];
          return (
            <line key={`ring-${i}`}
              x1={n.x} y1={n.y} x2={next.x} y2={next.y}
              stroke="#4ade80" strokeWidth="0.6" strokeOpacity="0.14"/>
          );
        })}

        {/* ── Center-to-outer edges (GSAP draws these) ── */}
        {NODES.map((n, i) => (
          <path
            key={`edge-${i}`}
            ref={el => { edgeRefs.current[i] = el; }}
            id={`htn-edge-${i}`}
            d={`M ${CX},${CY} L ${n.x},${n.y}`}
            stroke="#4ade80"
            strokeWidth="1.4"
            strokeOpacity="0.45"
            strokeDasharray="5 4"
          />
        ))}

        {/* ── Outer nodes (GSAP scale-in) ── */}
        {NODES.map((n, i) => (
          <g key={`node-${i}`} ref={el => { nodeRefs.current[i] = el; }}>
            {/* Outer halo */}
            <circle cx={n.x} cy={n.y} r="36" fill="url(#htn-nodeFill)"/>
            {/* Main circle with glow */}
            <circle cx={n.x} cy={n.y} r="23" fill="rgba(6,20,8,0.88)"
              stroke="#4ade80" strokeWidth="1.8" strokeOpacity="0.7"
              filter="url(#htn-nodeGlow)"/>
            {/* Abbreviation */}
            <text x={n.x} y={n.y + 5} textAnchor="middle"
              fontSize="11.5" fontWeight="700" fill="#4ade80"
              letterSpacing="0.8" style={{ fontFamily:'var(--font-mono)' }}>
              {n.abbr}
            </text>
          </g>
        ))}

        {/* ── Node labels (GSAP fade-in) ── */}
        {NODES.map((n, i) => (
          <text
            key={`lbl-${i}`}
            ref={el => { labelRefs.current[i] = el; }}
            x={n.lx} y={n.ly}
            textAnchor={n.ta}
            fontSize="12.5"
            fontWeight="600"
            fill="#e2fbe8"
            style={{ fontFamily:'var(--font-sans)' }}
          >
            {n.label}
          </text>
        ))}

        {/* ── Live group: appears after intro completes ── */}
        <g ref={liveGroupRef}>

          {/* Data packets travelling each edge */}
          {NODES.map((_, i) => (
            <circle key={`pkt-${i}`} r="3.5" fill="#4ade80" filter="url(#htn-pktGlow)">
              {/* @ts-ignore */}
              <animateMotion
                dur={`${PKT_DURS[i]}s`}
                begin={`${i * 0.35}s`}
                repeatCount="indefinite"
                path={`M ${CX},${CY} L ${NODES[i].x},${NODES[i].y}`}
              />
              <animate attributeName="opacity"
                values="0;0.95;0.95;0"
                keyTimes="0;0.06;0.85;1"
                dur={`${PKT_DURS[i]}s`}
                begin={`${i * 0.35}s`}
                repeatCount="indefinite"/>
            </circle>
          ))}

          {/* Pulse rings on outer nodes */}
          {NODES.map((n, i) => (
            <g key={`pulse-${i}`} transform={`translate(${n.x}, ${n.y})`}>
              <circle r="23" fill="none" stroke="#4ade80" strokeWidth="1.5">
                <animateTransform attributeName="transform" type="scale"
                  from="1" to="2.8"
                  dur="2.8s" begin={`${i * 0.48}s`} repeatCount="indefinite"/>
                <animate attributeName="stroke-opacity"
                  values="0.5;0"
                  dur="2.8s" begin={`${i * 0.48}s`} repeatCount="indefinite"/>
              </circle>
            </g>
          ))}

        </g>

        {/* ── Center node (GSAP scale-in, drawn on top) ── */}
        <g ref={centerRef}>
          {/* Large bloom */}
          <circle cx={CX} cy={CY} r="66" fill="#4ade80" opacity="0.06"/>
          <circle cx={CX} cy={CY} r="50" fill="#4ade80" opacity="0.04"/>
          {/* Main center circle */}
          <circle cx={CX} cy={CY} r="38" fill="url(#htn-center)" filter="url(#htn-centerGlow)"/>
          {/* Inner ring */}
          <circle cx={CX} cy={CY} r="38" fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth="1"/>
          {/* Center text */}
          <text x={CX} y={CY - 6} textAnchor="middle"
            fontSize="9" fontWeight="800" fill="#000814"
            letterSpacing="1.5" style={{ fontFamily:'var(--font-display)' }}>
            VTECH
          </text>
          <text x={CX} y={CY + 8} textAnchor="middle"
            fontSize="9" fontWeight="800" fill="#000814"
            letterSpacing="1.5" style={{ fontFamily:'var(--font-display)' }}>
            EDGE
          </text>
        </g>

      </svg>
    </div>
  );
}
