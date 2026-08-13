/* Text brand mark — the logo asset (public/logo.png) is dark-on-white and
   unusable on navy surfaces or the photo hero, and the client's brand board
   is typographic: "RIVIERA" wide caps over brass "MARINE SOLUTIONS". */

interface WordmarkProps {
  /** 'dark' = navy text for light surfaces; 'light' = ivory text for navy/photo */
  tone?: 'dark' | 'light';
  className?: string;
}

export function Wordmark({ tone = 'dark', className = '' }: WordmarkProps) {
  const primary = tone === 'dark' ? 'text-navy' : 'text-ivory';

  return (
    <span className={`inline-flex flex-col leading-none ${className}`}>
      <span
        className={`font-display font-stretch-expanded text-2xl font-bold tracking-[0.08em] transition-colors duration-[var(--duration-base)] ${primary}`}
      >
        RIVIERA
      </span>
      <span className="mt-1 text-[0.55rem] font-semibold tracking-[0.35em] text-brass">
        MARINE SOLUTIONS
      </span>
    </span>
  );
}
