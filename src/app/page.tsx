import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { StatCard } from '@/components/home/StatCard';
import { FeedbackCarousel } from '@/components/home/FeedbackCarousel';

const stats = [
  { label: 'Combined experience of', value: 50, suffix: '+', unit: 'years' },
  { label: 'Loaded, lashed & delivered', value: 140, suffix: '+', unit: 'containers' },
  { label: 'Satisfied', value: 100, suffix: '+', unit: 'clients' },
  { label: 'Mobilised successfully', value: 25, suffix: '+', unit: 'ECPI projects' },
  { label: 'Response time of', value: 12, prefix: '< ', unit: 'hours' },
] as const;

const services = [
  {
    title: 'Global Market Access',
    description:
      "Expanding your brand's reach and recognition in existing and new markets through our extensive global network.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
  {
    title: 'Strategic Procurement Recovery',
    description:
      'Helping distressed projects regain control of procurement and restore momentum with tailored asset access.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
        <circle cx="12" cy="5" r="3" />
        <path d="M12 8v13" />
        <path d="M5 12H2a10 10 0 0 0 20 0h-3" />
      </svg>
    ),
  },
  {
    title: 'Sustainable Asset Management Programs',
    description:
      'Optimising asset value across the full lifecycle with responsible buyback and refurbishment.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5" aria-hidden="true">
        <path d="M21 12a9 9 0 1 1-2.64-6.36" />
        <path d="M21 3v6h-6" />
      </svg>
    ),
  },
] as const;

const caseStudies = [
  {
    title: 'Offshore Container – Hazardous Zone',
    location: 'Offshore, Thailand',
    client: 'UK Subsea Equipment Manufacturer',
    equipment: 'Certified Electrical 10FT Offshore DNV Workshop Container',
  },
  {
    title: 'Mooring Buoys – Testing Application',
    location: 'Offshore, Singapore',
    client: 'Dutch EPCI Contractor',
    equipment: '60 Pieces of Mooring Buoy',
  },
  {
    title: 'Vessel Support',
    location: 'Shipyard, Singapore',
    client: 'Vessel Owner, Netherlands',
    equipment: 'Yokohama Fenders, 3.3m x 6.5mtr',
  },
] as const;

