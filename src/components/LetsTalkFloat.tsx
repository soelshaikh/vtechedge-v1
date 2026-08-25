import { useEffect, useRef, useState } from 'react';
import { MessageCircle, ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';

export default function LetsTalkFloat() {
  const [visible, setVisible] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!wrapRef.current) return;
    if (visible) {
      gsap.fromTo(
        wrapRef.current,
        { scale: 0.5, opacity: 0, y: 16 },
        { scale: 1, opacity: 1, y: 0, duration: 0.5, ease: 'back.out(1.9)' }
      );
    } else {
      gsap.to(wrapRef.current, { scale: 0.5, opacity: 0, y: 16, duration: 0.28, ease: 'power2.in' });
    }
  }, [visible]);

  return (
    <div
      ref={wrapRef}
      className="fixed z-50"
      style={{
        bottom: '5.5rem',
        right: '1.5rem',
        opacity: 0,
        transform: 'scale(0.5) translateY(16px)',
      }}
    >
      <div className="relative group">

        {/* Radar ping rings (continuous) */}
        <span
          className="absolute inset-0 rounded-full pointer-events-none"
          style={{ animation: 'ltPing 2.4s ease-out infinite', background: 'rgba(34,197,94,0.18)' }}
        />
        <span
          className="absolute inset-0 rounded-full pointer-events-none"
          style={{ animation: 'ltPing 2.4s ease-out infinite 1.1s', background: 'rgba(34,197,94,0.1)' }}
        />

        {/* Rotating dashed ring */}
        <span
          className="absolute rounded-full pointer-events-none"
          style={{
            inset: '-9px',
            border: '1.5px dashed rgba(74,222,128,0.55)',
            borderRadius: '9999px',
            animation: 'ltSpin 9s linear infinite',
          }}
        />

        {/* Button */}
        <a
          href="#contact"
          className="relative flex items-center gap-2 px-5 py-3 rounded-full font-bold text-sm z-10 transition-all duration-300 group-hover:scale-105"
          style={{
            background: '#0d0d0d',
            border: '1px solid rgba(74,222,128,0.3)',
            color: '#4ade80',
            boxShadow: '0 0 22px rgba(34,197,94,0.22), 0 4px 24px rgba(0,0,0,0.5)',
          }}
          onMouseEnter={e => {
            const el = e.currentTarget as HTMLElement;
            el.style.background = '#22c55e';
            el.style.color = '#000';
            el.style.borderColor = '#22c55e';
            el.style.boxShadow = '0 0 36px rgba(34,197,94,0.55), 0 4px 24px rgba(0,0,0,0.5)';
          }}
          onMouseLeave={e => {
            const el = e.currentTarget as HTMLElement;
            el.style.background = '#0d0d0d';
            el.style.color = '#4ade80';
            el.style.borderColor = 'rgba(74,222,128,0.3)';
            el.style.boxShadow = '0 0 22px rgba(34,197,94,0.22), 0 4px 24px rgba(0,0,0,0.5)';
          }}
        >
          <MessageCircle className="w-4 h-4 flex-shrink-0" />
          <span className="whitespace-nowrap">Let&apos;s Talk</span>
          <ArrowUpRight className="w-3.5 h-3.5 flex-shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </div>
  );
}
