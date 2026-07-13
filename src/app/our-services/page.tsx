import type { Metadata } from 'next';
import { Button } from '@/components/ui/Button';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

export const metadata: Metadata = {
  title: 'Our Services',
  description:
    'Global Market Access, Strategic Procurement Recovery, and Sustainable Asset Management Programs — our expertise in Oil and Gas solutions.',
  alternates: { canonical: '/our-services' },
};

export default function OurServicesPage() {
  return (
    <section className="bg-white pt-28 pb-16 md:pt-40 md:pb-24">
      <div className="mx-auto max-w-3xl px-6 sm:px-8 lg:px-12 text-center">
        <ScrollReveal>
          <p className="text-sm font-sans font-semibold uppercase tracking-widest text-[var(--color-blue-light)]">
            What We Do
          </p>
        </ScrollReveal>
        <ScrollReveal delay={100}>
          <h1 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl font-bold">
            Our Services
          </h1>
          <p className="mt-4 text-lg md:text-xl text-[var(--color-text-body)]">
            Our Expertise in Oil and Gas Solutions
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
