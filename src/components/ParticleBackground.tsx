import { useTheme } from '../context/ThemeContext';

export default function ParticleBackground() {
  const { theme } = useTheme();
  const isLight = theme === 'light';

  return (
    <div className="canvas-bg">
      {/* Orb 1 — top-left teal */}
      <div
        className="particle-orb"
        style={{
          top: '3%',
          left: '12%',
          width: '520px',
          height: '520px',
          background: `radial-gradient(circle, rgba(13,148,136,${isLight ? '0.07' : '0.1'}) 0%, transparent 68%)`,
          filter: 'blur(72px)',
          animation: 'orbFloat 11s ease-in-out infinite',
          animationDelay: '0s',
        }}
      />
      {/* Orb 2 — bottom-right blue */}
      <div
        className="particle-orb"
        style={{
          bottom: '8%',
          right: '8%',
          width: '420px',
          height: '420px',
          background: `radial-gradient(circle, rgba(2,132,199,${isLight ? '0.05' : '0.08'}) 0%, transparent 68%)`,
          filter: 'blur(64px)',
          animation: 'orbFloat 13s ease-in-out infinite',
          animationDelay: '-4s',
        }}
      />
      {/* Orb 3 — center subtle emerald */}
      <div
        className="particle-orb"
        style={{
          top: '38%',
          left: '42%',
          width: '680px',
          height: '680px',
          background: `radial-gradient(circle, rgba(5,150,105,${isLight ? '0.035' : '0.055'}) 0%, transparent 68%)`,
          filter: 'blur(96px)',
          animation: 'orbFloat 16s ease-in-out infinite',
          animationDelay: '-7s',
        }}
      />
    </div>
  );
}
