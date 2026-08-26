import type { Metadata } from 'next';
import { Button } from '@/components/ui/Button';
import { ScrollReveal } from '@/components/ui/ScrollReveal';
import { SectionWrapper } from '@/components/ui/SectionWrapper';
import {
  CaseStudyExplorer,
  type CaseStudy,
} from '@/components/case-studies/CaseStudyExplorer';

export const metadata: Metadata = {
  title: 'Case Studies',
  description:
    'Selected project experience from Riviera Marine Solutions — offshore containers, mooring buoys, vessel support and time-critical lifting slings across Asia.',
  alternates: { canonical: '/case-studies' },
  openGraph: {
    title: 'Case Studies | Riviera Marine Solutions',
    description:
      'Selected project experience from Riviera Marine Solutions — offshore containers, mooring buoys, vessel support and time-critical lifting slings across Asia.',
    url: '/case-studies',
  },
};

// Verbatim copy from riviera-marine.com — Case Studies (see CONTENT.md).
// Coordinates are indicative (refined 2026-07-23): the studies name areas,
// not exact sites.
const caseStudies: CaseStudy[] = [
  {
    id: 'offshore-container-hazardous-zone',
    title: 'Offshore Container – Hazardous Zone',
    location: 'Offshore, Thailand',
    coordinates: [11.2, 101.2],
    mapZoom: 7,
    client: 'UK Subsea Equipment Manufacturer',
    equipment: 'Certified Electrical 10FT Offshore DNV Workshop Container',
    problem:
      'The client was unable to source for a fully certified Electrical DNV 10FT Workshop Container available in Thailand or APAC region.',
    solution:
      "Riviera converted an existing 10FT DNV Container unit from our partner's existing fleet to a fully certified electrical workshop container. The unit was modified to be used in Hazardous area offshore",
    valueAdd:
      "By tapping into Riviera's strong international network, BallTec was able to find a solution promptly and suitable for their needs",
  },
  {
    id: 'mooring-buoys-testing-application',
    title: 'Mooring Buoys – Testing Application',
    location: 'Offshore, Singapore',
    coordinates: [1.18, 103.87],
    mapZoom: 10,
    client: 'Dutch EPCI Contractor',
    equipment: '60 Pieces of Mooring Buoy',
    problem:
      "The Client's Vessel was due to sail in 3 days & needed to execute Hydroacoustic Release tests offshore...The client's procurement was unable to source for the technically apt solution nor in the quantities needed in the region.",
    solution:
      'Within 1 working day, Riviera managed to pull together all 60 pieces, technically sound, fully certified mooring buoys',
    valueAdd:
      "Riviera Team's displayed acute Technical Expertise on this urgent mobilisation...the solution was promptly delivered in time to the vessel.",
  },
  {
    id: 'vessel-support',
    title: 'Vessel Support',
    location: 'Shipyard, Singapore',
    coordinates: [1.3, 103.68],
    mapZoom: 10,
    client: 'Vessel Owner, Netherlands',
    equipment: 'Yokohama Fenders, 3.3m x 6.5mtr',
    problem:
      "Due to the arrival schedule of the vessel, there was limited shipyard space available for berthing. The shipyard's quayside fenders were also not sufficient to prevent any damage of the vessel while berthing",
    solution:
      "With Riviera's strong connections with the local shipyards, a berthing space was made available within 72 hours. In addition, a rental package of 4 Units of 3.3m x 6.5mtr Yokohama Fenders for the duration of the berth was provided",
    valueAdd:
      'Riviera Marine has a sizeable inventory of Fenders (2.5, 3.3 & 4.5m) available for rental &/or purchase...Riviera provided cost-efficient options – rental as part of the berthing package',
  },
  /* Added from the Strategy 2026 brief (p5, "SOLVE / In Action"). Copy verbatim;
     the coordinates are indicative of the Yunlin offshore wind field in the
     Taiwan Strait — the brief names the project, not a position. */
  {
    id: 'owf-yulin-lifting-slings',
    title: 'OWF Yulin – Time-Critical Lifting Slings',
    location: 'Offshore Wind, Yulin, Taiwan',
    coordinates: [23.75, 120.05],
    mapZoom: 8,
    client: 'Skyborn Renewables (introduced via TotalEnergies)',
    equipment:
      '10 × custom-manufactured lifting slings, 20M – 28M EWL, 1,400–4,200T MBL',
    problem:
      'The requirement came at year-end, when manufacturing capacity and lead times were under pressure.',
    solution:
      'Working closely with specialist partners, Riviera aligned the technical requirements, secured production capacity and maintained execution through the holiday period.',
    valueAdd:
      'Ten project-specific slings were manufactured across a highly compressed year-end schedule — precisely matched to the technical requirements and delivered to support project continuity.',
  },
];

const headingStyle =
  'font-display font-bold uppercase tracking-[0.02em]';

export default function CaseStudiesPage() {
  return (
    <>
      {/* ── 1. Hero ─────────────────────────────────────── */}
      <section className="bg-ivory pt-28 pb-12 md:pt-40 md:pb-16">
        <div className="mx-auto max-w-3xl px-6 text-center sm:px-8 lg:px-12">
          <ScrollReveal>
            <span className="brass-rule mx-auto" aria-hidden="true" />
            <p className="eyebrow mt-5">Track Record</p>
          </ScrollReveal>
          <ScrollReveal delay={100}>
            <h1 className={`mt-4 text-4xl md:text-5xl lg:text-6xl ${headingStyle}`}>
              Case <span className="text-navy">Studies.</span>
            </h1>
            <p className="mt-4 text-lg text-[var(--color-text-body)] md:text-xl">
              Selected Project Experience
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* ── 2. Interactive map / stacked cards ──────────── */}
      <SectionWrapper background="stone" wide>
        <ScrollReveal>
          <CaseStudyExplorer studies={caseStudies} />
        </ScrollReveal>
      </SectionWrapper>

      {/* ── 3. CTA ──────────────────────────────────────── */}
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
