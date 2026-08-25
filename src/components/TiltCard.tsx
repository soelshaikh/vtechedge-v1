import { ReactNode } from 'react';
import { useTilt } from '../hooks/useTilt';

interface Props {
  children: ReactNode;
  className?: string;
  style?: React.CSSProperties;
  max?: number;
}

export default function TiltCard({ children, className = '', style, max = 10 }: Props) {
  const { ref, onMouseMove, onMouseLeave } = useTilt(max);

  return (
    <div
      ref={ref}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      className={className}
      style={{ ...style, willChange: 'transform' }}
    >
      {children}
    </div>
  );
}
