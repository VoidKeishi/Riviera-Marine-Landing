import type { Metadata } from 'next';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Safe Glo',
  description:
    'SafeGlo™ Series — explosion-proof LED flexible strip lighting for hazardous areas.',
  alternates: { canonical: '/safe-glo' },
};

// Safe Glo keeps its own black / metallic-gold / white palette, scoped to this route.
const GOLD = '#C29A45';

export default function SafeGloPage() {
  return (
    <section className="bg-[#0D0D0D] pt-28 pb-16 md:pt-40 md:pb-24 min-h-[70vh]">
      <div className="mx-auto max-w-3xl px-6 sm:px-8 lg:px-12 text-center">
        <ScrollReveal>
          <p
            className="text-sm font-sans font-semibold uppercase tracking-widest"
            style={{ color: GOLD }}
          >
            Represented by Riviera Marine Solutions
          </p>
        </ScrollReveal>
        <ScrollReveal delay={100}>
          <h1 className="mt-4 font-display text-4xl md:text-5xl lg:text-6xl font-bold text-white">
            SafeGlo&trade; Series
          </h1>
          <p
            className="mt-4 font-display text-xl md:text-2xl italic"
            style={{ color: GOLD }}
          >
            Take Control.
          </p>
        </ScrollReveal>
        <ScrollReveal delay={200}>
          <p className="mt-6 text-base md:text-lg text-white/60">
            Full content coming soon.
          </p>
          <div className="mt-10">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg px-8 py-3.5 text-sm font-sans font-semibold text-[#0D0D0D] transition-all duration-[var(--duration-base)] hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0D0D0D]"
              style={{ backgroundColor: GOLD }}
            >
              Contact Us
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
