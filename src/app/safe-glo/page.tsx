import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Barlow_Condensed } from 'next/font/google';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { TaglineRotator } from '@/components/safe-glo/TaglineRotator';

export const metadata: Metadata = {
  title: 'Safe Glo',
  description:
    'SafeGlo™ Series — explosion-proof LED flexible strip lighting for hazardous areas.',
  alternates: { canonical: '/safe-glo' },
  openGraph: {
    title: 'Safe Glo | Riviera Marine Solutions',
    description:
      'SafeGlo™ Series — explosion-proof LED flexible strip lighting for hazardous areas.',
    url: '/safe-glo',
  },
};

// The original safeglolight.com is set entirely in Barlow Condensed —
// loaded here (module scope) and applied to the page wrapper so it stays
// scoped to this route.
const barlow = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
});

// Safe Glo keeps its own black / metallic-gold / white palette, scoped to
// this route. Gold measured from safeglolight.com computed styles
// (rgb(218,184,102)); black per DESIGN_GUIDELINE.md.
const GOLD = '#DAB866';
const BLACK = '#0D0D0D';

// All copy verbatim from safeglolight.com (Playwright capture 2026-07-23,
// scratchpad safeglo-text.txt → CONTENT.md).
const INDUSTRIES = [
  { label: 'Oil & Gas', icon: '/images/safe-glo/icon-oil-gas.png' },
  { label: 'Energy', icon: '/images/safe-glo/icon-energy.png' },
  { label: 'Industrial', icon: '/images/safe-glo/icon-industrial.png' },
  { label: 'Mining', icon: '/images/safe-glo/icon-mining.png' },
  { label: 'Food', icon: '/images/safe-glo/icon-food.png' },
  { label: 'Farming', icon: '/images/safe-glo/icon-farming.png' },
];

const BENEFITS = ['One Key. Total Control.', 'No More Budget Burn', 'Rock-Solid Durability'];

const SUSTAINABILITY = [
  'Reduced Material Use',
  'Energy Efficiency in Manufacturing',
  'Sustainable Packaging',
  'Extended Product Lifespan',
  'Recyclable Components',
];

/* Certification and rated-performance figures, verbatim from the Riviera
   Strategy 2026 brief (p7, "IMPROVE / In Action"). */
const CERTIFICATIONS = [
  { value: 'IECEx · ATEX · ETL', label: 'Global certification' },
  { value: 'Zone 1/2 · 21/22', label: 'Hazardous areas' },
  { value: '50,000+ hrs', label: 'Rated life' },
  { value: 'EPD', label: 'Environmental declaration' },
  { value: 'IP66 / IP67', label: 'Certified' },
  { value: 'IK10', label: 'Impact resistance' },
];

/* Riviera's own framing of the product line — Strategy 2026, p7. */
const RIVIERA_PARAGRAPHS = [
  'Riviera identified SafeGlo™ as a technology capable of improving how hazardous working environments are illuminated — combining certified safety, continuous illumination and a flexible design engineered for demanding operating conditions.',
  'Designed for potentially explosive environments, SafeGlo™ replaces conventional point-source lighting with a continuous line of illumination — improving visibility across areas where traditional fixtures can be constrained by location, geometry or coverage.',
  'Its flexible, durable construction supports installation across demanding and difficult-to-access environments, while a 50,000+ hour lifespan and environmental credentials contribute to a more efficient and sustainable approach over the product lifecycle. The underlying specification confirms the long-life design, energy efficiency and resistance to UV, solvents and saltwater.',
];

const CLOSING_BULLETS = [
  'Get a solution tailored to YOUR industry.',
  'Eliminate risk. Cut costs. Work smarter.',
  'Discover how one key changes everything.',
];

