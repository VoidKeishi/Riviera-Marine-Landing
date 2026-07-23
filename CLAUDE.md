# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Corporate landing page for **Riviera Marine Solutions** — a niche advisory and sourcing house specialising in the Energy / Oil & Gas sector, headquartered in Singapore with a presence across Asia and Europe (Singapore + Paris, France). This is a **redesign** of the current site (https://www.riviera-marine.com/): the existing content is kept, but restyled to match the sister project **Riviera Energy** (`../Riviera-Energy-Landing`), which the client approved. The site is for **corporate credibility and service showcase**, not direct sales — modern, clean, confident.

> **Status: all pages built.** Home, `/about`, `/our-services`, `/case-studies`, `/safe-glo`, and `/contact` are fully implemented. Remaining work is wiring/polish: real form service for the contact form, favicon/OG image, robots/sitemap, and the client follow-ups in `TODO.md`.

## Content Source Rule (IMPORTANT)

**Every piece of content must be based on https://www.riviera-marine.com/.** All content already exists on the live site. When content is needed and not already captured in `CONTENT.md`:
1. **Ask the user** (preferred), or
2. Fetch/screenshot the live site and extract it.

Never invent copy. Verbatim quirks are kept deliberately (e.g. the stat label "ECPI projects" — the user chose to keep the live site's spelling rather than correct it to "EPCI").

## Tech Stack

_Intended — mirrors Riviera Energy._

- **Next.js 16** with App Router, React 19, TypeScript (strict mode)
- **Tailwind CSS v4** via `@tailwindcss/postcss` — uses `@theme inline` and `@layer base` (NOT the v3 `tailwind.config.js` pattern)
- **Fonts**: Merriweather (display/headings), Manrope (body/UI) inherited from Energy as the baseline, loaded via `next/font/google` with CSS variables (revisit for the "modern, clean" direction)
- **Maps**: Leaflet + react-leaflet (CARTO Positron tiles) for the Case Studies map — the feature the client specifically wants replicated
- **Path alias**: `@/*` maps to `./src/*`
- **No backend** — static site, contact form uses a setTimeout mock until a form service is wired

## Commands

```bash
npm run dev     # Start dev server (next dev)
npm run build   # Production build (next build)
npm run start   # Serve production build
npm run lint    # ESLint with next/core-web-vitals + next/typescript configs
```

## Architecture

> Planned structure, mirroring `../Riviera-Energy-Landing/src/`. Lift these proven patterns directly: `ProjectExplorer` / `ProjectMapInner` (Leaflet case-study map), `.animate-scroll-x` marquee (feedback carousel), `ScrollReveal`, `SectionWrapper`, `Button`, `GradientMesh`.

### File Structure

```
src/
├── app/                        # Next.js App Router pages
│   ├── layout.tsx              # Root layout — fonts, Header, Footer, metadata
│   ├── page.tsx                # Home page (all sections inline)
│   ├── globals.css             # CSS custom properties, @theme, utility classes
│   ├── about/page.tsx          # About Us (net-new)
│   ├── our-services/page.tsx   # Our Services — 3 services on one page
│   ├── case-studies/page.tsx   # Case Studies — interactive Leaflet map
│   ├── safe-glo/page.tsx       # Safe Glo product page (net-new, black/gold/white)
│   └── contact/page.tsx        # Contact form + office info
├── components/
│   ├── header.tsx              # Server component wrapper
│   ├── HeaderClient.tsx        # Client — scroll detection, mobile drawer
│   ├── footer.tsx              # Server component
│   ├── ui/                     # Reusable primitives
│   │   ├── Button.tsx          # Polymorphic — <Link> or <button> based on `href`
│   │   ├── ScrollReveal.tsx    # IntersectionObserver fade-up (client)
│   │   ├── SectionWrapper.tsx  # Section container with background variants (server)
│   │   └── GradientMesh.tsx    # Decorative gradient backdrop (server)
│   ├── home/
│   │   ├── StatCounter.tsx     # Animated count-up on viewport entry (client)
│   │   └── FeedbackCarousel.tsx # Auto-rolling testimonials, YELLOW stars (client, net-new)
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
- `HeaderClient.tsx` — scroll listener, mobile menu state
- `ScrollReveal.tsx` — IntersectionObserver
- `StatCounter.tsx` — IntersectionObserver + requestAnimationFrame count-up
- `FeedbackCarousel.tsx` — auto-roll (CSS marquee; pause-on-hover)
- `CaseStudyMapInner.tsx` — Leaflet (cannot SSR; wrapped via `next/dynamic` `ssr:false`)
- `ContactForm.tsx` — form state management

The `header.tsx` server wrapper imports `HeaderClient` to keep the boundary clean.

### Styling System

All brand colors and motion tokens are defined as **CSS custom properties** in `globals.css :root` and mapped to Tailwind via `@theme inline`. Theme = **"Ultramarine & Ice"** (see `DESIGN_GUIDELINE.md`): one blue family derived from the logo hue (`#130390`) — **no cyan/azure anywhere** (those are Riviera Energy's colors; the client asked for clear separation) — over layered cool whites (white / snow / ice / mist). Blue is a refined accent, not a full-bleed section field; primary CTAs are **solid** blue (gradient buttons retired); **yellow (`#FACC15`)** feedback stars. The **Safe Glo** page uses its own **black / metallic-gold / white** sub-palette, scoped to that route only.

**Important**: Base styles (`body`, headings) are in `@layer base {}` so Tailwind utility classes (e.g. `text-white` on dark sections) properly override them. In Tailwind v4, unlayered styles beat all layered styles.

### Motion System

Carry over Energy's "ocean current" motion — slow, fluid, no bouncing:
- `ScrollReveal` wraps content for fade-up-on-viewport-entry (700ms, `--ease-flow`)
- `.animate-scroll-x` — infinite horizontal scroll; drives the **feedback carousel** (doubled array, `w-max` track, pause-on-hover)
- `StatCounter` counts from 0 to target on viewport entry
- All animations respect `prefers-reduced-motion`

## Content Reference Files

Detailed content, design direction, and style specs are in separate files — **read these before making content or design changes**:
- `CONTENT.md` — Full page-by-page copy, section structure, and source mapping
- `DESIGN_GUIDELINE.md` — Visual system: colors ("more white, less blue"), fonts, motion, components (feedback carousel, case-study map), Safe Glo sub-palette

## Site Structure

```
/ (Home)         — Hero, About intro, 3 services preview, brand promise, case-study preview, feedback carousel, CTA
/about           — About Us (net-new): company story, brand promise, global reach (Singapore + Paris)
/our-services    — Our Services: 3 services as sections on one page
/case-studies    — Interactive Leaflet map of case studies (the map feature)
/safe-glo        — Safe Glo product page (net-new): explosion-proof LED strip lighting, own black/gold/white palette
/contact         — Contact form + Singapore office
```

Nav: Home | About Us | Our Services | Case Studies | Safe Glo | Contact

## Services & Products

1. **Global Market Access** — brand reach / market-entry consulting, global network, on-the-ground representation at industry conferences
2. **Strategic Procurement Recovery** — rescue for distressed projects; sourcing of heavy lifting & offshore subsea installation aids, mooring solutions, Yokohama fenders, marine pumps & spares, quayside berthing
3. **Sustainable Asset Management Programs** — full-lifecycle asset value optimisation + buyback; reuse/refurbishment, CSR-aligned
- **Safe Glo** — a represented product line: SafeGlo™ explosion-proof LED flexible strip lighting for hazardous areas (EPD-certified; EcoGuard line). Gets its own page in Safe Glo's black/gold branding.

## Brand Quick Reference

- **Theme**: "Ultramarine & Ice" — more white, less blue, modern, clean. Layered cool whites dominant; one blue family from the logo hue (**no cyan/azure — those are Energy's**); solid flat CTAs (no gradient buttons); footer = ink-indigo `#0B0733`; **yellow `#FACC15`** feedback stars
- **Brand blue**: `#130390` — sampled from the live-site logo PNG (`public/logo.png`); confirm exact hex with client. All usage flows through `--color-blue` in `globals.css`; the supporting shades (`--color-blue-deep/-mid/-royal`, `--color-periwinkle`) derive from the same hue
- **Brand promise**: "Reliability, Reactivity, and Responsiveness."
- **Hero tagline**: "Your Gateway to the Energy Industry"
- **Safe Glo sub-palette** (scoped to `/safe-glo`): Near-black `#0D0D0D` + metallic gold `#DAB866` (measured from safeglolight.com computed styles) + white; type = Barlow Condensed (route-scoped via `next/font`)
- **Tone**: Professional, industry-expert, reliable. Concise, specific claims.

## Resource Files

- **Layout source of truth**: `../Riviera-Energy-Landing` — the client approved this layout; mirror its structure and lift the map + marquee patterns
- `image.png` — screenshot of the current site's "Client Feedback" section (stars are black → make them **yellow**)
- Current live site (content source): https://www.riviera-marine.com/
- Safe Glo reference: https://safeglolight.com/ (403-blocks plain fetch/curl, but Playwright driving real Chrome gets through — copy, computed styles, and imagery captured that way on 2026-07-23; assets in `public/images/safe-glo/`)
- Use **Context7 MCP** for up-to-date Next.js/React/Tailwind/Leaflet docs during implementation

## Implementation Notes

- **Homepage stats** are confirmed (from client screenshot `stats.png`): 50+ years, 140+ containers, 100+ clients, 25+ ECPI projects (sic), < 12 hours — rendered as a 3×2 grid of 5 `StatCard`s + 1 photo tile (OWF Yulin, Taiwan 2024 — the real photo, downloaded from the live site)
- **Imagery** comes from the live site's own Wix media (hero, stats tile, spare project photo in `public/images/`) — not stock; `public/logo.png` and `public/images/jt-offshore.png` were also recovered from the live site
- **About Us** team/values content is not yet provided — build a lean page (company story + brand promise + global reach) and expand once the client supplies content
- **Safe Glo** gold `#DAB866` measured from the live site; imagery is SafeGlo's own marketing media pulled from safeglolight.com — confirm usage rights with client
- **Case Studies map** — reuse Energy's `ProjectExplorer`/`CaseStudyMapInner` pattern; 3 studies with coordinates (Thailand offshore, Singapore offshore, Singapore shipyard)
- **Feedback carousel** — new component: reuse `.animate-scroll-x`, render testimonial cards with **yellow** star ratings (the star SVG is net-new — no Energy code to copy)
- Contact form submission is mocked — needs a real form service (Formspree, Resend, etc.)
