import type { Metadata } from 'next';
import { Button } from '@/components/ui/Button';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

export const metadata: Metadata = {
  title: 'Case Studies',
  description:
    'Selected project experience from Riviera Marine Solutions — offshore containers, mooring buoys, and vessel support across Asia.',
  alternates: { canonical: '/case-studies' },
};

export default function CaseStudiesPage() {
  return (
    <section className="bg-white pt-28 pb-16 md:pt-40 md:pb-24">
      <div className="mx-auto max-w-3xl px-6 sm:px-8 lg:px-12 text-center">
        <ScrollReveal>
          <p className="text-sm font-sans font-semibold uppercase tracking-widest text-[var(--color-blue-light)]">
            Track Record
          </p>
        </ScrollReveal>
        <ScrollReveal delay={100}>
          <h1 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl font-bold">
            Case Studies
          </h1>
          <p className="mt-4 text-lg md:text-xl text-[var(--color-text-body)]">
            Selected Project Experience
          </p>
        </ScrollReveal>
        <ScrollReveal delay={200}>
          <p className="mt-6 text-base md:text-lg text-[var(--color-text-muted)]">
            Full content coming soon.
          </p>
          <div className="mt-10">
            <Button href="/contact">Contact Us</Button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
