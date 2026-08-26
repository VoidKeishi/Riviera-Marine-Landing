import type { Metadata } from 'next';
import Image from 'next/image';
import { Fragment, type ReactNode } from 'react';
import { Button } from '@/components/ui/Button';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { FeedbackSection } from '@/components/home/FeedbackSection';
import { ctaBody } from '@/content/site';

export const metadata: Metadata = {
  title: 'Our Services',
  description:
    'Solve, Grow and Improve — Strategic Procurement Recovery, Global Market Access and Sustainable Asset Management Programs for the global energy sector.',
  alternates: { canonical: '/our-services' },
  openGraph: {
    title: 'Our Services | Riviera Marine Solutions',
    description:
      'Solve, Grow and Improve — Strategic Procurement Recovery, Global Market Access and Sustainable Asset Management Programs for the global energy sector.',
    url: '/our-services',
  },
};

interface InAction {
  /* All copy verbatim from the Strategy 2026 brief, pages 5-7. */
  lead: string;
  paragraphs: string[];
  metrics: { value: string; label: string }[];
  outcome: string;
  closer: string;
  link?: { label: string; href: string };
}

interface Service {
  id: string;
  number: string;
  /* Strategy 2026 pillar word this service delivers on. */
  pillar: string;
  /* Pillar tagline + body — verbatim from the Strategy 2026 brief, page 4. */
  tagline: string;
  pillarParagraphs: string[];
  pillarCloser: string;
  title: string;
  icon: ReactNode;
  image: { src: string; alt: string };
  // Verbatim copy from riviera-marine.com — Our Services (see CONTENT.md).
  // Split into paragraphs at sentence boundaries only; wording untouched.
  paragraphs: string[];
  // Verbatim fragments of the copy's own enumeration, surfaced as chips.
  chips?: { label: string; items: string[] };
  inAction: InAction;
}

