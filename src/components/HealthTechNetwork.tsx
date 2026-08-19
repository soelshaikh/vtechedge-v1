interface Props {
  className?: string;
}

const CX = 240, CY = 240;

/* Hexagonal outer node positions (radius 155, starting from top) */
const outerNodes = [
  { x: 240, y: 85,  label: 'Healthcare', abbr: 'HC', tx: 240, ty: 57,  ta: 'middle' },
  { x: 374, y: 163, label: 'Pharma',     abbr: 'Rx', tx: 403, ty: 167, ta: 'start'  },
  { x: 374, y: 317, label: 'AI & RPA',   abbr: 'AI', tx: 403, ty: 321, ta: 'start'  },
  { x: 240, y: 395, label: 'eCommerce',  abbr: 'eC', tx: 240, ty: 427, ta: 'middle' },
  { x: 106, y: 317, label: 'IT & Cloud', abbr: 'IT', tx: 77,  ty: 321, ta: 'end'    },
  { x: 106, y: 163, label: 'Startups',   abbr: 'ST', tx: 77,  ty: 167, ta: 'end'    },
] as const;

export default function HealthTechNetwork({ className = '' }: Props) {
  return (
    <div className={`dna-float select-none ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 480 480"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="vteCenter" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--accent-primary)" stopOpacity="1" />
            <stop offset="100%" stopColor="var(--accent-secondary)" stopOpacity="0.85" />
          </radialGradient>
          <radialGradient id="outerHalo" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--accent-primary)" stopOpacity="0.12" />
            <stop offset="100%" stopColor="var(--accent-primary)" stopOpacity="0" />
          </radialGradient>
          <filter id="centerGlow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur in="SourceGraphic" stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Outer decorative ring */}
        <circle
          cx={CX} cy={CY} r="188"
          className="network-outer-ring"
          stroke="var(--accent-primary)"
          strokeWidth="0.5"
          strokeDasharray="7 5"
          fill="none"
        />

        {/* Center-to-outer edges (dashed) */}
        {outerNodes.map((n, i) => (
          <line
            key={`ce-${i}`}
            x1={CX} y1={CY} x2={n.x} y2={n.y}
            className="network-edge"
            strokeWidth="0.9"
            strokeDasharray="4 3"
          />
        ))}

        {/* Hexagonal ring edges */}
        {outerNodes.map((n, i) => {
          const next = outerNodes[(i + 1) % outerNodes.length];
          return (
            <line
              key={`re-${i}`}
              x1={n.x} y1={n.y} x2={next.x} y2={next.y}
              className="network-edge-ring"
              strokeWidth="0.5"
            />
          );
        })}

        {/* Outer nodes */}
        {outerNodes.map((n, i) => (
          <g key={`node-${i}`}>
            {/* Soft halo */}
            <circle cx={n.x} cy={n.y} r="28" className="network-node-bg" />
            {/* Node circle */}
            <circle cx={n.x} cy={n.y} r="18" className="network-node-circle" strokeWidth="1" />
            {/* Abbreviation */}
            <text
              x={n.x} y={n.y + 4}
              textAnchor="middle"
              fontSize="9"
              fontWeight="600"
              letterSpacing="0.5"
              className="network-node-abbr"
              style={{ fontFamily: 'var(--font-mono)' }}
            >
              {n.abbr}
            </text>
            {/* Label */}
            <text
              x={n.tx} y={n.ty}
              textAnchor={n.ta}
              fontSize="11"
              fontWeight="500"
              className="network-node-label"
              style={{ fontFamily: 'var(--font-sans)' }}
            >
              {n.label}
            </text>
          </g>
        ))}

        {/* Center glow halo */}
        <circle cx={CX} cy={CY} r="52" fill="url(#outerHalo)" />
        {/* Center node */}
        <circle cx={CX} cy={CY} r="30" fill="url(#vteCenter)" filter="url(#centerGlow)" />
        {/* Center label */}
        <text
          x={CX} y={CY - 5}
          textAnchor="middle"
          fontSize="7.5"
          fontWeight="700"
          letterSpacing="0.8"
          fill="white"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          VTECH
        </text>
        <text
          x={CX} y={CY + 7}
          textAnchor="middle"
          fontSize="7.5"
          fontWeight="700"
          letterSpacing="0.8"
          fill="white"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          EDGE
        </text>
      </svg>
    </div>
  );
}
