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

## Colors

> **Direction: more white, less blue.** Energy used indigo `#052698` as a full-bleed dark field (hero, footer, dark sections, CTA). Marine flips this: **white/off-white is the dominant surface**, and blue is demoted to a **refined accent** — headings, links, small accents, and the footer — not full-bleed section backgrounds. Yellow is added for feedback stars.

### Brand palette

| Name | Hex | Role | Usage |
|---|---|---|---|
| **White** | `#FFFFFF` | Dominant canvas | Primary page background — most sections |
| **Off-white** | `#F7F8FC` | Light rhythm | Alternating light sections (`<SectionWrapper background="off-white">`) |
| **Brand Blue** | `#052698` *(confirm from Marine logo)* | Accent / authority | Headings, links, small accents, footer — **not** full-bleed section fields |
| **Blue Light** | `#1994E1` | Interactivity | Primary CTA / gradient accent — desaturated vs Energy, used sparingly |
| **Cyan** | `#21BCEE` | Interactive accent | Links, section labels, icon accents — used sparingly |
| **Feedback Yellow** | `#FACC15` | Rating stars | Client Feedback star ratings (brief requirement — the current site uses black stars) |

### Neutrals

| Name | Hex | Usage |
|---|---|---|
| White | `#FFFFFF` | Page background, text on dark |
| Off-white | `#F7F8FC` | Alternating section backgrounds |
| Grey 100 | `#F3F4F6` | Card borders, subtle backgrounds |
| Grey 300 | `#DCE3E8` | Dividers, muted text on dark |
| Grey 500 | `#878EA0` | Muted body text, secondary labels |
| Ink | `#0F172A` | Primary text, headings (softer than pure black) |

### Gradient utilities

| Class | Effect |
|---|---|
| `.brand-gradient` | Subtle blue accent gradient (135deg) — **primary buttons only**, not section fields |
| `.brand-gradient-text` | Gradient clipped to text — occasional emphasis on light bg |

> Keep gradient usage **minimal** — the white-dominant theme reads cleaner with flat fills and one accent gradient reserved for the primary CTA.

### Inline highlighting

Key phrases can be highlighted with `text-[var(--color-blue)] font-semibold` within a `<span>` — used sparingly on impactful keywords (e.g. the brand promise).

### Safe Glo sub-palette (scoped to `/safe-glo` only)

> The Safe Glo product page keeps Safe Glo's **own** branding (black / metallic-gold / white) per the brief — deliberately different from the white-dominant Marine site. Applies only on this route. Captured from the client screenshot of safeglolight.com.

| Name | Hex (approx) | Role |
|---|---|---|
| **Near-black** | `#0D0D0D` | Dark section fields, hero, footer, product backdrop |
| **Metallic Gold** | `~#C29A45` *(confirm exact hex from brand asset)* | Signature accent — logo, headings, icon outlines, dividers, CTAs |
| **White** | `#FFFFFF` | Content surface, white cards, body text on dark |

---

## Section Layout

### Light-dominant rhythm

Pages are **mostly white**, with light/off-white alternation for rhythm. Dark fields are the **exception**, not the rule (Energy was the opposite):
- **White** (`bg-white`) — primary content sections (default)
- **Off-white** (`bg-[var(--color-off-white)]`) — alternating sections via `<SectionWrapper background="off-white">`
- **Dark/accent** — reserved for the footer and at most one CTA band; use a light blue or ink tint rather than full indigo
- **Safe Glo page** — the exception: black-dominant with gold accents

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
| `primary` | Blue accent (flat or `.brand-gradient`), white text | Main CTAs ("Contact Us", "Our Services") |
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
