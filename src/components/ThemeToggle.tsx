import { useTheme } from '../context/ThemeContext';
import { Sun, Moon } from 'lucide-react';
import gsap from 'gsap';
import { useRef, useEffect } from 'react';

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  const iconRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (iconRef.current) {
      gsap.fromTo(iconRef.current, { rotate: -90, scale: 0, opacity: 0 }, { rotate: 0, scale: 1, opacity: 1, duration: 0.5, ease: 'back.out(1.7)' });
    }
  }, [theme]);

  return (
    <button
      onClick={toggleTheme}
      className="relative w-14 h-7 rounded-full theme-toggle-track flex items-center px-1 transition-all duration-300 border cursor-pointer"
      style={{
        background: theme === 'dark' ? 'rgba(45, 212, 191, 0.22)' : 'rgba(56, 189, 248, 0.28)',
        borderColor: theme === 'dark' ? 'rgba(45, 212, 191, 0.35)' : 'rgba(56, 189, 248, 0.4)',
      }}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
    >
      <span className="absolute left-1.5 top-1/2 -translate-y-1/2 text-[10px] pointer-events-none" style={{ opacity: theme === 'dark' ? 0.6 : 0 }}>
        <Moon className="w-3 h-3 text-teal-200" />
      </span>
      <span className="absolute right-1.5 top-1/2 -translate-y-1/2 text-[10px] pointer-events-none" style={{ opacity: theme === 'light' ? 0.6 : 0 }}>
        <Sun className="w-3 h-3 text-sky-600" />
      </span>
      <div
        ref={iconRef}
        className="theme-toggle-thumb w-5 h-5 rounded-full flex items-center justify-center shadow-md"
        style={{
          background: theme === 'dark' ? '#062a3a' : '#e0f2fe',
          transform: theme === 'dark' ? 'translateX(2px)' : 'translateX(28px)',
        }}
      >
        {theme === 'dark' ? <Moon className="w-3 h-3 text-teal-300" /> : <Sun className="w-3 h-3 text-sky-500" />}
      </div>
    </button>
  );
}