const services: Service[] = [
  {
    id: 'global-market-access',
    number: '01',
    pillar: 'Grow.',
    tagline: 'Connections with purpose. Opportunities with value.',
    pillarParagraphs: [
      'Growth often starts with seeing the opportunity and knowing who to bring together.',
      'Riviera builds and activates a trusted community across the energy sector. From markets and customers to strategic partners and investors, we bring the right parties together to create commercial value.',
      'Our role goes beyond the introduction. Market intelligence, commercial judgement and established industry relationships help shape opportunities and move them forward.',
    ],
    pillarCloser: 'We don’t just make connections. We create commercial momentum.',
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
    inAction: {
      lead: 'From market presence to market preference.',
      paragraphs: [
        'Riviera has worked alongside GN Rope Fittings to strengthen its global market position — extending the brand beyond product awareness to deeper customer engagement, stronger industry relationships and greater commercial relevance.',
        'Through targeted market development, direct engagement with technical and commercial decision-makers, and a consistent global presence, Riviera helped create meaningful connections across key energy markets — opening conversations earlier, strengthening customer confidence and positioning GN closer to the point where technical and commercial decisions are made.',
      ],
      metrics: [
        { value: '10+', label: 'Countries activated' },
        { value: '200+', label: 'Procurement, engineering & methods meetings' },
        { value: '270%', label: 'Growth in LinkedIn followers' },
      ],
      outcome:
        'The impact extends beyond visibility. GN is increasingly engaged earlier in project planning, referenced in RFQs and tender documentation, and approached for customised and engineered solutions beyond its standard product range.',
      closer:
        'More than representation. Building preference, presence and commercial momentum.',
    },
  },
  {
    id: 'strategic-procurement-recovery',
    number: '02',
    pillar: 'Solve.',
    tagline: 'Complex challenge. Precise answer.',
    pillarParagraphs: [
      'When the conventional route isn’t delivering, Riviera solves the sourcing, supply, operational and technical challenges holding projects back.',
      'Drawing on deep industry knowledge and an established network of engineering, technical and fabrication partners, we move quickly to assemble the right expertise, equipment and capabilities — precisely matched to what the challenge demands.',
    ],
    pillarCloser: 'Not limited by a catalogue. Focused on the outcome.',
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
    inAction: {
      lead: 'When timing was critical, Riviera found a way.',
      paragraphs: [
        'Following a recommendation from TotalEnergies, Riviera was approached to support Skyborn Renewables’ Yulin project with a time-critical requirement for ten high-capacity lifting slings.',
        'The requirement came at year-end, when manufacturing capacity and lead times were under pressure. Working closely with specialist partners, Riviera aligned the technical requirements, secured production capacity and maintained execution through the holiday period.',
      ],
      metrics: [
        { value: '10', label: 'Custom-manufactured slings' },
        { value: '20M – 28M', label: 'EWL range' },
        { value: '1,400–4,200T', label: 'MBL range' },
        { value: 'Year-end', label: 'Production' },
      ],
      outcome:
        'Ten project-specific slings were manufactured across a highly compressed year-end schedule — precisely matched to the technical requirements and delivered to support project continuity.',
      closer: 'The right capability. Mobilised when it mattered',
    },
  },
  {
    id: 'sustainable-asset-management',
    number: '03',
    pillar: 'Improve.',
    tagline: 'Advanced technology. Real-world impact.',
    pillarParagraphs: [
      'Progress comes from finding better ways to solve real operational challenges.',
      'Riviera identifies and introduces advanced technologies that improve safety, efficiency and performance across demanding environments. Selected for their relevance and real-world value, these technologies expand the solutions available to our clients and strengthen our ability to solve complex challenges.',
    ],
    pillarCloser: 'Technology with purpose. Built to perform.',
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
    inAction: {
      lead: 'When better technology changes the environment.',
      paragraphs: [
        'Riviera identified SafeGlo™ as a technology capable of improving how hazardous working environments are illuminated — combining certified safety, continuous illumination and a flexible design engineered for demanding operating conditions.',
        'Designed for potentially explosive environments, SafeGlo™ replaces conventional point-source lighting with a continuous line of illumination — improving visibility across areas where traditional fixtures can be constrained by location, geometry or coverage.',
        'Its flexible, durable construction supports installation across demanding and difficult-to-access environments, while a 50,000+ hour lifespan and environmental credentials contribute to a more efficient and sustainable approach over the product lifecycle. The underlying specification confirms the long-life design, energy efficiency and resistance to UV, solvents and saltwater.',
      ],
      metrics: [
        { value: 'IECEx · ATEX · ETL', label: 'Global certification' },
        { value: 'Zone 1/2 · 21/22', label: 'Hazardous areas' },
        { value: '50,000+ hrs', label: 'Rated life' },
        { value: 'EPD', label: 'Environmental declaration' },
        { value: 'IP66 / IP67', label: 'Certified' },
        { value: 'IK10', label: 'Impact resistance' },
      ],
      outcome:
        'The difference is visible. A technology selected not because it is new, but because it offers a better way to solve a real operational challenge.',
      closer: 'Technology with purpose. Improvement you can see.',
      link: { label: 'Explore Safe Glo', href: '/safe-glo' },
    },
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
              Our <span className="text-navy">Services.</span>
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
                  className="inline-flex items-center gap-2 border border-hairline bg-stone px-4 py-2 text-sm font-semibold text-navy transition-all duration-[var(--duration-base)] ease-[var(--ease-lift)] hover:-translate-y-0.5 hover:border-navy hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy"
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
          <Fragment key={service.id}>
          <SectionWrapper
            id={service.id}
            className="scroll-mt-28"
            background={onStone ? 'stone' : 'base'}
          >
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className={`lg:col-span-7 ${flipped ? 'lg:order-2' : ''}`}>
                <ScrollReveal>
                  <div className="flex items-center gap-3">
                    <span
                      className={`flex h-9 w-9 flex-shrink-0 items-center justify-center text-navy ${
                        onStone ? 'bg-ivory' : 'bg-sand'
                      }`}
                    >
                      {service.icon}
                    </span>
                    <p className="font-display text-sm font-semibold tracking-[0.14em] text-navy/40">
                      {service.number}{' '}
                      <span className="text-[var(--color-text-muted)]">/ 03</span>
                    </p>
                  </div>
                  <p className={`mt-6 text-2xl text-navy md:text-3xl ${headingStyle}`}>
                    {service.pillar}
                  </p>
                  <h2 className={`mt-2 text-3xl leading-tight md:text-4xl ${headingStyle}`}>
                    {service.title}
                  </h2>
                  <p className="mt-4 font-display text-xl font-semibold tracking-[0.02em] text-navy md:text-2xl">
                    {service.tagline}
                  </p>
                </ScrollReveal>
                <ScrollReveal delay={100}>
                  <div className="mt-6 space-y-5">
                    {service.pillarParagraphs.map((paragraph) => (
                      <p
                        key={paragraph.slice(0, 32)}
                        className="text-base leading-relaxed md:text-lg"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                  <p className="mt-6 border-l-2 border-navy pl-5 text-base font-semibold text-navy md:text-lg">
                    {service.pillarCloser}
                  </p>
                  <div className="mt-8 space-y-5 text-[var(--color-text-body)]">
                    {service.paragraphs.map((paragraph) => (
                      <p
                        key={paragraph.slice(0, 32)}
                        className="text-base leading-relaxed"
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
                      className={`absolute -top-4 h-full w-full border border-navy/25 ${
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

          {/* In Action — the pillar's case study, Strategy 2026 pp. 5-7 */}
          <SectionWrapper background="navy">
            <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
              <div className="lg:col-span-5">
                <ScrollReveal>
                  <span className="brass-rule" aria-hidden="true" />
                  <p className="eyebrow mt-5">
                    {service.pillar.replace('.', '')} / In Action
                  </p>
                  <h3 className={`mt-5 text-2xl leading-snug md:text-3xl ${headingStyle}`}>
                    {service.inAction.lead}
                  </h3>
                </ScrollReveal>
              </div>
              <div className="lg:col-span-7">
                <ScrollReveal delay={100}>
                  <div className="space-y-5">
                    {service.inAction.paragraphs.map((paragraph) => (
                      <p
                        key={paragraph.slice(0, 32)}
                        className="text-base leading-relaxed md:text-lg"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </ScrollReveal>
                <ScrollReveal delay={200}>
                  <dl className="mt-10 grid grid-cols-2 gap-px border border-white/12 bg-white/12 sm:grid-cols-3">
                    {service.inAction.metrics.map((metric) => (
                      <div key={metric.label} className="bg-navy p-5">
                        <dt className="sr-only">{metric.label}</dt>
                        <dd>
                          <span className="block font-display text-lg font-bold leading-tight text-ivory">
                            {metric.value}
                          </span>
                          <span className="mt-2 block text-xs uppercase tracking-[0.14em] text-[var(--color-text-on-dark-muted)]">
                            {metric.label}
                          </span>
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <p className="mt-8 text-base leading-relaxed md:text-lg">
                    {service.inAction.outcome}
                  </p>
                  <p className="mt-6 font-display text-lg font-bold uppercase tracking-[0.02em] text-ivory md:text-xl">
                    {service.inAction.closer}
                  </p>
                  {service.inAction.link && (
                    <div className="mt-8">
                      <Button
                        href={service.inAction.link.href}
                        variant="outline-light"
                      >
                        {service.inAction.link.label}
                      </Button>
                    </div>
                  )}
                </ScrollReveal>
              </div>
            </div>
          </SectionWrapper>
          </Fragment>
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
              <span className="text-brass-deep">Experts.</span>
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <p className="mt-6 text-base leading-relaxed text-[var(--color-text-body)] md:text-lg">
              {ctaBody}
            </p>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <div className="mt-10">
              <Button href="/contact">Contact Us</Button>
            </div>
          </ScrollReveal>
        </div>
      </SectionWrapper>
    </>
  );
}