export default function Home() {
  return (
    <>
      {/* ── 1. Hero ─────────────────────────────────────── */}
      <section className="relative overflow-hidden bg-white pt-28 pb-16 md:pt-36 md:pb-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <ScrollReveal>
                <p className="text-sm font-sans font-semibold uppercase tracking-widest text-[var(--color-blue-royal)]">
                  Riviera Marine Solutions
                </p>
              </ScrollReveal>
              <ScrollReveal delay={100}>
                <h1 className="mt-4 font-display text-4xl font-bold leading-tight sm:text-5xl md:text-6xl lg:text-6xl xl:text-7xl">
                  Your Gateway to the{' '}
                  <span className="brand-gradient-text">Energy Industry</span>
                </h1>
              </ScrollReveal>
              <ScrollReveal delay={200}>
                <p className="mt-6 text-lg md:text-xl font-medium text-[var(--color-text-body)]">
                  Reliability, Reactivity, and Responsiveness.
                </p>
                <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                  <Button href="/contact">Contact Us</Button>
                  <Button href="/our-services" variant="secondary">
                    Our Services
                  </Button>
                </div>
              </ScrollReveal>
            </div>
            <div className="relative lg:col-span-6">
              {/* Soft periwinkle glow behind the image card */}
              <div
                className="pointer-events-none absolute -top-10 -right-10 h-72 w-72 rounded-full bg-[var(--color-periwinkle)]/25 blur-3xl"
                aria-hidden="true"
              />
              <ScrollReveal delay={200}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-xl">
                  <Image
                    src="/images/hero-offshore.jpg"
                    alt="Offshore wind farm installation with a heavy-lift crane vessel at sea"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. Impact / Stats ───────────────────────────── */}
      <SectionWrapper background="off-white">
        <ScrollReveal>
          <h2 className="mx-auto max-w-3xl text-center font-display text-3xl font-bold md:text-4xl">
            Transforming Energy: Our Impact Through Innovative Solutions and
            Proven Results
          </h2>
        </ScrollReveal>
        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {stats.map((stat, i) => (
            <ScrollReveal key={stat.unit} delay={(i % 3) * 100} className="h-full">
              <StatCard {...stat} />
            </ScrollReveal>
          ))}
          <ScrollReveal delay={200} className="h-full">
            <div className="relative h-full min-h-[220px] overflow-hidden rounded-xl">
              <Image
                src="/images/stats-mobilisation.jpg"
                alt="Aerial view of an offshore mobilisation project at sea"
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"
                aria-hidden="true"
              />
              <p className="absolute bottom-4 right-4 text-xs italic text-white">
                Mobilisation Project OWF Yulin, Taiwan, 2024
              </p>
            </div>
          </ScrollReveal>
        </div>
      </SectionWrapper>

      {/* ── 3. About intro ──────────────────────────────── */}
      <SectionWrapper background="white">
        <div className="mx-auto max-w-3xl text-center">
          <ScrollReveal>
            <p className="text-sm font-sans font-semibold uppercase tracking-widest text-[var(--color-blue-royal)]">
              Who We Are
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold md:text-4xl lg:text-5xl">
              About Us
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <p className="mt-8 text-base leading-relaxed md:text-lg">
              Headquartered in Singapore, Riviera Marine Solutions is a{' '}
              <span className="font-semibold text-[var(--color-blue)]">
                niche advisory and sourcing house
              </span>{' '}
              specialised in the Energy sector. With a strong presence across
              Asia and Europe&mdash;most notably in{' '}
              <span className="font-semibold text-[var(--color-blue)]">
                Singapore and Paris, France
              </span>{' '}
              - we strive to add tangible value to your business, streamline
              project mobilisations, and foster meaningful industry
              connections.
            </p>
            <p className="mt-5 text-base leading-relaxed md:text-lg">
              Backed by decades of expertise in the Oil &amp; Gas industry, our
              dynamic and forward-thinking team brings deep industry knowledge
              and a vast global network. We work closely with Operators, EPCI
              Contractors, Vessel &amp; Tug Owners, and a diverse range of
              Installation Aids &amp; Marine Support Partners.
            </p>
            <p className="mt-5 text-base leading-relaxed md:text-lg">
              This extensive reach enables us to deliver tailored solutions
              that are both strategically informed and grounded in real-world
              industry connections.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <div className="mt-10">
              <Button href="/about" variant="secondary">
                About Us
              </Button>
            </div>
          </ScrollReveal>
        </div>
      </SectionWrapper>

      {/* ── 4. Services preview ─────────────────────────── */}
      <SectionWrapper background="off-white">
        <ScrollReveal>
          <p className="text-center text-sm font-sans font-semibold uppercase tracking-widest text-[var(--color-blue-royal)]">
            What We Do
          </p>
          <h2 className="mt-4 text-center font-display text-3xl font-bold md:text-4xl lg:text-5xl">
            Our Services
          </h2>
        </ScrollReveal>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {services.map((service, i) => (
            <ScrollReveal key={service.title} delay={i * 100} className="h-full">
              <Link
                href="/our-services"
                className="group flex h-full flex-col rounded-xl border border-[var(--color-grey-100)] bg-white p-8 transition-all duration-[var(--duration-base)] ease-[var(--ease-lift)] hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-blue-royal)]"
              >
                <div className="flex items-start gap-3">
                  <span className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-lg bg-[var(--color-off-white)] text-[var(--color-blue)]">
                    {service.icon}
                  </span>
                  <h3 className="font-display text-lg font-bold leading-snug">
                    {service.title}
                  </h3>
                </div>
                <p className="mt-4 flex-grow text-sm leading-relaxed text-[var(--color-text-body)]">
                  {service.description}
                </p>
                <span className="mt-6 inline-flex items-center gap-1 text-sm font-semibold text-[var(--color-blue-royal)]">
                  Learn More
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-4 w-4 transition-transform duration-[var(--duration-base)] group-hover:translate-x-1"
                    aria-hidden="true"
                  >
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </span>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </SectionWrapper>

      {/* ── 5. Why Riviera Marine ───────────────────────── */}
      <SectionWrapper background="accent">
        <div className="mx-auto max-w-3xl text-center">
          <ScrollReveal>
            <p className="text-sm font-sans font-semibold uppercase tracking-widest text-[var(--color-blue-royal)]">
              Why Riviera Marine
            </p>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <p className="mt-6 font-display text-3xl font-bold leading-tight md:text-4xl lg:text-5xl">
              <span className="text-[var(--color-blue)]">Reliability</span>,{' '}
              <span className="text-[var(--color-blue)]">Reactivity</span>, and{' '}
              <span className="text-[var(--color-blue)]">Responsiveness</span>.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <p className="mt-8 text-base leading-relaxed text-[var(--color-text-body)] md:text-lg">
              Partnering with Riviera Marine Solution means more than engaging
              a niche advisory&mdash;it means entrusting a team that is fully
              invested in your success, delivering solutions that drive
              excellence and operational efficiency.
            </p>
          </ScrollReveal>
        </div>
      </SectionWrapper>

      {/* ── 6. Case Studies preview ─────────────────────── */}
      <SectionWrapper background="white">
        <ScrollReveal>
          <p className="text-center text-sm font-sans font-semibold uppercase tracking-widest text-[var(--color-blue-royal)]">
            Track Record
          </p>
          <h2 className="mt-4 text-center font-display text-3xl font-bold md:text-4xl lg:text-5xl">
            Case Studies
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-center text-base text-[var(--color-text-muted)] md:text-lg">
            Selected Project Experience
          </p>
        </ScrollReveal>
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {caseStudies.map((study, i) => (
            <ScrollReveal key={study.title} delay={i * 100} className="h-full">
              <Link
                href="/case-studies"
                className="group flex h-full flex-col rounded-xl border border-[var(--color-grey-100)] bg-white p-8 transition-all duration-[var(--duration-base)] ease-[var(--ease-lift)] hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-blue-royal)]"
              >
                <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-[var(--color-off-white)] px-3 py-1 text-xs font-semibold text-[var(--color-blue)]">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-3 w-3"
                    aria-hidden="true"
                  >
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                  {study.location}
                </span>
                <h3 className="mt-4 font-display text-lg font-bold leading-snug">
                  {study.title}
                </h3>
                <dl className="mt-4 flex-grow space-y-2 text-sm text-[var(--color-text-body)]">
                  <div>
                    <dt className="font-semibold text-[var(--color-text-primary)]">
                      Client
                    </dt>
                    <dd>{study.client}</dd>
                  </div>
                  <div>
                    <dt className="font-semibold text-[var(--color-text-primary)]">
                      Equipment
                    </dt>
                    <dd>{study.equipment}</dd>
                  </div>
                </dl>
              </Link>
            </ScrollReveal>
          ))}
        </div>
        <ScrollReveal delay={200}>
          <div className="mt-12 text-center">
            <Button href="/case-studies" variant="secondary">
              View Case Studies
            </Button>
          </div>
        </ScrollReveal>
      </SectionWrapper>

      {/* ── 7. Client Feedback ──────────────────────────── */}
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

      {/* ── 8. CTA band ─────────────────────────────────── */}
      <SectionWrapper background="white">
        <div className="mx-auto max-w-3xl text-center">
          <ScrollReveal>
            <h2 className="font-display text-3xl font-bold md:text-4xl lg:text-5xl">
              Connect with Industry Experts
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <p className="mt-6 text-base leading-relaxed text-[var(--color-text-body)] md:text-lg">
              Whether you need global market access, procurement recovery, or
              sustainable asset management &mdash; our team is ready.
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
