import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const DARK: Record<string, string> = {
  hero:         '#0f1525',   // dark navy — premium first impression
  whoWeAre:     '#0d2016',
  biz:          '#0a0e28',
  ai:           '#050e06',   // very dark green-black (contrast with hero)
  products:     '#0a1e0c',
  itDigital:    '#06081e',
  healthcare:   '#031e0c',
  startups:     '#1e1408',
  timeline:     '#0a0a0a',
  testimonials: '#0d2016',
  cta:          '#021a08',
};

export default function ScrollBg() {
  const bgRef = useRef<HTMLDivElement>(null);
  const { pathname } = useLocation();

  useEffect(() => {
    const el = bgRef.current;
    if (!el) return;

    const sections = document.querySelectorAll<HTMLElement>('[data-bg-key]');
    const triggers: ScrollTrigger[] = [];

    // Set initial color from first section on this page
    const firstKey = sections[0]?.dataset.bgKey ?? 'hero';
    gsap.set(el, { backgroundColor: DARK[firstKey] ?? DARK.hero });

    sections.forEach(section => {
      const color = DARK[section.dataset.bgKey ?? ''];
      if (!color) return;

      const animate = () =>
        gsap.to(el, { backgroundColor: color, duration: 1.0, ease: 'power2.inOut', overwrite: 'auto' });

      triggers.push(
        ScrollTrigger.create({ trigger: section, start: 'top 60%', onEnter: animate, onEnterBack: animate })
      );
    });

    return () => {
      triggers.forEach(t => t.kill());
      gsap.killTweensOf(el);
    };
  }, [pathname]);

  return (
    <div
      ref={bgRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: -1 }}
    >
      {/* ── Dot-grid texture (Nothing.tech style) ── */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(74,222,128,0.12) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* ── Slow-drifting ambient glow blobs ── */}
      <div
        className="absolute rounded-full"
        style={{
          width: '70vw',
          height: '70vw',
          maxWidth: '900px',
          maxHeight: '900px',
          top: '-15%',
          left: '-20%',
          background: 'radial-gradient(circle, rgba(34,197,94,0.08) 0%, transparent 65%)',
          animation: 'bgOrb1 22s ease-in-out infinite',
          willChange: 'transform',
        }}
      />
      <div
        className="absolute rounded-full"
        style={{
          width: '60vw',
          height: '60vw',
          maxWidth: '760px',
          maxHeight: '760px',
          bottom: '-10%',
          right: '-15%',
          background: 'radial-gradient(circle, rgba(34,197,94,0.06) 0%, transparent 65%)',
          animation: 'bgOrb2 28s ease-in-out infinite',
          willChange: 'transform',
        }}
      />
      <div
        className="absolute rounded-full"
        style={{
          width: '40vw',
          height: '40vw',
          maxWidth: '520px',
          maxHeight: '520px',
          top: '40%',
          left: '45%',
          background: 'radial-gradient(circle, rgba(74,222,128,0.03) 0%, transparent 65%)',
          animation: 'bgOrb3 35s ease-in-out infinite',
          willChange: 'transform',
        }}
      />

      {/* ── Edge vignette — adds depth ── */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 80% at 50% 50%, transparent 55%, rgba(0,0,0,0.55) 100%)',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
}
