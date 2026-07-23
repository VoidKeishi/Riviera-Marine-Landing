'use client';

import { usePrefersReducedMotion } from '@/hooks/use-reduced-motion';

// Verbatim from safeglolight.com — the hero tagline rotates through these
// three lines on the original site.
const LINES = ['Light Up.', 'Lock Down.', 'Take Control.'] as const;

const CYCLE_S = 7.5;

interface TaglineRotatorProps {
  className?: string;
}

export function TaglineRotator({ className = '' }: TaglineRotatorProps) {
  const prefersReducedMotion = usePrefersReducedMotion();

  if (prefersReducedMotion) {
    return <p className={className}>{LINES.join(' ')}</p>;
  }

  return (
    <p className={`relative overflow-hidden ${className}`} aria-label={LINES.join(' ')}>
      {/* Invisible sizer keeps the line box at the widest line's size */}
      <span className="invisible" aria-hidden="true">
        {LINES[2]}
      </span>
      {LINES.map((line, i) => (
        <span
          key={line}
          aria-hidden="true"
          className="sg-tagline-line absolute inset-x-0 top-0"
          style={{ animationDelay: `${(i * CYCLE_S) / LINES.length}s` }}
        >
          {line}
        </span>
      ))}
      <style>{`
        .sg-tagline-line {
          opacity: 0;
          animation: sg-tagline-cycle ${CYCLE_S}s var(--ease-flow) infinite;
        }
        @keyframes sg-tagline-cycle {
          0% { opacity: 0; transform: translateY(10px); }
          6% { opacity: 1; transform: translateY(0); }
          27% { opacity: 1; transform: translateY(0); }
          33% { opacity: 0; transform: translateY(-10px); }
          100% { opacity: 0; }
        }
      `}</style>
    </p>
  );
}
