# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Corporate landing page for **Riviera Marine Solutions** — a niche advisory and sourcing house specialising in the Energy / Oil & Gas sector, headquartered in Singapore with a presence across Asia and Europe (Singapore + Paris, France). Content comes from the current live site (https://www.riviera-marine.com/); the design is the client-briefed **"Navy & Brass" 2026 rebrand** (`ref/email.md` + attachments) and must look **nothing like Riviera Energy** (`../Riviera-Energy-Landing`) — the client asked for a unique, impactful, modern identity. The site is for **corporate credibility and service showcase**, not direct sales.

> **Status: all pages built and rebranded (Navy & Brass, Aug 2026).** Home (with the interactive water-ripple hero), `/about`, `/our-services`, `/case-studies`, `/safe-glo`, and `/contact` are fully implemented. Remaining work is wiring/polish: real form service for the contact form, favicon/OG image, robots/sitemap, and the client follow-ups in `TODO.md`.

## Content Source Rule (IMPORTANT)

**Every piece of content must be based on https://www.riviera-marine.com/.** All content already exists on the live site. When content is needed and not already captured in `CONTENT.md`:
1. **Ask the user** (preferred), or
2. Fetch/screenshot the live site and extract it.

Never invent copy. Verbatim quirks are kept deliberately (e.g. the stat label "ECPI projects" — the user chose to keep the live site's spelling rather than correct it to "EPCI").

## Tech Stack

- **Next.js 16** with App Router, React 19, TypeScript (strict mode)
- **Tailwind CSS v4** via `@tailwindcss/postcss` — uses `@theme inline` and `@layer base` (NOT the v3 `tailwind.config.js` pattern)
- **Fonts**: Archivo (display/headings) + Inter (body/UI), loaded via `next/font/google` with CSS variables (`--font-archivo`, `--font-inter`). **`wght` axis only** — the `wdth` axis was dropped once the typographic wordmark was replaced by the real logo image, and headlines are normal width (client feedback: Expanded was too wide)
- **Maps**: Leaflet + react-leaflet (CARTO Positron tiles) for the Case Studies map — the feature the client specifically wants replicated
- **Hero**: hand-rolled WebGL1 water-ripple simulation (no library) — see `water-ripple-engine.ts`
- **Path alias**: `@/*` maps to `./src/*`
- **No backend** — static site, contact form uses a setTimeout mock until a form service is wired
- **Shared copy**: `src/content/site.ts` holds every string that appears on more than one page (About block, Vision/Mission, the 3Rs, both office addresses, the closing CTA body). Edit copy there, not in the page files

## Commands

```bash
npm run dev     # Start dev server (next dev)
npm run build   # Production build (next build)
npm run start   # Serve production build
npm run lint    # ESLint with next/core-web-vitals + next/typescript configs
```

## Architecture

### File Structure

```
src/
├── app/                        # Next.js App Router pages
│   ├── layout.tsx              # Root layout — Archivo/Inter fonts, Header, Footer, metadata
│   ├── page.tsx                # Home page (all sections inline)
│   ├── globals.css             # CSS custom properties, @theme, utilities, Leaflet CSS
│   ├── about/page.tsx          # About Us (net-new)
│   ├── our-services/page.tsx   # Our Services — 3 services under SOLVE/GROW/IMPROVE pillars
│   ├── case-studies/page.tsx   # Case Studies — interactive Leaflet map
│   ├── safe-glo/page.tsx       # Safe Glo product page (net-new, black/gold/white)
│   └── contact/page.tsx        # Contact form + office info
├── components/
│   ├── header.tsx              # Server component wrapper
│   ├── HeaderClient.tsx        # Client — transparent-over-hero + solid states, mobile drawer
│   ├── footer.tsx              # Server component (navy, Wordmark, tagline)
│   ├── ui/                     # Reusable primitives
│   │   ├── Button.tsx          # Polymorphic — variants primary/secondary/brass/outline-light
│   │   ├── ScrollReveal.tsx    # IntersectionObserver fade-up (client)
│   │   ├── SectionWrapper.tsx  # Section container — base/stone/navy backgrounds (server)
│   │   ├── StarRating.tsx      # Brass star row (via --color-star)
│   │   └── Wordmark.tsx        # Text brand mark, tone dark/light (server)
│   ├── home/
│   │   ├── WaterRippleHero.tsx     # Client — hero layer stack + ripple lifecycle
│   │   ├── water-ripple-engine.ts  # Framework-free WebGL1 ripple simulation
│   │   ├── StatCard.tsx            # Count-up stat cell in the homepage stat band (client)
│   │   ├── FeedbackSection.tsx     # Shared Client Feedback section (server)
│   │   └── FeedbackCarousel.tsx    # Auto-rolling testimonials, brass stars (client)
│   ├── about/
│   │   ├── GlobalReachMap.tsx      # dynamic() ssr:false wrapper + skeleton
│   │   └── GlobalReachMapInner.tsx # Leaflet map — Singapore HQ + Paris
│   ├── case-studies/
│   │   ├── CaseStudyExplorer.tsx   # Client orchestrator — mobile cards / desktop map + detail
│   │   ├── CaseStudyMap.tsx        # dynamic() ssr:false wrapper + skeleton
│   │   └── CaseStudyMapInner.tsx   # Leaflet map — pins, fly-to-selected, fit-bounds
│   └── contact/
│       └── ContactForm.tsx     # Client form with validation
├── hooks/
│   └── use-reduced-motion.ts   # prefers-reduced-motion hook
```

### Client/Server Boundary

Most components are **server components by default**. Client components (`'use client'`) are used only where browser APIs are needed:
- `HeaderClient.tsx` — scroll listener, pathname-based transparent/solid state, mobile menu state
- `WaterRippleHero.tsx` — WebGL canvas lifecycle, pointer/visibility/resize observers
- `ScrollReveal.tsx` — IntersectionObserver
- `StatCard.tsx` — IntersectionObserver + requestAnimationFrame count-up
- `FeedbackCarousel.tsx` — auto-roll (CSS marquee; pause-on-hover)
- `CaseStudyMapInner.tsx` / `GlobalReachMapInner.tsx` — Leaflet (cannot SSR; wrapped via `next/dynamic` `ssr:false`)
- `ContactForm.tsx` — form state management

The `header.tsx` server wrapper imports `HeaderClient` to keep the boundary clean.

### Styling System

All brand colors and motion tokens are defined as **CSS custom properties** in `globals.css :root` and mapped to Tailwind via `@theme inline` (so `bg-navy`, `text-brass-deep`, `border-hairline` are real utilities). Theme = **"Navy & Brass"** (see `DESIGN_GUIDELINE.md`). The client's colour-proportion table (`ref/ColorSuggestion.png`, Aug 2026) governs the balance: **Navy `#071A2B` 55–65% (the primary brand colour, not just an accent band), Warm White `#F7F6F2` 25–35%, Graphite `#33383D` 5–10% (body copy), Muted Brass `#B8945A` 3–5% — accent only.** The client's note: *"the gold/brass is too much as that is the color of safeglo brand."* Navy is the dominant surface; brass survives only as thin rules on navy, the two display accent words, feedback stars, the header active-link underline, the 3Rs underlines, and the selected map marker. **Brass small-text on light always uses `brass-deep #85683C`** (base brass fails AA at small sizes on ivory). Everything is square-cornered (`rounded-none`); headlines are Archivo (normal width — client rejected Expanded as too wide) uppercase with trailing periods, `tracking-[0.02em]`. `.brass-rule` is surface-aware: navy on light, brass on `data-surface="navy"`. Utilities: `.brass-rule`, `.eyebrow`, `.link-tracked`, `.img-duotone`. Navy sections set `data-surface="navy"` (via `SectionWrapper`) which flips heading colors. The **Safe Glo** page keeps its own **black / metallic-gold / white** sub-palette, scoped to that route only.

**Important**: Base styles (`body`, headings) are in `@layer base {}` so Tailwind utility classes (e.g. `text-white` on dark sections) properly override them. In Tailwind v4, unlayered styles beat all layered styles.

### Motion System

Slow, fluid, no bouncing:
- **Water-ripple hero** — pointer-driven WebGL height-field sim over the hero photo; progressive enhancement (static `<Image priority>` stays the LCP; canvas fades in on top; no WebGL / reduced-motion → static photo). Idle GPU sleep after 4s, pauses offscreen/hidden-tab.
- `ScrollReveal` wraps content for fade-up-on-viewport-entry (700ms, `--ease-flow`)
- `.animate-scroll-x` — infinite horizontal scroll; drives the **feedback carousel** (doubled array, `w-max` track, pause-on-hover)
- `StatCard` counts from 0 to target on viewport entry
- All animations respect `prefers-reduced-motion` (the ripple canvas is not even mounted)

## Content Reference Files

Detailed content, design direction, and style specs are in separate files — **read these before making content or design changes**:
- `CONTENT.md` — Full page-by-page copy, section structure, and source mapping
- `DESIGN_GUIDELINE.md` — Visual system: "Navy & Brass" colors + contrast rules, Archivo/Inter fonts, brass-details vocabulary, motion, components (water-ripple hero, stat band, carousel, maps), Safe Glo sub-palette
- `ref/` — the client's 2026 rebrand brief: `email.md`, `Draft.png` (layout mockup), `ColorScheme.png` (brand board), `Riviera Marine Solutions Strategy 2026.pdf` (pillars + brand language)

## Site Structure

```
/ (Home)         — Water-ripple hero, stat band, About intro, SOLVE/GROW/IMPROVE pillars, navy brand-promise band, case-study preview, feedback carousel, CTA
/about           — About Us (net-new): company story, brand promise (navy band), network, global reach map (Singapore + Paris)
/our-services    — Our Services: 3 services as sections on one page, each labeled with its pillar
/case-studies    — Interactive Leaflet map of case studies (the map feature)
/safe-glo        — Safe Glo product page (net-new): explosion-proof LED strip lighting, own black/gold/white palette
/contact         — Contact form + Singapore office
```

Nav: Home | About Us | Our Services | Case Studies | Safe Glo | Contact

## Services & Products

The three services map to the Strategy 2026 pillars (used on Home and Our Services):

1. **Global Market Access** = **GROW.** — brand reach / market-entry consulting, global network, on-the-ground representation at industry conferences
2. **Strategic Procurement Recovery** = **SOLVE.** — rescue for distressed projects; sourcing of heavy lifting & offshore subsea installation aids, mooring solutions, Yokohama fenders, marine pumps & spares, quayside berthing
3. **Sustainable Asset Management Programs** = **IMPROVE.** — full-lifecycle asset value optimisation + buyback; reuse/refurbishment, CSR-aligned
- **Safe Glo** — a represented product line: SafeGlo™ explosion-proof LED flexible strip lighting for hazardous areas (EPD-certified; EcoGuard line). Gets its own page in Safe Glo's black/gold branding.

## Brand Quick Reference

- **Theme**: "Navy & Brass" — editorial-industrial, warm-white dominant, must NOT resemble Riviera Energy. Palette from the client's mood board: Deep Riviera Navy `#071A2B` (the hex printed on the mood board — client confirmed 2026-08-13 this exact value is canonical; do NOT use the board's rendered pixel value `#021423`, that was tried and rejected), Warm White `#F7F6F2`, Muted Brass `#B8945A` (restrained accent; `brass-deep #85683C` for small text on light), Graphite `#33383D`. All usage flows through the tokens in `globals.css`. **Brass feedback stars** (supersedes the earlier yellow-star spec)
- **Brand mark**: the **real client logo** (`ref/logo/1.png`), shipped as `public/logo-riviera.png` (indigo `#10008F`, for light surfaces) and `public/logo-riviera-light.png` (warm white, for navy/photo). `Wordmark.tsx` is now just a `next/image` picking between them via `tone`. Indigo is a **mark-only** token (`--color-brand-indigo`) — never a UI colour. `public/logo-riviera-qr.png` is the QR variant: **archived, never rendered**. Favicon and OG art derive from the same artwork
- **Brand promise**: the **Riviera 3Rs** — RESOURCEFUL, RESPONSIVE, RELIABLE. *"Resourceful in how we approach a challenge. Responsive in how we move. Reliable in how we deliver."* + *"Give Riviera the problem. We will find a way."* (supersedes the live site's "Reliability, Reactivity, and Responsiveness.")
- **Hero headline / tagline**: "Mobilising Success, Together." ("TOGETHER." in brass; replaces "Your Gateway to the Energy Industry")
- **Pillars**: SOLVE. *"Complex challenge. Precise answer."* / GROW. *"Connections with purpose. Opportunities with value."* / IMPROVE. *"Advanced technology. Real-world impact."* — each with an "In Action" case study on `/our-services`
- **Safe Glo sub-palette** (scoped to `/safe-glo`): Near-black `#0D0D0D` + metallic gold `#DAB866` (measured from safeglolight.com computed styles) + white; type = Barlow Condensed (route-scoped via `next/font`)
- **Tone**: Professional, industry-expert, reliable. Concise, specific claims.

## Resource Files

- **Design source of truth**: the client's brief in `ref/` (Draft.png layout mockup + ColorScheme.png brand board + Strategy 2026 PDF). `../Riviera-Energy-Landing` is now only a *technical* reference (map/marquee patterns) — the visual design must diverge from it
- `image.png` — screenshot of the old site's "Client Feedback" section (stars now render **brass**)
- Current live site (content source): https://www.riviera-marine.com/
- Safe Glo reference: https://safeglolight.com/ (403-blocks plain fetch/curl, but Playwright driving real Chrome gets through — copy, computed styles, and imagery captured that way on 2026-07-23; assets in `public/images/safe-glo/`)
- Use **Context7 MCP** for up-to-date Next.js/React/Tailwind/Leaflet docs during implementation

## Implementation Notes

- **Homepage stats** are confirmed (from client screenshot `stats.png`): 50+ years, 140+ containers, 100+ clients, 25+ ECPI projects (sic), < 12 hours — rendered as a hairline-divided **stat band** of 5 `StatCard` cells directly under the hero (counters stay on page one per the brief). The OWF Yulin, Taiwan 2024 photo moved to the navy brand-promise band (duotone + caption)
- **Imagery** comes from the live site's own Wix media (hero, stats tile, spare project photo in `public/images/`) — not stock; `public/logo.png` and `public/images/jt-offshore.png` were also recovered from the live site
- **About Us** team/values content is not yet provided — build a lean page (company story + brand promise + global reach) and expand once the client supplies content
- **Safe Glo** gold `#DAB866` measured from the live site; imagery is SafeGlo's own marketing media pulled from safeglolight.com — confirm usage rights with client
- **Case Studies map** — 3 studies with coordinates (Thailand offshore, Singapore offshore, Singapore shipyard); sand tile background, navy/brass markers and popups (CSS in `globals.css`)
- **Feedback carousel** — `.animate-scroll-x` marquee; testimonial cards with **brass** star ratings via `--color-star`
- **Water-ripple hero** — if the client dislikes the ambient auto-drops, delete the `ambientDrop`/`scheduleAmbient` block in `WaterRippleHero.tsx`; pointer ripples are independent of it
- Contact form submission is mocked — needs a real form service (Formspree, Resend, etc.)
