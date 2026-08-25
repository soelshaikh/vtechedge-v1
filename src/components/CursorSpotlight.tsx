import { useEffect, useRef } from 'react';

export default function CursorSpotlight() {
  const spotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = spotRef.current;
    if (!el) return;

    let raf = 0;
    let tx = -9999, ty = -9999;
    let cx = -9999, cy = -9999;

    const onMove = (e: MouseEvent) => { tx = e.clientX; ty = e.clientY; };
    window.addEventListener('mousemove', onMove);

    const tick = () => {
      cx += (tx - cx) * 0.08;
      cy += (ty - cy) * 0.08;
      el.style.background = `radial-gradient(700px circle at ${cx}px ${cy}px, rgba(74,222,128,0.07) 0%, rgba(74,222,128,0.02) 35%, transparent 65%)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div
      ref={spotRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none transition-none"
      style={{ zIndex: 2 }}
    />
  );
}
