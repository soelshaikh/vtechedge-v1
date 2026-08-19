export const ECG_PATH =
  'M0 50 H130 L145 50 L152 30 L160 70 L167 50 H290 L305 50 L312 32 L320 68 L327 50 H450 L465 50 L472 28 L480 72 L487 50 H600';

interface EcgLineProps {
  className?: string;
  animated?: boolean;
}

export default function EcgLine({ className = '', animated = true }: EcgLineProps) {
  return (
    <svg viewBox="0 0 600 100" fill="none" className={className} aria-hidden="true">
      <path
        d={ECG_PATH}
        stroke="var(--ecg-color)"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={animated ? 'ecg-path' : ''}
      />
      {animated && (
        <circle
          r="4.5"
          fill="var(--ecg-color)"
          className="ecg-dot"
          style={{ offsetPath: `path('${ECG_PATH}')` }}
        />
      )}
    </svg>
  );
}
