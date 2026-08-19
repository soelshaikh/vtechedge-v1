interface LightningBoltProps {
  className?: string;
  fast?: boolean;
}

export default function LightningBolt({ className = 'w-5 h-5', fast = false }: LightningBoltProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={`${className} ${fast ? 'bolt-fast' : 'bolt-flicker'}`}
      style={{ color: 'var(--bolt-color)' }}
      aria-hidden="true"
    >
      <path d="M13 2 4.6 13.4H11L9.4 22 19.4 9.8h-6.6L13 2z" />
    </svg>
  );
}
