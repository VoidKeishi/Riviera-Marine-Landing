# Design Guideline — Riviera Marine

A human-friendly guide to the visual system for the Riviera Marine website. It adapts the Riviera Energy design system to Marine's brief — **more white, less blue; modern and clean** — and adds the two features the client asked for: an auto-rolling **Client Feedback carousel with yellow stars** and a **Case Studies map**. Tokens below are the **starting point** for the build (to be finalised in `globals.css` once the code is scaffolded and the Marine brand blue is confirmed from the logo).

---

## Fonts

Inherited from Energy as the baseline (revisit for the "modern, clean" direction):

| Font | Tailwind class | Where it's used |
|---|---|---|
| **Merriweather** (400, 700, 900) | `font-display` | All headings (H1–H6), section titles, stat numbers, card titles, hero headline |
| **Manrope** (400–700) | `font-sans` | Body text, navigation, buttons, labels, descriptions — the default site font |

Fonts are loaded via `next/font/google` in `layout.tsx` and injected as CSS variables (`--font-merriweather`, `--font-manrope`). The `@theme inline` block in `globals.css` maps them to Tailwind utilities.

---

## Colors — "Ultramarine & Ice"

> **Direction: more white, less blue — and deliberately NOT Energy's blues.** The whole blue family derives from the Marine logo's own hue (`#130390`, deep ultramarine, ~247°). There is **no cyan and no azure anywhere** — those are Riviera Energy's colors, and the client asked for clear separation. White stays dominant, layered in several cool shades; blue appears as a refined accent (headings, links, CTAs) plus the footer. Yellow is kept for feedback stars.

### Blues (one family, from the logo)

| Name | Hex | Token | Usage |
|---|---|---|---|
| **Ink Indigo** | `#0B0733` | `--color-blue-deep` | Footer + dark surfaces — near-black with a blue cast |
| **Brand Ultramarine** | `#130390` *(sampled from logo — confirm with client)* | `--color-blue` | Primary CTA fill, headings accent, secondary-button border/text, inline highlights |
| **Blue Mid** | `#2313B8` | `--color-blue-mid` | Hover state for solid CTAs |
| **Royal** | `#3223D6` | `--color-blue-royal` | Interactive text: eyebrows, "Learn More" links, icons, focus rings (~8.9:1 on white — AA/AAA) |
| **Periwinkle** | `#8E96F3` | `--color-periwinkle` | **Decorative only** — glows, on-dark link hovers. Never text on white (contrast too low) |
| **Feedback Yellow** | `#FACC15` | `--color-star` | Client Feedback star ratings (brief requirement — the live site uses black stars) |

### Whites (layered, cool)

| Name | Hex | Token | Usage |
|---|---|---|---|
| White | `#FFFFFF` | `--color-white` | Dominant canvas — most sections |
| Snow | `#FAFBFF` | `--color-snow` | Barely-there cool white — available for cards/surfaces |
| Ice | `#F1F3FC` | `--color-off-white` | Alternating sections (`<SectionWrapper background="off-white">`) |
| Mist | `#E7EAFB` | `--color-mist` | Bottom stop of the one accent band per page |

### Neutrals (cooled toward the blue family)

| Name | Hex | Usage |
|---|---|---|
| Grey 100 | `#ECEFF9` | Card borders, hairlines, subtle backgrounds |
| Grey 300 | `#D9DEF0` | Dividers |
| Grey 500 | `#818BA6` | Muted body text, secondary labels |
| On-dark muted | `#C9CEEA` | Muted text on the ink-indigo footer (~11:1) |
| Ink | `#0F172A` | Primary text, headings (softer than pure black) |

### Gradients — retired for buttons

Gradient button fills were **Riviera Energy's signature and are retired here** — primary CTAs are solid `--color-blue` with a `--color-blue-mid` hover and a brand-tinted shadow (`rgba(19,3,144,…)`). The only gradient left is `.brand-gradient-text`, a quiet two-stop in-family sweep (`#130390 → #4133E0`) for occasional hero emphasis.

### Inline highlighting

Key phrases can be highlighted with `text-[var(--color-blue)] font-semibold` within a `<span>` — used sparingly on impactful keywords (e.g. the brand promise).

