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

const headingStyle =
  'font-display font-bold uppercase tracking-[0.02em]';

export default function AboutPage() {
  return (
    <>
      {/* ── 1. Hero / Intro ─────────────────────────────── */}
      <section className="relative overflow-hidden bg-ivory pt-28 pb-16 md:pt-40 md:pb-24">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <ScrollReveal>
                <span className="brass-rule" aria-hidden="true" />
                <p className="eyebrow mt-5">Who We Are</p>
              </ScrollReveal>
              <ScrollReveal delay={100}>
                <h1 className={`mt-4 text-4xl leading-tight md:text-5xl lg:text-6xl ${headingStyle}`}>
                  About Riviera Marine{' '}
                  <span className="text-brass">Solutions.</span>
                </h1>
              </ScrollReveal>
              <ScrollReveal delay={200}>
                <p className="mt-8 text-base leading-relaxed md:text-lg">
                  Headquartered in Singapore, Riviera Marine Solutions is a{' '}
                  <span className="font-semibold text-navy">
                    niche advisory and sourcing house
                  </span>{' '}
                  specialised in the Energy sector. With a strong presence
                  across Asia and Europe&mdash;most notably in{' '}
                  <span className="font-semibold text-navy">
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
                  <span className="inline-flex items-center gap-1.5 bg-sand px-3 py-1 text-xs font-semibold text-navy">
                    {pinIcon}
                    HQ &mdash; Singapore
                  </span>
                  <span className="inline-flex items-center gap-1.5 bg-sand px-3 py-1 text-xs font-semibold text-navy">
                    {pinIcon}
                    Singapore &amp; Paris, France
                  </span>
                </div>
              </ScrollReveal>
            </div>
            <div className="relative lg:col-span-5">
              <ScrollReveal delay={200}>
                {/* Offset brass hairline frame behind the photo */}
                <div className="relative">
                  <div
                    className="absolute -right-4 -top-4 h-full w-full border border-brass"
                    aria-hidden="true"
                  />
                  <div className="relative aspect-[3/4] overflow-hidden">
                    <Image
                      src="/images/offshore-lift.jpg"
                      alt="Heavy-lift crane operation on an offshore energy project"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 40vw"
                      className="img-duotone object-cover"
                    />
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. Brand Promise ────────────────────────────── */}
      <SectionWrapper background="navy">
        <div className="mx-auto max-w-3xl text-center">
          <ScrollReveal>
            <span className="brass-rule mx-auto" aria-hidden="true" />
            <p className="mt-5 text-xs font-semibold uppercase tracking-[0.2em] text-brass-light">
              What We Stand For
            </p>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <h2 className={`mt-6 text-3xl leading-snug md:text-4xl lg:text-5xl ${headingStyle}`}>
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
          </ScrollReveal>
        </div>
      </SectionWrapper>

      {/* ── 3. Who We Work With ─────────────────────────── */}
      <SectionWrapper background="base">
        <div className="mx-auto max-w-3xl text-center">
          <ScrollReveal>
            <span className="brass-rule mx-auto" aria-hidden="true" />
            <p className="eyebrow mt-5">Our Network</p>
            <h2 className={`mt-4 text-3xl md:text-4xl lg:text-5xl ${headingStyle}`}>
              Who We Work With.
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
                  className="border border-hairline bg-stone px-5 py-2.5 text-sm font-semibold text-navy"
                >
                  {partner}
                </span>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </SectionWrapper>

      {/* ── 4. Global Reach ─────────────────────────────── */}
      <SectionWrapper background="stone" wide>
        <ScrollReveal>
          <span className="brass-rule mx-auto" aria-hidden="true" />
          <p className="eyebrow mt-5 text-center">Where We Operate</p>
          <h2 className={`mt-4 text-center text-3xl md:text-4xl lg:text-5xl ${headingStyle}`}>
            Global Reach.
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={100}>
          <div className="mt-12">
            <GlobalReachMap />
          </div>
        </ScrollReveal>
        <ScrollReveal delay={200}>
          <div className="mx-auto mt-8 grid max-w-3xl gap-6 sm:grid-cols-2">
            <div className="border border-hairline bg-ivory p-6">
              <div className="flex items-center gap-2">
                <h3 className="font-display text-lg font-bold">Singapore</h3>
                <span className="bg-navy px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-ivory">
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
                className="mt-2 inline-block text-sm font-semibold text-brass-deep hover:underline"
              >
                +65 8830 2558
              </a>
            </div>
            <div className="border border-hairline bg-ivory p-6">
              <h3 className="font-display text-lg font-bold">Paris</h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-body)]">
                Paris, France
              </p>
            </div>
          </div>
        </ScrollReveal>
      </SectionWrapper>

      {/* ── 5. CTA ──────────────────────────────────────── */}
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
