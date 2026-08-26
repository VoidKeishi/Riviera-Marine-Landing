import Image from 'next/image';

/* The real Riviera Marine Solutions mark (client-supplied artwork, ref/logo/1.png).
   The artwork's indigo #10008F is unreadable on navy surfaces and the photo hero,
   so the same silhouette also ships filled with warm white — pick with `tone`. */

/** Intrinsic size of the trimmed artwork. */
const MARK_W = 356;
const MARK_H = 99;

interface WordmarkProps {
  /** 'dark' = indigo mark for light surfaces; 'light' = warm-white mark for navy/photo */
  tone?: 'dark' | 'light';
  /** Header renders above the fold — opt into priority loading there. */
  priority?: boolean;
  /** Height utilities. Replaces the default rather than merging — Tailwind
      cannot resolve two `h-*` classes in one string deterministically. */
  className?: string;
}

export function Wordmark({ tone = 'dark', priority = false, className = '' }: WordmarkProps) {
  return (
    <Image
      src={tone === 'dark' ? '/logo-riviera.png' : '/logo-riviera-light.png'}
      alt="Riviera Marine Solutions"
      width={MARK_W}
      height={MARK_H}
      priority={priority}
      className={`w-auto ${className || 'h-9 sm:h-10'}`}
    />
  );
}
