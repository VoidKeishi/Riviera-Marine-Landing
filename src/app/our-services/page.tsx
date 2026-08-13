import type { Metadata } from 'next';
import Image from 'next/image';
import type { ReactNode } from 'react';
import { Button } from '@/components/ui/Button';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { FeedbackSection } from '@/components/home/FeedbackSection';

export const metadata: Metadata = {
  title: 'Our Services',
  description:
    'Global Market Access, Strategic Procurement Recovery, and Sustainable Asset Management Programs — our expertise in Oil and Gas solutions.',
  alternates: { canonical: '/our-services' },
  openGraph: {
    title: 'Our Services | Riviera Marine Solutions',
    description:
      'Global Market Access, Strategic Procurement Recovery, and Sustainable Asset Management Programs — our expertise in Oil and Gas solutions.',
    url: '/our-services',
  },
};

interface Service {
  id: string;
  number: string;
  /* Strategy 2026 pillar word this service delivers on. */
  pillar: string;
  title: string;
  icon: ReactNode;
  image: { src: string; alt: string };
  // Verbatim copy from riviera-marine.com — Our Services (see CONTENT.md).
  // Split into paragraphs at sentence boundaries only; wording untouched.
  paragraphs: string[];
  // Verbatim fragments of the copy's own enumeration, surfaced as chips.
  chips?: { label: string; items: string[] };
}

const services: Service[] = [
  {
    id: 'global-market-access',
    number: '01',
    pillar: 'Grow.',
    title: 'Global Market Access',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
    image: {
      src: '/images/hero-offshore.jpg',
      alt: 'Offshore wind farm installation with a heavy-lift crane vessel at sea',
    },
    paragraphs: [
      "Riviera Marine Solutions' Global Market Access Consulting Services offer a comprehensive approach to expanding your brand's reach and recognition in existing & new markets. Leveraging our extensive global networks, we create tailored strategies that ensure your brand stands out in competitive, high-growth sectors.",
      'Through a comprehensive analysis of marketing and sales strategies, we identify key areas for optimization and growth. By uncovering new and untapped markets, we guide you in strategically navigating and penetrating these regions with a well-crafted, sustainable plan.',
      'Additionally, Riviera provide on-the-ground representation for your brand at key industry conferences, creating valuable conversations with potential partners and clients. Our global presence ensures that your brand stays at the forefront of industry discussions, further solidifying its reputation and expanding its reach. At Riviera Marine Solutions, we understand the intricacies of global market dynamics and are dedicated to helping you navigate them successfully, ensuring your brand thrives in an interconnected world.',
    ],
  },
  {
    id: 'strategic-procurement-recovery',
    number: '02',
    pillar: 'Solve.',
    title: 'Strategic Procurement Recovery',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
        <circle cx="12" cy="5" r="3" />
        <path d="M12 8v13" />
        <path d="M5 12H2a10 10 0 0 0 20 0h-3" />
      </svg>
    ),
    image: {
      src: '/images/offshore-lift.jpg',
      alt: 'Heavy-lift crane operation on an offshore energy project',
    },
    paragraphs: [
      'Riviera Marine Solutions offers expert Strategic Procurement Recovery services designed to assist clients in distressed projects, enabling them to regain control over procurement processes and restore project momentum. Our approach is centred around optimizing procurement strategies to minimize costs, improve supply chain resilience, and recover valuable time lost due to project delays.',
      'Leveraging our extensive global network, we provide unparalleled access to a wide range of assets and service support, fully tailored to the unique requirements of your project. Whether you need heavy lifting and offshore subsea installation aids, mooring solutions (both permanent and temporary), Yokohama fenders of all sizes, marine pumps and spare parts, or quayside berthing solutions, etc… we deliver high-quality, reliable resources that keep your project on track.',
      'By partnering with Riviera Marine Solutions, you gain a trusted advisor who understands the intricacies of procurement recovery. We help you navigate these complexities efficiently, reducing the risk of further setbacks and setting your project on a path to successful completion.',
    ],
    chips: {
      label: 'Sourcing Scope',
      items: [
        'Heavy lifting and offshore subsea installation aids',
        'Mooring solutions (both permanent and temporary)',
        'Yokohama fenders of all sizes',
        'Marine pumps and spare parts',
        'Quayside berthing solutions',
      ],
    },
  },
  {
    id: 'sustainable-asset-management',
    number: '03',
    pillar: 'Improve.',
    title: 'Sustainable Asset Management Programs',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
        <path d="M21 12a9 9 0 1 1-2.64-6.36" />
        <path d="M21 3v6h-6" />
      </svg>
    ),
    image: {
      src: '/images/stats-mobilisation.jpg',
      alt: 'Aerial view of an offshore mobilisation project at sea',
    },
    paragraphs: [
      'Are you looking for a way to maximize the value of your assets while minimizing environmental impact? Riviera Marine Solutions offers Sustainable Asset Management & Buy Back Programs designed to help clients optimize asset value and ensure responsible, long-term sustainability.',
      "Our approach covers the full lifecycle of assets—from procurement through to disposal or repurposing. We assess the remaining value of your assets and identify opportunities for optimization, ensuring that equipment and materials continue to perform efficiently throughout their life. When it's time to transition assets, we provide seamless buyback solutions, offering fair valuations and a hassle-free process to minimize disruptions to your operations.",
      'Aligned with our commitment to sustainability, we focus on reducing the environmental impact of asset disposal. Our buyback programs promote the reuse or refurbishment of equipment, keeping valuable materials in circulation and avoiding unnecessary waste, all while supporting your corporate social responsibility objectives.',
    ],
  },
];

