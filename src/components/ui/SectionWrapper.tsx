import type { ReactNode } from 'react';

type SectionBackground = 'white' | 'off-white' | 'accent' | 'dark';

interface SectionWrapperProps {
  background?: SectionBackground;
  className?: string;
  children: ReactNode;
  id?: string;
  wide?: boolean;
}

const bgStyles: Record<SectionBackground, string> = {
  white: 'bg-white',
  'off-white': 'bg-[var(--color-off-white)]',
  // Light blue tint — the one accent band per page; ink text stays readable
  accent: 'bg-[linear-gradient(180deg,#F4F7FF_0%,#EAF0FB_100%)]',
  dark: 'bg-[var(--color-blue)] text-white',
};

export function SectionWrapper({
  background = 'white',
  className = '',
  children,
  id,
  wide = false,
}: SectionWrapperProps) {
  const containerWidth = wide ? 'max-w-[1400px]' : 'max-w-7xl';

  return (
    <section
      id={id}
      className={`relative py-12 sm:py-16 md:py-20 ${bgStyles[background]} ${className}`}
    >
      <div className={`mx-auto px-6 sm:px-8 lg:px-12 ${containerWidth}`}>
        {children}
      </div>
    </section>
  );
}