### Safe Glo sub-palette (scoped to `/safe-glo` only)

> The Safe Glo product page keeps Safe Glo's **own** branding per the brief. Applies only on this route. Values measured **directly from safeglolight.com** (Playwright capture, 2026-07-23), superseding the earlier screenshot-derived approximation.

| Name | Hex | Role |
|---|---|---|
| **Near-black** | `#0D0D0D` | Hero, dark bands, product backdrop |
| **Metallic Gold** | `#DAB866` *(measured `rgb(218,184,102)` from the site's h2/link computed styles)* | Signature accent — headings, icon cards, dividers, outline-pill CTAs |
| **White** | `#FFFFFF` | Content sections, white cards, body text on dark |
| Body grey | `#424242` / `#2b2b2b` | Body text / headings on white (site uses `rgba(66,66,66,0.95)`) |

**Layout**: the original is **white-dominant with black hero/bands** (hero video, environmental band, pioneer section, footer) — not black-dominant as earlier assumed. **Type**: the original is set entirely in **Barlow Condensed**; our page loads it via `next/font/google` scoped to the route (module-scope const in `safe-glo/page.tsx`, className on the page wrapper). CTAs are **gold-outline pills** (rounded-full, thin gold border, gold text; hover fills gold with black text).

---

## Section Layout

### Light-dominant rhythm

Pages are **mostly white**, with light/off-white alternation for rhythm. Dark fields are the **exception**, not the rule (Energy was the opposite):
- **White** (`bg-white`) — primary content sections (default)
- **Off-white** (`bg-[var(--color-off-white)]`) — alternating sections via `<SectionWrapper background="off-white">`
- **Dark/accent** — reserved for the footer and at most one CTA band; use a light blue or ink tint rather than full indigo
- **Safe Glo page** — the exception: mirrors safeglolight.com — white content sections between a black hero and black bands, gold accents throughout

### Section header pattern

Most sections follow a consistent three-part header:

```
1. Label    — uppercase, small, blue accent text (e.g. "Our Services")
2. H2       — display font, bold, large (text-3xl md:text-4xl lg:text-5xl)
3. Subtitle — optional, body font, muted color
```

Each wrapped in `<ScrollReveal>` with staggered `delay` props (0, 100, 200ms).

### Spacing tokens

| Token | Value | Typical use |
|---|---|---|
| Section padding | `py-16 sm:py-24 md:py-32` | Vertical section spacing |
| Content max-width | `max-w-7xl` (or `max-w-3xl` for centered text) | Container width |
| Grid gap | `gap-6` to `gap-8` | Card grids |
| Header → content | `mt-12` to `mt-16` | Space between section header and body |

---

## Components

### Button

Polymorphic — renders `<Link>` when `href` is provided, `<button>` otherwise.

| Variant | Appearance | Where used |
|---|---|---|
| `primary` | Solid ultramarine fill (`--color-blue`), white text, `--color-blue-mid` hover | Main CTAs ("Contact Us", "Our Services") |
| `secondary` | Blue border, transparent bg, hover fills | Secondary actions ("View Case Studies") |
| `ghost` | Subtle, low-emphasis | Tertiary actions |

### ScrollReveal

Wraps any content with fade-up-on-viewport-entry animation. Duration 700ms with `--ease-flow`; `delay` prop for staggered reveals; respects `prefers-reduced-motion`.

### SectionWrapper

Standard section container with background theming. `background`: `'white'` | `'off-white'` | `'dark'`; `wide`: boolean (toggles `max-w-7xl` ↔ `max-w-[1400px]`); responsive horizontal padding.

### FeedbackCarousel (net-new — the "auto-roll" section)

The Client Feedback section auto-rolls like Energy's partner strip. Reuse the **`.animate-scroll-x` marquee technique**, not a carousel library.

- **Mechanism**: duplicate the testimonials array (`[...items, ...items]`), lay them out in a `flex w-max` track, apply `.animate-scroll-x` (infinite `translateX(0 → -50%)`), and **pause on hover** (`animation-play-state: paused`).
- **Card**: a row of **5 stars** at the top, then the quote, then a footer row with **name** (bold), **role**, and an optional **company logo** (e.g. "JT OFFSHORE") separated by a vertical divider.
- **Stars**: **yellow `#FACC15`**. The star SVG is **net-new** (no Energy code to copy) — render a filled/empty star loop driven by a `rating` number so partial ratings are possible later.
- **Data shape**: `{ rating: number, quote: string, name: string, role: string, company?: string, logo?: image }`.

### CaseStudyExplorer + Case-study map (the map feature the client wants)

Reuse Energy's `ProjectExplorer` / `ProjectMap` / `ProjectMapInner` pattern (Leaflet + react-leaflet, CARTO Positron **light** tiles — fits the white theme).

- **Desktop (md+)**: interactive map with custom `L.divIcon` pins + an overlaid detail card (Problem / Solution / Value-Add) + a clickable legend of all studies.
- **Mobile**: stacked cards (no map).
- **Behavior**: clicking a pin or legend item selects a study; a `MapController` (`useMap`) `flyTo`s it and fits bounds to all studies on load. Selected pin gets a pulsing ring.
- **Leaflet SSR**: wrap the inner map in `next/dynamic(..., { ssr: false })` with a loading skeleton.
- **Data**: the 3 case studies in `CONTENT.md` (title, location, coordinates, sector, client, equipment, problem, solution, valueAdd).

### GradientMesh

Decorative gradient backdrop for depth. `variant`: `'light'` | `'dark'`; absolutely positioned, `pointer-events-none`. Use lightly given the white theme.

### Card patterns

- **Service cards** (light bg): icon + title inline (`flex items-start gap-3`), off-white icon container (`w-9 h-9`), blue icon; white card, subtle border, lift-on-hover shadow.
- **Case-study detail card** (over map): white card, blue heading, Problem/Solution/Value-Add stacked with labels.
- **Testimonial card** (carousel): yellow star row, quote, name/role/logo footer.

---

## Motion

### Easing functions

| Token | CSS value | Character |
|---|---|---|
| `--ease-flow` | `cubic-bezier(0.22, 1, 0.36, 1)` | Smooth deceleration — scroll reveals, transitions |
| `--ease-lift` | `cubic-bezier(0.33, 1, 0.68, 1)` | Subtle lift — card hovers |

### Durations

| Token | Value | Use |
|---|---|---|
| `--duration-fast` | 200ms | Micro-interactions (button press, focus) |
| `--duration-base` | 400ms | Standard transitions (hover, color change) |
| `--duration-smooth` | 700ms | Scroll reveals, image scale |
| `--duration-slow` | 1000ms | Extended reveals |

### Animation patterns

- **Scroll reveal**: `ScrollReveal` — fade-up 12px over 700ms on viewport entry
- **Feedback carousel**: `.animate-scroll-x` — infinite horizontal scroll (~30–40s), **pauses on hover**
- **Stat counters**: count from 0 to target on viewport entry (values TBC)
- **Card hover**: translate-y -1 to -1.5 with shadow expansion, `--ease-lift`
- **All animations** respect `prefers-reduced-motion: reduce`

---

## Responsive

### Breakpoints (Tailwind defaults)

| Prefix | Min-width | Notes |
|---|---|---|
| (none) | 0 | Mobile-first base styles |
| `sm` | 640px | Larger phones / small tablets |
| `md` | 768px | Tablets — case-study map appears at `md`+ |
| `lg` | 1024px | Desktops |

### Type scale progression

| Element | Mobile | Tablet (md) | Desktop (lg) |
|---|---|---|---|
| Hero H1 | `text-4xl` | `text-6xl` | `text-7xl` |
| Section H2 | `text-3xl` | `text-4xl` | `text-5xl` |
| Body text | `text-base` | `text-lg` | — |
| Labels | `text-sm` | — | — |

### Layout shifts

- **Grids**: 1 column on mobile → 2–3 columns on `md`/`lg`
- **Case studies**: stacked cards on mobile → map + detail + legend on `md`+
- **Feedback carousel**: 1 card visible on mobile → 2–3 across on `md`+ (track keeps scrolling)
- **Buttons**: stacked `flex-col` on mobile → inline `flex-row` on `sm`
