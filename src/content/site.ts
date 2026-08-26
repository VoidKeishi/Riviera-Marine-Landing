/* Shared site copy.
 *
 * Source of truth for every string that appears on more than one page.
 * Copy marked "Strategy 2026" is verbatim from
 * `ref/Riviera Marine Solutions Strategy 2026.pdf` (the client's rebrand brief);
 * the rest is verbatim from the live site, https://www.riviera-marine.com/.
 * Never invent copy here — see CLAUDE.md and NOTES-CONTENT-GAPS.md.
 */

/* ── About Us — Strategy 2026, p2 ─────────────────────────────── */

export const aboutLede = 'Built on experience. Driven by what’s next.';

export const aboutParagraphs = [
  'Riviera Marine Solutions is built on decades of hands-on experience across the global energy sector, with deep roots in Oil & Gas and a growing presence in renewable energy.',
  'We combine deep industry knowledge, trusted global relationships and fast, decisive execution. Our strength isn’t a catalogue — it’s understanding the challenge, moving quickly, and finding the right way forward.',
  'Through Solve, Grow and Improve, we help clients and partners overcome complex requirements, create commercial opportunities, and introduce technologies that improve safety, efficiency and performance.',
] as const;

export const aboutCloser = 'Independent in thinking. Fast in execution. Built to last.';

/* ── Vision & Mission — Strategy 2026, p3 ─────────────────────── */

export const vision =
  'To set a new standard for partnership in the global energy industry — trusted for our speed, recognised for our thinking, and valued for how far we go to get it right.';

export const mission =
  'We mobilise expertise, relationships and technology with speed and precision — solving complex challenges, unlocking opportunities and driving continuous improvement.';

/* ── The Riviera 3Rs — Strategy 2026, p8 ──────────────────────── */

export const threeRs = [
  { word: 'Resourceful', line: 'Resourceful in how we approach a challenge.' },
  { word: 'Responsive', line: 'Responsive in how we move.' },
  { word: 'Reliable', line: 'Reliable in how we deliver.' },
] as const;

export const threeRsCloser = 'Give Riviera the problem. We will find a way.';

/* ── Offices — Strategy 2026, p10 ─────────────────────────────── */

export const offices = [
  {
    id: 'singapore',
    city: 'Singapore',
    role: 'Headquarters',
    /* Postcode conflict: the Strategy 2026 brief says 189721, the live site and
       every existing page say 189720. Keeping the live-site value until the
       client confirms — logged in NOTES-CONTENT-GAPS.md. */
    lines: ['The Gateway East', '152 Beach Road, #10-07', 'Singapore 189720'],
    phone: '+65 8830 2558',
    phoneHref: 'tel:+6588302558',
    coordinates: [1.2966, 103.8583],
  },
  {
    id: 'paris',
    city: 'Paris',
    role: 'European Office',
    lines: ['10 Rue de la Grande Truanderie', '75001 Paris', 'France'],
    phone: '+33 6 28 43 56 05',
    phoneHref: 'tel:+33628435605',
    coordinates: [48.8622, 2.3486],
  },
] as const;

export const email = 'sales@riviera-marine.com';

/* ── Closing CTA — shared by Home, About, Our Services, Case Studies ── */

export const ctaBody =
  'Whether you need global market access, procurement recovery, or sustainable asset management — our team is ready.';
