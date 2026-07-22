import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { FeedbackCarousel } from '@/components/home/FeedbackCarousel';

// Shared Client Feedback section — used on Home and Our Services.
export function FeedbackSection() {
  return (
    <section className="relative bg-[var(--color-off-white)] py-12 sm:py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <ScrollReveal>
          <p className="text-center text-sm font-sans font-semibold uppercase tracking-widest text-[var(--color-blue-royal)]">
            Testimonials
          </p>
          <h2 className="mt-4 text-center font-display text-3xl font-bold md:text-4xl lg:text-5xl">
            Client Feedback
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-base text-[var(--color-text-muted)] md:text-lg">
            Their expertise transformed our operations significantly.
          </p>
        </ScrollReveal>
      </div>
      {/* Full-bleed marquee — cards scroll edge to edge beneath the masked fade */}
      <div className="mt-12 px-6 sm:px-0">
        <ScrollReveal>
          <FeedbackCarousel />
        </ScrollReveal>
      </div>
    </section>
  );
}
