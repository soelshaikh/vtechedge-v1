import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sparkles } from 'lucide-react';
import { navLinks } from '../data/content';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50">

      {/* Top gradient — ensures logo is always readable over any section */}
      <div
        className="absolute top-0 left-0 right-0 h-24 pointer-events-none"
        style={{ background: 'linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, transparent 100%)' }}
      />

      {/* Main row */}
      <div className="relative flex items-center px-5 sm:px-8 lg:px-10 py-5">

        {/* ── Logo — always outside the pill ── */}
        <Link
          to="/"
          className="flex items-center gap-2.5 shrink-0 hover:opacity-90 transition-opacity duration-200"
        >
          <div className="relative w-9 h-9 flex-shrink-0">
            <div className="absolute inset-0 bg-teal-500 rounded-xl rotate-45 hover:rotate-[135deg] transition-transform duration-500" />
            <div className="absolute inset-0 flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5 text-white" />
            </div>
          </div>
          <span className="font-extrabold font-display tracking-tight text-xl leading-none">
            <span style={{ color: '#ffffff' }}>VTECH</span>
            <span className="text-gradient">EDGE</span>
          </span>
        </Link>

        {/* ── Desktop nav pill — absolutely centered ── */}
        <div
          className="hidden lg:flex items-center rounded-full px-4 py-2 absolute left-1/2 -translate-x-1/2"
          style={{
            background: 'rgba(6,8,12,0.88)',
            backdropFilter: 'blur(28px)',
            WebkitBackdropFilter: 'blur(28px)',
            border: '1px solid rgba(74,222,128,0.18)',
            boxShadow: '0 4px 30px rgba(0,0,0,0.55), inset 0 1px 0 rgba(255,255,255,0.05)',
          }}
        >
          {navLinks.map((link) => {
            const isActive = pathname === link.href;
            return (
              <Link
                key={link.name}
                to={link.href}
                className="relative px-4 py-2.5 font-bold rounded-full whitespace-nowrap transition-all duration-200 hover:text-white group"
                style={{
                  color: isActive ? '#ffffff' : 'rgba(255,255,255,0.85)',
                  fontSize: '0.79rem',
                  letterSpacing: '0.08em',
                  textTransform: 'uppercase',
                  background: isActive ? 'rgba(74,222,128,0.12)' : 'transparent',
                }}
              >
                {link.name}
                <span
                  className="absolute bottom-1.5 left-1/2 -translate-x-1/2 h-0.5 rounded-full transition-all duration-300"
                  style={{
                    background: 'var(--accent-primary)',
                    width: isActive ? '80%' : '0',
                  }}
                />
              </Link>
            );
          })}
        </div>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Mobile hamburger */}
        <button
          className="lg:hidden p-2 rounded-xl transition-colors"
          style={{
            background: 'rgba(6,8,12,0.88)',
            border: '1px solid rgba(74,222,128,0.18)',
            color: '#ffffff',
          }}
          onClick={() => setMobileOpen(v => !v)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* ── Mobile menu ── */}
      <div
        className="lg:hidden overflow-hidden transition-all duration-350"
        style={{
          maxHeight: mobileOpen ? '80vh' : '0',
          opacity: mobileOpen ? 1 : 0,
          background: 'rgba(6,8,12,0.96)',
          backdropFilter: 'blur(28px)',
          WebkitBackdropFilter: 'blur(28px)',
          borderTop: '1px solid rgba(74,222,128,0.1)',
        }}
      >
        <div className="px-4 py-5 space-y-1 overflow-y-auto max-h-[70vh]">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.href}
              onClick={() => setMobileOpen(false)}
              className="block px-4 py-3 rounded-xl font-bold transition-colors hover:bg-white/5"
              style={{
                color: pathname === link.href ? '#4ade80' : 'rgba(255,255,255,0.8)',
                fontSize: '0.82rem',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
              }}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className="block text-center px-6 py-3 mt-3 font-bold rounded-full bg-teal-500 text-black uppercase tracking-widest text-sm"
          >
            Let's Talk
          </Link>
        </div>
      </div>
    </nav>
  );
}
