import type { Metadata } from 'next';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { GlobalReachMap } from '@/components/about/GlobalReachMap';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Headquartered in Singapore, Riviera Marine Solutions is a niche advisory and sourcing house specialised in the Energy sector.',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About Us | Riviera Marine Solutions',
    description:
      'Headquartered in Singapore, Riviera Marine Solutions is a niche advisory and sourcing house specialised in the Energy sector.',
    url: '/about',
  },
};

const partnerTypes = [
  'Operators',
  'EPCI Contractors',
  'Vessel & Tug Owners',
  'Installation Aids & Marine Support Partners',
] as const;

const pinIcon = (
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
);

export default function AboutPage() {
  return (
    <>
      {/* ── 1. Hero / Intro ─────────────────────────────── */}
      <section className="relative overflow-hidden bg-white pt-28 pb-16 md:pt-40 md:pb-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ScrollReveal>
                <p className="text-sm font-sans font-semibold uppercase tracking-widest text-[var(--color-blue-royal)]">
                  Who We Are
                </p>
              </ScrollReveal>
              <ScrollReveal delay={100}>
                <h1 className="mt-4 font-display text-4xl font-bold leading-tight md:text-5xl lg:text-6xl">
                  About Riviera Marine Solutions
                </h1>
              </ScrollReveal>
              <ScrollReveal delay={200}>
                <p className="mt-8 text-base leading-relaxed md:text-lg">
                  Headquartered in Singapore, Riviera Marine Solutions is a{' '}
                  <span className="font-semibold text-[var(--color-blue)]">
                    niche advisory and sourcing house
                  </span>{' '}
                  specialised in the Energy sector. With a strong presence
                  across Asia and Europe&mdash;most notably in{' '}
                  <span className="font-semibold text-[var(--color-blue)]">
                    Singapore and Paris, France
                  </span>{' '}
                  - we strive to add tangible value to your business,
                  streamline project mobilisations, and foster meaningful
                  industry connections.
                </p>
                <p className="mt-5 text-base leading-relaxed md:text-lg">
                  Backed by decades of expertise in the Oil &amp; Gas industry,
                  our dynamic and forward-thinking team brings deep industry
                  knowledge and a vast global network. We work closely with
                  Operators, EPCI Contractors, Vessel &amp; Tug Owners, and a
                  diverse range of Installation Aids &amp; Marine Support
                  Partners.
                </p>
                <p className="mt-5 text-base leading-relaxed md:text-lg">
                  This extensive reach enables us to deliver tailored solutions
                  that are both strategically informed and grounded in
                  real-world industry connections.
                </p>
              </ScrollReveal>
              <ScrollReveal delay={300}>
                <div className="mt-8 flex flex-wrap gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-off-white)] px-3 py-1 text-xs font-semibold text-[var(--color-blue)]">
                    {pinIcon}
                    HQ &mdash; Singapore
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-off-white)] px-3 py-1 text-xs font-semibold text-[var(--color-blue)]">
                    {pinIcon}
                    Singapore &amp; Paris, France
                  </span>
                </div>
              </ScrollReveal>
            </div>
            <div className="relative lg:col-span-5">
              <div
                className="pointer-events-none absolute -top-10 -right-10 h-72 w-72 rounded-full bg-[var(--color-periwinkle)]/25 blur-3xl"
                aria-hidden="true"
              />
              <ScrollReveal delay={200}>
                <div className="relative aspect-[3/4] overflow-hidden rounded-2xl shadow-xl">
                  <Image
                    src="/images/offshore-lift.jpg"
                    alt="Heavy-lift crane operation on an offshore energy project"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. Brand Promise ────────────────────────────── */}
      <SectionWrapper background="accent">
        <div className="mx-auto max-w-3xl text-center">
          <ScrollReveal>
            <p className="text-sm font-sans font-semibold uppercase tracking-widest text-[var(--color-blue-royal)]">
              What We Stand For
            </p>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <h2 className="mt-6 font-display text-3xl font-bold leading-tight md:text-4xl lg:text-5xl">
              <span className="text-[var(--color-blue)]">Reliability</span>,{' '}
              <span className="text-[var(--color-blue)]">Reactivity</span>, and{' '}
              <span className="text-[var(--color-blue)]">Responsiveness</span>.
            </h2>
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

      {/* ── 3. Who We Work With ─────────────────────────── */}
      <SectionWrapper background="white">
        <div className="mx-auto max-w-3xl text-center">
          <ScrollReveal>
            <p className="text-sm font-sans font-semibold uppercase tracking-widest text-[var(--color-blue-royal)]">
              Our Network
            </p>
            <h2 className="mt-4 font-display text-3xl font-bold md:text-4xl lg:text-5xl">
              Who We Work With
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <p className="mt-8 text-base leading-relaxed md:text-lg">
              We work closely with Operators, EPCI Contractors, Vessel &amp;
              Tug Owners, and a diverse range of Installation Aids &amp;
              Marine Support Partners.
            </p>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              {partnerTypes.map((partner) => (
                <span
                  key={partner}
                  className="rounded-full border border-[var(--color-grey-100)] bg-[var(--color-off-white)] px-5 py-2.5 text-sm font-semibold text-[var(--color-blue)]"
                >
                  {partner}
                </span>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </SectionWrapper>

      {/* ── 4. Global Reach ─────────────────────────────── */}
      <SectionWrapper background="off-white" wide>
        <ScrollReveal>
          <p className="text-center text-sm font-sans font-semibold uppercase tracking-widest text-[var(--color-blue-royal)]">
            Where We Operate
          </p>
          <h2 className="mt-4 text-center font-display text-3xl font-bold md:text-4xl lg:text-5xl">
            Global Reach
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={100}>
          <div className="mt-12">
            <GlobalReachMap />
          </div>
        </ScrollReveal>
        <ScrollReveal delay={200}>
          <div className="mx-auto mt-8 grid max-w-3xl gap-6 sm:grid-cols-2">
            <div className="rounded-xl border border-[var(--color-grey-100)] bg-white p-6">
              <div className="flex items-center gap-2">
                <h3 className="font-display text-lg font-bold">Singapore</h3>
                <span className="rounded bg-[var(--color-blue)] px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-white">
                  HQ
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-body)]">
                The Gateway East, 152 Beach Road, #10-07,
                <br />
                Singapore 189720
              </p>
              <a
                href="tel:+6588302558"
                className="mt-2 inline-block text-sm font-semibold text-[var(--color-blue-royal)] hover:underline"
              >
                +65 8830 2558
              </a>
            </div>
            <div className="rounded-xl border border-[var(--color-grey-100)] bg-white p-6">
              <h3 className="font-display text-lg font-bold">Paris</h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-body)]">
                Paris, France
              </p>
            </div>
          </div>
        </ScrollReveal>
      </SectionWrapper>

      {/* ── 5. CTA ──────────────────────────────────────── */}
      <SectionWrapper background="white">
        <div className="mx-auto max-w-3xl text-center">
          <ScrollReveal>
            <h2 className="font-display text-3xl font-bold md:text-4xl lg:text-5xl">
              Connect with Industry Experts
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
