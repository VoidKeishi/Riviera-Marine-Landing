import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { FeedbackCarousel } from '@/components/home/FeedbackCarousel';

// Shared Client Feedback section — used on Home and Our Services.
export function FeedbackSection() {
  return (
    <section className="relative bg-stone py-12 sm:py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
        <ScrollReveal>
          <span className="brass-rule mx-auto" aria-hidden="true" />
          <p className="eyebrow mt-5 text-center">Testimonials</p>
          <h2 className="mt-4 text-center font-display text-3xl font-bold uppercase tracking-[0.02em] md:text-4xl lg:text-5xl">
            Client Feedback.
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
