import { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className={`fixed bottom-6 right-6 z-[90] w-12 h-12 rounded-full flex items-center justify-center transition-all duration-500 shadow-lg ${
        visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6 pointer-events-none'
      }`}
      style={{
        background: 'linear-gradient(135deg, #14b8a6, #0ea5e9)',
        boxShadow: '0 0 24px rgba(20,184,166,0.35)',
      }}
    >
      <ArrowUp className="w-5 h-5 text-white" />
    </button>
  );
}