const headingStyle =
  'font-display font-bold uppercase tracking-[0.02em]';

export default function OurServicesPage() {
  return (
    <>
      {/* ── 1. Hero ─────────────────────────────────────── */}
      <section className="bg-ivory pt-28 pb-12 md:pt-40 md:pb-16">
        <div className="mx-auto max-w-3xl px-6 text-center sm:px-8 lg:px-12">
          <ScrollReveal>
            <span className="brass-rule mx-auto" aria-hidden="true" />
            <p className="eyebrow mt-5">What We Do</p>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <h1 className={`mt-4 text-4xl md:text-5xl lg:text-6xl ${headingStyle}`}>
              Our <span className="text-brass">Services.</span>
            </h1>
            <p className="mt-4 text-lg text-[var(--color-text-body)] md:text-xl">
              Our Expertise in Oil and Gas Solutions
            </p>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <nav
              aria-label="Services on this page"
              className="mt-10 flex flex-wrap justify-center gap-3"
            >
              {services.map((service) => (
                <a
                  key={service.id}
                  href={`#${service.id}`}
                  className="inline-flex items-center gap-2 border border-hairline bg-stone px-4 py-2 text-sm font-semibold text-navy transition-all duration-[var(--duration-base)] ease-[var(--ease-lift)] hover:-translate-y-0.5 hover:border-brass hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy"
                >
                  {service.icon}
                  {service.title}
                </a>
              ))}
            </nav>
          </ScrollReveal>
        </div>
      </section>

      {/* ── 2–4. Service sections (alternating zigzag) ──── */}
      {services.map((service, i) => {
        const flipped = i % 2 === 1;
        const onStone = flipped; // rhythm: base → stone → base
        return (
          <SectionWrapper
            key={service.id}
            id={service.id}
            className="scroll-mt-28"
            background={onStone ? 'stone' : 'base'}
          >
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className={`lg:col-span-7 ${flipped ? 'lg:order-2' : ''}`}>
                <ScrollReveal>
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-9 w-9 flex-shrink-0 items-center justify-center text-brass ${
                        onStone ? 'bg-ivory' : 'bg-sand'
                      }`}
                    >
                      {service.icon}
                    </span>
                    <p className="font-display text-sm font-semibold tracking-[0.14em] text-brass">
                      {service.number}{' '}
                      <span className="text-[var(--color-text-muted)]">/ 03</span>
                    </p>
                  </div>
                  <p className={`mt-6 text-2xl text-brass-deep md:text-3xl ${headingStyle}`}>
                    {service.pillar}
                  </p>
                  <h2 className={`mt-2 text-3xl leading-tight md:text-4xl ${headingStyle}`}>
                    {service.title}
                  </h2>
                </ScrollReveal>
                <ScrollReveal delay={100}>
                  <div className="mt-6 space-y-5">
                    {service.paragraphs.map((paragraph) => (
                      <p
                        key={paragraph.slice(0, 32)}
                        className="text-base leading-relaxed md:text-lg"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </ScrollReveal>
                {service.chips && (
                  <ScrollReveal delay={200}>
                    <p className="mt-8 text-xs font-sans font-semibold uppercase tracking-[0.14em] text-[var(--color-text-muted)]">
                      {service.chips.label}
                    </p>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {service.chips.items.map((item) => (
                        <span
                          key={item}
                          className={`border border-hairline px-4 py-1.5 text-sm font-semibold text-navy ${
                            onStone ? 'bg-ivory' : 'bg-stone'
                          }`}
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </ScrollReveal>
                )}
              </div>
              <div
                className={`relative lg:col-span-5 ${flipped ? 'lg:order-1' : ''}`}
              >
                <ScrollReveal delay={200}>
                  <div className="relative">
                    <div
                      className={`absolute -top-4 h-full w-full border border-brass ${
                        flipped ? '-left-4' : '-right-4'
                      }`}
                      aria-hidden="true"
                    />
                    <div className="relative aspect-[4/3] overflow-hidden">
                      <Image
                        src={service.image.src}
                        alt={service.image.alt}
                        fill
                        priority={i === 0}
                        sizes="(max-width: 1024px) 100vw, 40vw"
                        className="img-duotone object-cover"
                      />
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </SectionWrapper>
        );
      })}

      {/* ── 5. Client Feedback ──────────────────────────── */}
      <FeedbackSection />

      {/* ── 6. CTA ──────────────────────────────────────── */}
      <SectionWrapper background="base">
        <div className="mx-auto max-w-3xl text-center">
          <ScrollReveal>
            <span className="brass-rule mx-auto" aria-hidden="true" />
            <h2 className={`mt-6 text-3xl md:text-4xl lg:text-5xl ${headingStyle}`}>
              Connect with Industry{' '}
              <span className="text-brass">Experts.</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <div className="mt-10">
              <Button href="/contact">Contact Us</Button>
            </div>
          </ScrollReveal>
        </div>
      </SectionWrapper>
    </>
  );
}
