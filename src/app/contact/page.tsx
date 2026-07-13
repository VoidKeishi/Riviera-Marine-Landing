import type { Metadata } from 'next';
import { ScrollReveal } from '@/components/ui/ScrollReveal';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Get in touch with Riviera Marine Solutions — The Gateway East, 152 Beach Road, #10-07, Singapore 189720.',
  alternates: { canonical: '/contact' },
};

export default function ContactPage() {
  return (
    <section className="bg-white pt-28 pb-16 md:pt-40 md:pb-24">
      <div className="mx-auto max-w-3xl px-6 sm:px-8 lg:px-12 text-center">
        <ScrollReveal>
          <p className="text-sm font-sans font-semibold uppercase tracking-widest text-[var(--color-blue-light)]">
            Contact
          </p>
        </ScrollReveal>
        <ScrollReveal delay={100}>
          <h1 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl font-bold">
            Get in Touch
          </h1>
          <p className="mt-4 text-lg md:text-xl text-[var(--color-text-body)]">
            We are here to assist you with any inquiries.
          </p>
        </ScrollReveal>
        <ScrollReveal delay={200}>
          <address className="mt-10 space-y-3 text-base not-italic leading-relaxed text-[var(--color-text-body)]">
            <p>The Gateway East, 152 Beach Road, #10-07, Singapore 189720</p>
            <p>
              <a
                href="tel:+6588302558"
                className="text-[var(--color-blue)] font-semibold hover:underline"
              >
                +65 8830 2558
              </a>
            </p>
            <p>
              <a
                href="mailto:sales@riviera-marine.com"
                className="text-[var(--color-blue)] font-semibold hover:underline"
              >
                sales@riviera-marine.com
              </a>
            </p>
          </address>
        </ScrollReveal>
      </div>
    </section>
  );
}
