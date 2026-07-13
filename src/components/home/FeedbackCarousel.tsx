'use client';

import Image from 'next/image';
import type { CSSProperties } from 'react';
import { StarRating } from '@/components/ui/StarRating';
import { usePrefersReducedMotion } from '@/hooks/use-reduced-motion';

interface Testimonial {
  rating: number;
  quote: string;
  name: string;
  role: string;
  logo?: { src: string; alt: string; width: number; height: number };
}

// Verbatim testimonials from riviera-marine.com — Client Feedback section
const testimonials: Testimonial[] = [
  {
    rating: 5,
    quote:
      "With Riviera Marine's expansive & global network, it helped us build our Brand Awareness throughout the Oil & Gas Market, increasing our exposure to potential sales opportunities. Their Business Development and (Re)Branding & Marketing strategies have resulted in a more than 50% increased in social media followings in less than 8 months.",
    name: 'B. Vossenberg JR',
    role: 'Executive Director',
  },
  {
    rating: 5,
    quote:
      'Riviera Marine Team brought value-added technical & commercial expertise to our projects, ensuring cost optimization and prompt troubleshooting. New Tech Solutions were also developed upon our request to streamline administrative process.',
    name: 'Jean-Christophe F',
    role: 'Supply Chain Lead',
  },
  {
    rating: 5,
    quote:
      "The Riviera Marine Team's passion and dedication goes above and beyond a traditional consultancy model. Our requirements were always dealt with prompt reactivity & support",
    name: 'J. Teo-Anderson',
    role: 'CEO',
    logo: { src: '/images/jt-offshore.png', alt: 'JT Offshore', width: 127, height: 44 },
  },
  {
    rating: 5,
    quote:
      'One of the most accountable rigging supplier I ever met. The Riviera Team is highly dedicated and will definitely ensure that required equipment are delivered in good order and on time.',
    name: 'A. Fernandez',
    role: 'Client Representative, Qatar',
  },
];

function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  return (
    <figure className="flex w-[85vw] max-w-[380px] flex-shrink-0 flex-col rounded-xl border border-[var(--color-grey-100)] bg-white p-6 sm:w-[420px] sm:max-w-none sm:p-8">
      <StarRating rating={testimonial.rating} />
      <blockquote className="mt-5 flex-grow text-[15px] leading-relaxed text-[var(--color-text-body)]">
        &ldquo;{testimonial.quote}&rdquo;
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-4">
        <div>
          <p className="text-sm font-bold text-[var(--color-text-primary)]">
            {testimonial.name}
          </p>
          <p className="text-sm text-[var(--color-text-muted)]">
            {testimonial.role}
          </p>
        </div>
        {testimonial.logo && (
          <>
            <div className="h-9 w-px bg-[var(--color-grey-300)]" aria-hidden="true" />
            <Image
              src={testimonial.logo.src}
              alt={testimonial.logo.alt}
              width={testimonial.logo.width}
              height={testimonial.logo.height}
              className="h-7 w-auto"
            />
          </>
        )}
      </figcaption>
    </figure>
  );
}

export function FeedbackCarousel() {
  const prefersReducedMotion = usePrefersReducedMotion();

  // The marquee freezes at translateX(0) under reduced motion, which would
  // hide half the cards — render a static grid instead.
  if (prefersReducedMotion) {
    return (
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        {testimonials.map((t) => (
          <TestimonialCard key={t.name} testimonial={t} />
        ))}
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_5%,black_95%,transparent)]">
      {/* Each copy carries its own trailing gap (pr-6) so the -50% translate
          lands exactly on the second copy's start — no seam jump. */}
      <div
        className="flex w-max animate-scroll-x"
        style={{ '--marquee-duration': '55s' } as CSSProperties}
      >
        <div className="flex gap-6 pr-6">
          {testimonials.map((t) => (
            <TestimonialCard key={t.name} testimonial={t} />
          ))}
        </div>
        {/* Second copy makes the loop seamless; hidden from screen readers */}
        <div className="flex gap-6 pr-6" aria-hidden="true">
          {testimonials.map((t) => (
            <TestimonialCard key={t.name} testimonial={t} />
          ))}
        </div>
      </div>
    </div>
  );
}
