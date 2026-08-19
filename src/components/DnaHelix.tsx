interface DnaHelixProps {
  className?: string;
  rungs?: number;
}

// Rung endpoints precomputed for the double-helix curve
const rungData = [
  { y: 15, x1: 50, x2: 110 },
  { y: 30, x1: 38, x2: 122 },
  { y: 45, x1: 50, x2: 110 },
  { y: 75, x1: 50, x2: 110 },
  { y: 90, x1: 38, x2: 122 },
  { y: 105, x1: 50, x2: 110 },
  { y: 135, x1: 50, x2: 110 },
  { y: 150, x1: 38, x2: 122 },
  { y: 165, x1: 50, x2: 110 },
  { y: 195, x1: 50, x2: 110 },
  { y: 210, x1: 38, x2: 122 },
  { y: 225, x1: 50, x2: 110 },
  { y: 255, x1: 50, x2: 110 },
  { y: 270, x1: 38, x2: 122 },
  { y: 285, x1: 50, x2: 110 },
];

export default function DnaHelix({ className = '', rungs = 15 }: DnaHelixProps) {
  return (
    <svg viewBox="0 0 160 320" fill="none" className={`dna-float ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id="strandA" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2dd4bf" />
          <stop offset="100%" stopColor="#38bdf8" />
        </linearGradient>
        <linearGradient id="strandB" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#2dd4bf" />
        </linearGradient>
      </defs>

      {/* Rungs (base pairs) */}
      {rungData.slice(0, rungs).map((r, i) => (
        <line
          key={r.y}
          x1={r.x1}
          y1={r.y}
          x2={r.x2}
          y2={r.y}
          stroke="#5eead4"
          strokeWidth="2.5"
          strokeLinecap="round"
          className="dna-rung"
          style={{ animationDelay: `${i * 0.2}s` }}
        />
      ))}

      {/* Strand A */}
      <path
        d="M80 0 C40 40, 120 80, 80 120 S40 200, 80 240 S120 300, 80 320"
        stroke="url(#strandA)"
        strokeWidth="4"
        strokeLinecap="round"
        style={{ filter: 'drop-shadow(0 0 4px rgba(45,212,191,0.5))' }}
      />
      {/* Strand B */}
      <path
        d="M80 0 C120 40, 40 80, 80 120 S120 200, 80 240 S40 300, 80 320"
        stroke="url(#strandB)"
        strokeWidth="4"
        strokeLinecap="round"
        style={{ filter: 'drop-shadow(0 0 4px rgba(56,189,248,0.5))' }}
      />
    </svg>
  );
}
