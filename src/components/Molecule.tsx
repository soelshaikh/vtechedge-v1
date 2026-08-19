// Hexagonal molecule structure (e.g., a drug-like ring with functional groups)
const atoms = [
  { x: 120, y: 45, r: 9, color: '#22c55e' },   // top
  { x: 172, y: 72, r: 7, color: '#4ade80' },   // upper right
  { x: 172, y: 128, r: 8, color: '#34d399' },  // lower right
  { x: 120, y: 155, r: 9, color: '#22c55e' },  // bottom
  { x: 68, y: 128, r: 7, color: '#4ade80' },   // lower left
  { x: 68, y: 72, r: 8, color: '#34d399' },    // upper left
  { x: 120, y: 100, r: 10, color: '#fbbf24' }, // center (active site)
];

const bonds = [
  [6, 0], [6, 1], [6, 2], [6, 3], [6, 4], [6, 5],
  [0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0],
];

export default function Molecule({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 200" fill="none" className={className} aria-hidden="true">
      {/* Bonds */}
      {bonds.map(([a, b], i) => (
        <line
          key={i}
          x1={atoms[a].x}
          y1={atoms[a].y}
          x2={atoms[b].x}
          y2={atoms[b].y}
          stroke="#4ade80"
          strokeWidth="2"
          strokeLinecap="round"
          className="bond"
          style={{ animationDelay: `${i * 0.15}s` }}
        />
      ))}
      {/* Atoms */}
      {atoms.map((a, i) => (
        <circle
          key={i}
          cx={a.x}
          cy={a.y}
          r={a.r}
          fill={a.color}
          className="atom"
          style={{
            animationDelay: `${i * 0.2}s`,
            filter: `drop-shadow(0 0 6px ${a.color}66)`,
          }}
        />
      ))}
      {/* Electron orbit hint */}
      <ellipse
        cx="120"
        cy="100"
        rx="52"
        ry="22"
        stroke="#4ade80"
        strokeWidth="1.2"
        strokeDasharray="4 6"
        transform="rotate(-24 120 100)"
        className="bond"
        style={{ animationDelay: '1s' }}
      />
    </svg>
  );
}
