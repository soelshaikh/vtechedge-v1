import { useState, useEffect } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { navLinks } from '../data/content';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <nav
      className={`navbar fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        scrolled ? 'glass py-2 shadow-sm' : 'bg-transparent py-3'
      }`}
    >
      {/* ── Main nav row — full width so logo sits at the left edge ── */}
      <div className="w-full px-4 sm:px-6 lg:px-10 flex items-center gap-4">

        {/* LEFT: Logo */}
        <a
          href="#"
          className="flex items-center gap-2 shrink-0 hover:scale-[1.02] transition-transform duration-200"
        >
          <div className="relative w-9 h-9">
            <div className="absolute inset-0 bg-gradient-to-br from-teal-500 to-sky-400 rounded-xl rotate-45" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
          </div>
          <span className="text-lg md:text-xl font-extrabold font-display tracking-tight leading-none">
            <span style={{ color: 'var(--text-primary)' }}>VTECH</span>
            <span className="text-gradient">EDGE</span>
          </span>
        </a>

        {/* MIDDLE: Nav links */}
        <div className="hidden lg:flex flex-1 items-center justify-center gap-0.5">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="relative px-3 py-2 text-[13px] font-semibold tracking-wide whitespace-nowrap group"
              style={{ color: 'var(--text-secondary)' }}
            >
              {link.name}
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-gradient-to-r from-teal-500 to-sky-400 group-hover:w-4/5 transition-all duration-300" />
            </a>
          ))}
        </div>

        {/* RIGHT: Theme toggle + CTA */}
        <div className="hidden lg:flex items-center gap-2 shrink-0">
          <ThemeToggle />
          <a
            href="#contact"
            className="px-5 py-2 text-sm font-bold rounded-full bg-gradient-to-r from-teal-500 to-sky-500 text-white hover:shadow-lg hover:shadow-sky-500/20 transition-all duration-300 hover:scale-105 whitespace-nowrap"
          >
            Let's Talk
          </a>
        </div>

        {/* Mobile: hamburger */}
        <div className="flex lg:hidden items-center gap-2 ml-auto shrink-0">
          <ThemeToggle />
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 rounded-lg transition-colors"
            style={{ color: 'var(--text-primary)' }}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* ── Slim pharma wave — fills from top so no dark gap on scroll ── */}
      <div aria-hidden="true" className="w-full" style={{ height: '10px', lineHeight: 0, fontSize: 0 }}>
        <svg
          display="block"
          width="100%"
          height="10"
          viewBox="0 0 1440 10"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
          style={{ display: 'block' }}
        >
          <defs>
            <linearGradient id="navWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#22c55e" />
              <stop offset="48%" stopColor="#4ade80" />
              <stop offset="100%" stopColor="#86efac" />
            </linearGradient>
          </defs>
          {/* Path starts at top-left (0,0) → fills down → wave bottom edge → back up left side */}
          <path
            d="M0,0 L1440,0 L1440,4 C1080,9 720,2 360,7 C180,9 0,6 0,5 Z"
            fill="url(#navWaveGrad)"
            opacity="0.9"
          />
        </svg>
      </div>

      {/* ── Mobile menu ── */}
      <div
        className="lg:hidden overflow-hidden"
        style={{
          maxHeight: mobileOpen ? '80vh' : 0,
          opacity: mobileOpen ? 1 : 0,
          transition: 'max-height 0.38s cubic-bezier(0.4,0,0.2,1), opacity 0.28s ease',
          background: 'var(--glass-bg)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          borderTop: '1px solid var(--border-subtle)',
        }}
      >
        <div className="px-4 py-5 space-y-1 overflow-y-auto max-h-[70vh]">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-3 rounded-xl font-medium transition-colors"
              style={{ color: 'var(--text-secondary)' }}
            >
              {link.name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={() => setMobileOpen(false)}
            className="block text-center px-6 py-3 mt-3 font-bold rounded-full bg-gradient-to-r from-teal-500 to-sky-500 text-white"
          >
            Let's Talk
          </a>
        </div>
      </div>
    </nav>
  );
}
