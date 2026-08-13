import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { StatCard } from '@/components/home/StatCard';
import { FeedbackSection } from '@/components/home/FeedbackSection';
import { WaterRippleHero } from '@/components/home/WaterRippleHero';

const stats = [
  { label: 'Combined experience of', value: 50, suffix: '+', unit: 'years' },
  { label: 'Loaded, lashed & delivered', value: 140, suffix: '+', unit: 'containers' },
  { label: 'Satisfied', value: 100, suffix: '+', unit: 'clients' },
  { label: 'Mobilised successfully', value: 25, suffix: '+', unit: 'ECPI projects' },
  { label: 'Response time of', value: 12, prefix: '< ', unit: 'hours' },
] as const;

/* The three services, reframed under the Strategy 2026 pillars:
   SOLVE. → Strategic Procurement Recovery, GROW. → Global Market Access,
   IMPROVE. → Sustainable Asset Management Programs. */
const pillars = [
  {
    pillar: 'Solve.',
    title: 'Strategic Procurement Recovery',
    href: '/our-services#strategic-procurement-recovery',
    description:
      'Helping distressed projects regain control of procurement and restore momentum with tailored asset access.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8" aria-hidden="true">
        <circle cx="12" cy="5" r="3" />
        <path d="M12 8v13" />
        <path d="M5 12H2a10 10 0 0 0 20 0h-3" />
      </svg>
    ),
  },
  {
    pillar: 'Grow.',
    title: 'Global Market Access',
    href: '/our-services#global-market-access',
    description:
      "Expanding your brand's reach and recognition in existing and new markets through our extensive global network.",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    ),
  },
  {
    pillar: 'Improve.',
    title: 'Sustainable Asset Management Programs',
    href: '/our-services#sustainable-asset-management',
    description:
      'Optimising asset value across the full lifecycle with responsible buyback and refurbishment.',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-8 w-8" aria-hidden="true">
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

const headingStyle =
  'font-display font-bold uppercase tracking-[0.02em]';

export default function Home() {
  return (
    <>
      {/* ── 1. Hero — full-bleed water photo with interactive ripple ── */}
      <WaterRippleHero>
        <div className="mx-auto w-full max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <ScrollReveal>
              <span className="brass-rule" aria-hidden="true" />
              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-brass-light">
                Riviera Marine Solutions
              </p>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <h1
                className={`mt-5 text-4xl leading-[1.08] text-ivory sm:text-5xl md:text-6xl xl:text-7xl ${headingStyle}`}
              >
                Mobilising Success,{' '}
                <span className="text-brass">Together.</span>
              </h1>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--color-text-on-dark-muted)] md:text-xl">
                We solve complex challenges, grow opportunities and improve
                operations for our clients across the globe.
              </p>
              <div className="mt-10 flex flex-col gap-4 sm:flex-row">
                <Button href="/contact" variant="brass">
                  Contact Us
                </Button>
                <Button href="/about" variant="outline-light">
                  About Us
                </Button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </WaterRippleHero>

      {/* ── 2. Stat band — the counters stay on page one ── */}
      <SectionWrapper background="base">
        <ScrollReveal>
          <h2 className={`mx-auto max-w-3xl text-center text-2xl md:text-3xl ${headingStyle}`}>
            Proven Results. Measurable Impact.
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={100}>
          <div className="mt-10 grid grid-cols-2 border-y border-hairline md:grid-cols-5 md:divide-x md:divide-hairline">
            {stats.map((stat) => (
              <StatCard key={stat.unit} {...stat} />
            ))}
          </div>
        </ScrollReveal>
      </SectionWrapper>

      {/* ── 3. About intro ──────────────────────────────── */}
      <SectionWrapper background="base">
        <div className="mx-auto max-w-3xl text-center">
          <ScrollReveal>
            <span className="brass-rule mx-auto" aria-hidden="true" />
            <p className="eyebrow mt-5">Who We Are</p>
            <h2 className={`mt-4 text-3xl md:text-4xl lg:text-5xl ${headingStyle}`}>
              About Us.
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <p className="mt-8 text-base leading-relaxed md:text-lg">
              Headquartered in Singapore, Riviera Marine Solutions is a{' '}
              <span className="font-semibold text-navy">
                niche advisory and sourcing house
              </span>{' '}
              specialised in the Energy sector. With a strong presence across
              Asia and Europe&mdash;most notably in{' '}
              <span className="font-semibold text-navy">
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

      {/* ── 4. Pillars — Solve. Grow. Improve. ──────────── */}
      <SectionWrapper background="stone">
        <ScrollReveal>
          <span className="brass-rule mx-auto" aria-hidden="true" />
          <p className="eyebrow mt-5 text-center">What We Do</p>
          <h2 className={`mt-4 text-center text-3xl md:text-4xl lg:text-5xl ${headingStyle}`}>
            Our Services.
          </h2>
        </ScrollReveal>
        <div className="mt-14 grid grid-cols-1 gap-12 md:grid-cols-3 md:gap-0 md:divide-x md:divide-hairline">
          {pillars.map((pillar, i) => (
            <ScrollReveal key={pillar.title} delay={i * 100} className="h-full">
              <div className="flex h-full flex-col md:px-8 lg:px-10">
                <p className="font-display text-sm font-semibold tracking-[0.14em] text-brass">
                  0{i + 1} <span className="text-[var(--color-text-muted)]">/ 03</span>
                </p>
                <span className="mt-6 text-brass">{pillar.icon}</span>
                <h3 className={`mt-5 text-2xl md:text-3xl ${headingStyle}`}>
                  {pillar.pillar}
                </h3>
                <p className="mt-2 text-sm font-semibold uppercase tracking-[0.14em] text-[var(--color-text-primary)]">
                  {pillar.title}
                </p>
                <p className="mt-4 flex-grow text-sm leading-relaxed text-[var(--color-text-body)]">
                  {pillar.description}
                </p>
                <Link
                  href={pillar.href}
                  className="link-tracked group mt-8 inline-flex items-center gap-2 transition-colors duration-[var(--duration-fast)] hover:text-brass focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy"
                >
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
                </Link>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </SectionWrapper>

      {/* ── 5. Navy band — brand promise ────────────────── */}
      <SectionWrapper background="navy">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <div>
            <ScrollReveal>
              <span className="brass-rule" aria-hidden="true" />
              <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-brass-light">
                Why Riviera Marine
              </p>
            </ScrollReveal>
            <ScrollReveal delay={100}>
              <h2 className={`mt-5 text-3xl leading-snug md:text-4xl ${headingStyle}`}>
                <span className="underline decoration-brass decoration-[3px] underline-offset-[0.3em]">Reliability</span>,{' '}
                <span className="underline decoration-brass decoration-[3px] underline-offset-[0.3em]">Reactivity</span>, and{' '}
                <span className="underline decoration-brass decoration-[3px] underline-offset-[0.3em]">Responsiveness</span>.
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <p className="mt-8 text-base leading-relaxed md:text-lg">
                Partnering with Riviera Marine Solution means more than engaging
                a niche advisory&mdash;it means entrusting a team that is fully
                invested in your success, delivering solutions that drive
                excellence and operational efficiency.
              </p>
              <div className="mt-10">
                <Button href="/contact" variant="brass">
                  Get In Touch
                </Button>
              </div>
            </ScrollReveal>
          </div>
          <ScrollReveal delay={200}>
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
                src="/images/stats-mobilisation.jpg"
                alt="Aerial view of an offshore mobilisation project at sea"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="img-duotone object-cover"
              />
              <div
                className="absolute inset-0 bg-gradient-to-t from-navy/70 via-transparent to-transparent"
                aria-hidden="true"
              />
              <p className="absolute bottom-4 right-4 text-xs italic text-white">
                Mobilisation Project OWF Yulin, Taiwan, 2024
              </p>
            </div>
          </ScrollReveal>
        </div>
      </SectionWrapper>

      {/* ── 6. Case Studies preview ─────────────────────── */}
      <SectionWrapper background="base">
        <ScrollReveal>
          <span className="brass-rule mx-auto" aria-hidden="true" />
          <p className="eyebrow mt-5 text-center">Track Record</p>
          <h2 className={`mt-4 text-center text-3xl md:text-4xl lg:text-5xl ${headingStyle}`}>
            Case Studies.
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
                className="group flex h-full flex-col border border-hairline bg-ivory p-8 transition-all duration-[var(--duration-base)] ease-[var(--ease-lift)] hover:-translate-y-1 hover:border-brass hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-navy"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex w-fit items-center gap-1.5 bg-sand px-3 py-1 text-xs font-semibold text-navy">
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
                  <span className="font-display text-sm font-semibold tracking-[0.14em] text-brass">
                    0{i + 1}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-lg font-bold leading-snug">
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
      <FeedbackSection />

      {/* ── 8. CTA band ─────────────────────────────────── */}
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
