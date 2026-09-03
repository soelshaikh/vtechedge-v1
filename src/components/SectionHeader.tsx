import type { ReactNode } from 'react';

interface SectionHeaderProps {
  eyebrow: string;
  title: ReactNode;
  subtitle?: string;
  accent?: string;
  className?: string;
}

export default function SectionHeader({
  eyebrow,
  title,
  subtitle,
  className = '',
}: SectionHeaderProps) {
  return (
    <div className={`text-center mb-14 md:mb-18 ${className}`}>

      {/* Eyebrow label — clean lines + text, no animation */}
      <div className="inline-flex items-center gap-3 mb-5">
        <span className="w-6 h-px" style={{ background: 'var(--accent-primary)', opacity: 0.5 }} />
        <span
          className="text-[0.68rem] font-semibold tracking-[0.38em] uppercase"
          style={{ color: 'var(--accent-primary)' }}
        >
          {eyebrow}
        </span>
        <span className="w-6 h-px" style={{ background: 'var(--accent-primary)', opacity: 0.5 }} />
      </div>

      {/* Section title */}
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
    </div>
  );
}
