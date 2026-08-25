export default function ParticleBackground() {
  return (
    <div className="canvas-bg">
      <div
        className="particle-orb"
        style={{
          top: '3%', left: '12%', width: '520px', height: '520px',
          background: 'radial-gradient(circle, rgba(34,197,94,0.09) 0%, transparent 68%)',
          filter: 'blur(72px)',
          animation: 'orbFloat 11s ease-in-out infinite',
          animationDelay: '0s',
        }}
      />
      <div
        className="particle-orb"
        style={{
          bottom: '8%', right: '8%', width: '420px', height: '420px',
          background: 'radial-gradient(circle, rgba(74,222,128,0.06) 0%, transparent 68%)',
          filter: 'blur(64px)',
          animation: 'orbFloat 13s ease-in-out infinite',
          animationDelay: '-4s',
        }}
      />
      <div
        className="particle-orb"
        style={{
          top: '38%', left: '42%', width: '680px', height: '680px',
          background: 'radial-gradient(circle, rgba(5,150,105,0.05) 0%, transparent 68%)',
          filter: 'blur(96px)',
          animation: 'orbFloat 16s ease-in-out infinite',
          animationDelay: '-7s',
        }}
      />
    </div>
  );
}
