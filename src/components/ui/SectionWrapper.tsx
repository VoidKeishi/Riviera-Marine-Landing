import type { ReactNode } from 'react';

type SectionBackground = 'base' | 'stone' | 'navy';

interface SectionWrapperProps {
  background?: SectionBackground;
  className?: string;
  children: ReactNode;
  id?: string;
  wide?: boolean;
}

const bgStyles: Record<SectionBackground, string> = {
  base: 'bg-ivory',
  stone: 'bg-stone',
  // Full-bleed navy band — data-surface flips heading colors via globals.css
  navy: 'bg-navy text-[var(--color-text-on-dark-muted)]',
};

export function SectionWrapper({
  background = 'base',
  className = '',
  children,
  id,
  wide = false,
}: SectionWrapperProps) {
  const containerWidth = wide ? 'max-w-[1400px]' : 'max-w-7xl';

  return (
    <section
      id={id}
      data-surface={background === 'navy' ? 'navy' : undefined}
      className={`relative py-12 sm:py-16 md:py-20 ${bgStyles[background]} ${className}`}
    >
      <div className={`mx-auto px-6 sm:px-8 lg:px-12 ${containerWidth}`}>
        {children}
      </div>
    </section>
  );
}
