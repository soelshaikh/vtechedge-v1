import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const DARK: Record<string, string> = {
  hero:         '#0b131c',
  whoWeAre:     '#0c1520',
  biz:          '#0b1420',
  ai:           '#0a1319',
  products:     '#0c1620',
  itDigital:    '#0b1320',
  healthcare:   '#0a1418',
  startups:     '#0c1520',
  timeline:     '#0b131c',
  testimonials: '#0c1520',
  cta:          '#0a1218',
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
      {/* ── Dot-grid texture ── */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(1,162,60,0.07) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      {/* ── Edge vignette — adds depth ── */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse 80% 80% at 50% 50%, transparent 55%, rgba(0,0,0,0.45) 100%)',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
}
