import type { Metadata } from 'next';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import { GlobalReachMap } from '@/components/about/GlobalReachMap';
import {
  aboutCloser,
  aboutLede,
  aboutParagraphs,
  mission,
  offices,
  threeRs,
  threeRsCloser,
  vision,
} from '@/content/site';

export const metadata: Metadata = {
  title: 'About Us',
  description:
    'Built on decades of hands-on experience across the global energy sector, with deep roots in Oil & Gas and a growing presence in renewable energy.',
  alternates: { canonical: '/about' },
  openGraph: {
    title: 'About Us | Riviera Marine Solutions',
    description:
      'Built on decades of hands-on experience across the global energy sector, with deep roots in Oil & Gas and a growing presence in renewable energy.',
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
                  <span className="text-navy">Solutions.</span>
                </h1>
              </ScrollReveal>
              <ScrollReveal delay={200}>
                <p className="mt-8 font-display text-xl font-bold uppercase tracking-[0.02em] text-navy md:text-2xl">
                  {aboutLede}
                </p>
                {aboutParagraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="mt-5 text-base leading-relaxed md:text-lg"
                  >
                    {paragraph}
                  </p>
                ))}
                <p className="mt-8 text-base font-semibold text-navy md:text-lg">
                  {aboutCloser}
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
                {/* Offset hairline frame behind the photo */}
                <div className="relative">
                  <div
                    className="absolute -right-4 -top-4 h-full w-full border border-navy/25"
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

      {/* ── 2. Vision & Mission ─────────────────────────── */}
      <SectionWrapper background="navy">
        <ScrollReveal>
          <span className="brass-rule mx-auto" aria-hidden="true" />
          <p className="eyebrow mt-5 text-center">Where We Are Going</p>
          <h2 className={`mt-4 text-center text-3xl md:text-4xl lg:text-5xl ${headingStyle}`}>
            Vision &amp; Mission.
          </h2>
        </ScrollReveal>
        <div className="mt-14 grid gap-12 md:grid-cols-2 md:gap-0 md:divide-x md:divide-white/12">
          <ScrollReveal delay={100} className="h-full">
            <div className="h-full md:pr-10 lg:pr-14">
              <h3 className={`text-2xl md:text-3xl ${headingStyle}`}>
                Our Vision.
              </h3>
              <p className="mt-5 text-base leading-relaxed md:text-lg">{vision}</p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={200} className="h-full">
            <div className="h-full md:pl-10 lg:pl-14">
              <h3 className={`text-2xl md:text-3xl ${headingStyle}`}>
                Our Mission.
              </h3>
              <p className="mt-5 text-base leading-relaxed md:text-lg">{mission}</p>
            </div>
          </ScrollReveal>
        </div>
      </SectionWrapper>

      {/* ── 2b. The Riviera 3Rs ─────────────────────────── */}
      <SectionWrapper background="stone">
        <div className="mx-auto max-w-3xl text-center">
          <ScrollReveal>
            <span className="brass-rule mx-auto" aria-hidden="true" />
            <p className="eyebrow mt-5">
              What We Stand For
            </p>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <h2 className={`mt-6 text-3xl leading-snug md:text-4xl lg:text-5xl ${headingStyle}`}>
              {threeRs.map((r, i) => (
                <span key={r.word}>
                  <span className="underline decoration-brass-deep decoration-[3px] underline-offset-[0.3em]">
                    {r.word}
                  </span>
                  {i < threeRs.length - 1 ? ', ' : '.'}
                </span>
              ))}
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={200}>
            <div className="mt-8 space-y-3 text-base leading-relaxed md:text-lg">
              {threeRs.map((r) => (
                <p key={r.word}>{r.line}</p>
              ))}
            </div>
            <p className="mt-8 font-display text-xl font-bold uppercase tracking-[0.02em] text-navy md:text-2xl">
              {threeRsCloser}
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
            {offices.map((office) => (
              <div
                key={office.id}
                className="border border-hairline bg-ivory p-6"
              >
                <div className="flex items-center gap-2">
                  <h3 className="font-display text-lg font-bold">
                    {office.city}
                  </h3>
                  {office.id === 'singapore' && (
                    <span className="bg-navy px-1.5 py-0.5 text-[10px] font-bold tracking-wide text-ivory">
                      HQ
                    </span>
                  )}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-[var(--color-text-body)]">
                  {office.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </p>
                <a
                  href={office.phoneHref}
                  className="mt-2 inline-block text-sm font-semibold text-navy underline underline-offset-4 decoration-navy/30 hover:decoration-navy"
                >
                  {office.phone}
                </a>
              </div>
            ))}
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
              <span className="text-brass-deep">Experts.</span>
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
