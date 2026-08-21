import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTheme } from '../context/ThemeContext';

gsap.registerPlugin(ScrollTrigger);

/* ── Section colors ──────────────────────────────────────────────────────
   Dark mode: clearly distinct dark tones — vivid enough to feel like the
   Nothing.tech scroll effect while keeping the premium black aesthetic.
   Light mode: matching clean tints.
   ──────────────────────────────────────────────────────────────────────── */
const DARK: Record<string, string> = {
  hero:         '#080808',   // NVIDIA base black
  whoWeAre:     '#0d2016',   // dark forest green   — clearly greenish
  biz:          '#0a0e28',   // dark midnight blue  — clearly bluish
  ai:           '#020202',   // near-pure black      — dramatic depth
  products:     '#0a1e0c',   // botanical green
  itDigital:    '#06081e',   // deep navy
  healthcare:   '#031e0c',   // medicinal green     — richest green
  startups:     '#1e1408',   // warm amber-black    — clearly warm
  timeline:     '#080808',   // back to base
  testimonials: '#0d2016',   // trust green
  cta:          '#021a08',   // deepest green call-to-action
};

const LIGHT: Record<string, string> = {
  hero:         '#ffffff',
  whoWeAre:     '#f0fdf4',
  biz:          '#eff6ff',
  ai:           '#f8fafc',
  products:     '#f0fdf4',
  itDigital:    '#eff6ff',
  healthcare:   '#ecfdf5',
  startups:     '#fffbeb',
  timeline:     '#f8fafc',
  testimonials: '#f0fdf4',
  cta:          '#ecfdf5',
};

export default function ScrollBg() {
  const bgRef = useRef<HTMLDivElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const el = bgRef.current;
    if (!el) return;

    const palette = theme === 'light' ? LIGHT : DARK;

    /* Snap to initial hero color right away */
    gsap.set(el, { backgroundColor: palette.hero });

    const sections = document.querySelectorAll<HTMLElement>('[data-bg-key]');
    const triggers: ScrollTrigger[] = [];

    sections.forEach(section => {
      const key = section.dataset.bgKey ?? '';
      const color = palette[key];
      if (!color) return;

      const animate = () =>
        gsap.to(el, {
          backgroundColor: color,
          duration: 1.0,
          ease: 'power2.inOut',
          overwrite: 'auto',
        });

      triggers.push(
        ScrollTrigger.create({
          trigger: section,
          start: 'top 60%',
          onEnter: animate,
          onEnterBack: animate,
        })
      );
    });

    return () => {
      triggers.forEach(t => t.kill());
      gsap.killTweensOf(el);
    };
  }, [theme]);

  /*  z-index: -1  → sits above body canvas, below ParticleBackground (z-0)
      Transparent sections in <main z-10> will show this div's colour.    */
  return (
    <div
      ref={bgRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: -1 }}
    />
  );
}
