import type { ReactNode } from 'react';
import { Plus, Activity } from 'lucide-react';
import EcgLine from './EcgLine';

type Accent = 'emerald' | 'amber' | 'violet' | 'teal' | 'rose';

const accentMap: Record<Accent, string> = {
  emerald: 'text-teal-400',
  amber:   'text-sky-400',
  violet:  'text-cyan-400',
  teal:    'text-teal-400',
  rose:    'text-rose-400',
};

interface SectionHeaderProps {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  accent?: Accent;
  className?: string;
}

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  accent = 'emerald',
  className = '',
}: SectionHeaderProps) {
  return (
    <div className={`text-center mb-14 md:mb-18 ${className}`}>

      {/* Eyebrow pill */}
      <div className="inline-flex items-center gap-3 px-5 py-2 rounded-full glass mb-6">
        {/* pulse-ring on span wrapper, not SVG */}
        <span className="relative flex w-5 h-5 items-center justify-center pulse-ring">
          <Plus className={`w-3.5 h-3.5 ${accentMap[accent]}`} />
        </span>
        <span className={`text-[0.7rem] md:text-xs font-semibold tracking-[0.35em] uppercase ${accentMap[accent]}`}>
          {eyebrow}
        </span>
        <Activity className="w-4 h-4 heartbeat accent-teal" />
      </div>

      {/* Section title — tighter sizing than hero */}
      <h2 className="font-display font-extrabold tracking-tight text-[1.75rem] leading-[1.1] sm:text-4xl md:text-5xl lg:text-[3.5rem] mt-2 mb-5">
        {title}
      </h2>

      {subtitle && (
        <p
          className="max-w-2xl mx-auto text-base md:text-lg leading-relaxed"
          style={{ color: 'var(--text-muted)' }}
        >
          {subtitle}
        </p>
      )}

      {/* ECG divider */}
      <div className="mt-6 flex justify-center">
        <EcgLine className="w-52 md:w-64 h-10" />
      </div>
    </div>
  );
}