export default function SafeGloPage() {
  return (
    <div className={barlow.className} style={{ backgroundColor: BLACK }}>
      {/* Hero — night-lit hazardous-area installation (frame from the
          safeglolight.com hero video) */}
      <section className="relative flex min-h-[72vh] items-end overflow-hidden pt-20 md:min-h-[80vh]">
        <Image
          src="/images/safe-glo/hero-industrial.jpg"
          alt="Industrial storage tanks at night, ringed with SafeGlo LED strip lighting"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(13,13,13,0.55) 0%, rgba(13,13,13,0.15) 45%, rgba(13,13,13,0.92) 100%)',
          }}
        />
        <div className="relative mx-auto w-full max-w-6xl px-6 pb-14 sm:px-8 md:pb-20 lg:px-12">
          <ScrollReveal>
            <Image
              src="/images/safe-glo/safeglo-logo.png"
              alt="SafeGlo"
              width={180}
              height={60}
              className="h-12 w-auto md:h-14"
            />
            <p
              className="mt-5 text-sm font-semibold uppercase tracking-[0.2em]"
              style={{ color: GOLD }}
            >
              Represented by Riviera Marine Solutions
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Intro — SafeGlo™ Series + rotating tagline / Solving the Cause */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 sm:px-8 md:grid-cols-2 md:gap-16 lg:px-12">
          <ScrollReveal>
            <div className="text-center md:text-left">
              <h1 className="text-4xl font-bold text-[#2b2b2b] md:text-5xl lg:text-6xl">
                SafeGlo™ Series
              </h1>
              <TaglineRotator className="mt-4 text-2xl font-medium md:text-3xl [color:#DAB866]" />
              <div
                className="mx-auto mt-6 h-px w-40 md:mx-0"
                style={{ backgroundColor: GOLD }}
              />
            </div>
          </ScrollReveal>
          <ScrollReveal delay={120}>
            <h2 className="text-3xl font-semibold leading-tight md:text-4xl" style={{ color: GOLD }}>
              Solving the Cause,
              <br />
              Not the Problem
            </h2>
            <p className="mt-4 text-lg font-semibold text-[#2b2b2b]">
              Counteracting Explosive Hazards at Their Source
            </p>
            <div className="mt-4 space-y-3 text-lg leading-relaxed text-[#424242]">
              <p>
                Engineered to tackle the real root of hazardous incidents; improper and
                inadequate lighting.
              </p>
              <p>SafeGlo™ delivers precise, elongated illumination where it matters most.</p>
              <p>
                Because when visibility fails in volatile environments, everything else is
                at risk.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Industries served — gold icon strip */}
      <section className="bg-white pb-16 md:pb-24">
        <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
          <ScrollReveal>
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
              {INDUSTRIES.map((industry) => (
                <div
                  key={industry.label}
                  className="flex aspect-square flex-col items-center justify-center gap-3 rounded-lg border p-4 transition-colors duration-[var(--duration-base)] hover:bg-[#FBF6EA]"
                  style={{ borderColor: `${GOLD}66` }}
                >
                  <Image
                    src={industry.icon}
                    alt=""
                    width={64}
                    height={64}
                    sizes="64px"
                    className="h-14 w-14 object-contain md:h-16 md:w-16"
                  />
                  <span className="text-base font-medium text-[#424242]">{industry.label}</span>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Why SafeGlo */}
      <section className="bg-white pb-16 md:pb-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 sm:px-8 md:grid-cols-2 md:gap-16 lg:px-12">
          <ScrollReveal>
            <div className="relative pb-16 pr-8 md:pb-20">
              <Image
                src="/images/safe-glo/tunnel.jpg"
                alt="SafeGlo LED strip lighting running through an industrial tunnel"
                width={1536}
                height={1024}
                sizes="(min-width: 768px) 45vw, 90vw"
                className="rounded-xl object-cover"
              />
              <Image
                src="/images/safe-glo/strip-closeup.jpg"
                alt="Close-up of a SafeGlo flexible LED strip light"
                width={1536}
                height={1024}
                sizes="(min-width: 768px) 25vw, 50vw"
                className="absolute bottom-0 right-0 w-1/2 rounded-xl border-4 border-white object-cover shadow-xl"
              />
            </div>
          </ScrollReveal>
          <ScrollReveal delay={120}>
            <p className="text-xl font-semibold uppercase tracking-wide" style={{ color: GOLD }}>
              Why SafeGlo™?
            </p>
            <h2 className="mt-2 text-3xl font-bold text-[#2b2b2b] md:text-4xl">
              Because One Key Changes Everything.
            </h2>
            <div className="mt-4 space-y-3 text-lg leading-relaxed text-[#424242]">
              <p>
                Reimagine what’s possible with streamlined safety without compromise, where
                one key eliminates multiple failure points. In high-risk environments, every
                extra step, every added complication, is an opportunity for failure. You need
                a system that works for you, not against you.
              </p>
              <p>
                SafeGlo™ isn’t just about keeping the lights on. It’s about keeping you in
                control.
              </p>
            </div>
            <ul className="mt-6 divide-y divide-[#F0E6D0] rounded-lg border border-[#F0E6D0] bg-white">
              {BENEFITS.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-center gap-3 px-5 py-3.5 text-lg font-medium text-[#2b2b2b]"
                >
                  <span
                    className="h-1.5 w-1.5 flex-shrink-0 rounded-full"
                    style={{ backgroundColor: GOLD }}
                  />
                  {benefit}
                </li>
              ))}
            </ul>
            <div className="mt-8">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full border px-7 py-3 text-base font-semibold tracking-wide transition-colors duration-[var(--duration-base)] hover:bg-[#DAB866] hover:text-[#0D0D0D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DAB866] focus-visible:ring-offset-2"
                style={{ borderColor: GOLD, color: GOLD }}
              >
                The SafeGlo™ Advantage Explained&nbsp;→
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Environmental accountability band */}
      <section className="relative overflow-hidden py-24 md:py-36" style={{ backgroundColor: BLACK }}>
        <Image
          src="/images/safe-glo/env-seedling.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover opacity-60"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(13,13,13,0.85), rgba(13,13,13,0.35) 50%, rgba(13,13,13,0.9))',
          }}
        />
        <div className="relative mx-auto max-w-4xl px-6 text-center sm:px-8">
          <ScrollReveal>
            <h2 className="text-3xl font-bold text-white md:text-5xl">
              Where Safety Meets Environmental Accountability
            </h2>
            <p className="mt-5 text-xl font-medium text-white md:text-2xl">
              Safety That Respects Your Bottom Line &amp; the Planet
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Pioneer responsible industrial practices */}
      <section className="py-16 md:py-24" style={{ backgroundColor: BLACK }}>
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 sm:px-8 md:grid-cols-2 md:gap-16 lg:px-12">
          <ScrollReveal>
            <h2 className="text-3xl font-bold text-white md:text-4xl">
              Pioneer responsible industrial practices
            </h2>
            <p className="mt-2 text-xl font-semibold" style={{ color: GOLD }}>
              without compromising performance or protection.
            </p>
            <div className="mt-5 space-y-3 text-lg leading-relaxed text-white/70">
              <p>
                SafeGlo™ revolutionizes industrial and hazardous lighting security, offering
                a single-key solution for multiple secure systems.
              </p>
              <p>
                This innovative design prioritizes both safety and affordability, challenging
                the misconception that robust security solutions must be expensive and
                energy-intensive.
              </p>
              <p>
                We’re proud to announce that SafeGlo™ has achieved EPD certification,
                demonstrating our commitment to environmental responsibility and
                transparency.
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={120}>
            <ul className="divide-y divide-[#EDEDED] rounded-xl bg-white p-2 shadow-2xl">
              {SUSTAINABILITY.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 px-5 py-4 text-lg font-medium text-[#2b2b2b]"
                >
                  <span
                    className="h-1.5 w-1.5 flex-shrink-0 rounded-full"
                    style={{ backgroundColor: GOLD }}
                  />
                  {item}
                </li>
              ))}
            </ul>
          </ScrollReveal>
        </div>
      </section>

      {/* Represented by Riviera — Strategy 2026 framing + certification spec */}
      <section className="py-16 md:py-24" style={{ backgroundColor: BLACK }}>
        <div className="mx-auto max-w-6xl px-6 sm:px-8 lg:px-12">
          <ScrollReveal>
            <p
              className="text-sm font-semibold uppercase tracking-[0.2em]"
              style={{ color: GOLD }}
            >
              Represented by Riviera Marine Solutions
            </p>
            <h2 className="mt-4 max-w-3xl text-3xl font-bold text-white md:text-4xl">
              When better technology changes the environment.
            </h2>
          </ScrollReveal>
          <div className="mt-10 grid gap-12 md:grid-cols-2 md:gap-16">
            <ScrollReveal delay={100}>
              <div className="space-y-4 text-lg leading-relaxed text-white/70">
                {RIVIERA_PARAGRAPHS.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </div>
              <p className="mt-6 text-lg leading-relaxed text-white/70">
                The difference is visible. A technology selected not because it
                is new, but because it offers a better way to solve a real
                operational challenge.
              </p>
              <p
                className="mt-6 text-2xl font-bold"
                style={{ color: GOLD }}
              >
                Technology with purpose. Improvement you can see.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={200}>
              <dl className="grid grid-cols-1 gap-px bg-white/15 sm:grid-cols-2">
                {CERTIFICATIONS.map((spec) => (
                  <div
                    key={spec.label}
                    className="p-5"
                    style={{ backgroundColor: BLACK }}
                  >
                    <dt className="sr-only">{spec.label}</dt>
                    <dd>
                      <span
                        className="block text-xl font-bold leading-tight"
                        style={{ color: GOLD }}
                      >
                        {spec.value}
                      </span>
                      <span className="mt-1 block text-sm uppercase tracking-[0.14em] text-white/55">
                        {spec.label}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Closing — One Key. Zero Hassle. Total Control. */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 sm:px-8 md:grid-cols-[1fr_minmax(0,380px)] md:gap-16 lg:px-12">
          <ScrollReveal>
            <h2 className="text-3xl font-bold md:text-4xl" style={{ color: GOLD }}>
              One Key. Zero Hassle. Total Control.
            </h2>
            <div className="mt-4 space-y-3 text-lg leading-relaxed text-[#424242]">
              <p>
                If you’re tired of patchwork solutions, endless expenses, and unnecessary
                risk this is your moment.
              </p>
              <p>Light up your operations. Lock in safety. Take control.</p>
            </div>
            <ul className="mt-5 space-y-2 text-lg text-[#2b2b2b]">
              {CLOSING_BULLETS.map((bullet) => (
                <li key={bullet} className="flex items-center gap-3 font-medium">
                  <span
                    className="h-1.5 w-1.5 flex-shrink-0 rounded-full"
                    style={{ backgroundColor: GOLD }}
                  />
                  {bullet}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-lg leading-relaxed text-[#424242]">
              Because real leaders don’t wait for change. They make it happen. Now, let’s
              light the way forward.
            </p>
            <div className="mt-8">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-full border px-7 py-3 text-base font-semibold tracking-wide transition-colors duration-[var(--duration-base)] hover:bg-[#DAB866] hover:text-[#0D0D0D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DAB866] focus-visible:ring-offset-2"
                style={{ borderColor: GOLD, color: GOLD }}
              >
                Get Your Personalized SafeGlo™ Solution
              </Link>
            </div>
          </ScrollReveal>
          <ScrollReveal delay={120}>
            <div
              className="overflow-hidden rounded-xl"
              style={{ backgroundColor: BLACK }}
            >
              <Image
                src="/images/safe-glo/product-strip.jpg"
                alt="SafeGlo explosion-proof LED flexible strip light, glowing on a black background"
                width={1322}
                height={2241}
                sizes="(min-width: 768px) 380px, 90vw"
                className="max-h-[520px] w-full object-contain"
              />
            </div>
          </ScrollReveal>
        </div>
      </section>
    </div>
  );
}
