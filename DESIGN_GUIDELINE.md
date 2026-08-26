# Design Guideline — Riviera Marine

A human-friendly guide to the visual system for the Riviera Marine website. This is the **"Navy & Brass"** rebrand delivered against the client's 2026 brief (`ref/email.md`, `ref/Draft.png`, `ref/ColorScheme.png`, `ref/Riviera Marine Solutions Strategy 2026.pdf`). The site must look **nothing like Riviera Energy** — the previous "Ultramarine & Ice" theme is fully retired. The feel is **editorial-industrial**: warm-white dominant, deep-navy full-bleed bands, brass used as a restrained accent, uppercase expanded headlines ending in periods, hairline dividers, duotone industrial photography.

Brand language (from the Strategy 2026 deck):
- Tagline / hero headline: **"Mobilising Success, Together."**
- Three pillars: **SOLVE.** (Strategic Procurement Recovery) · **GROW.** (Global Market Access) · **IMPROVE.** (Sustainable Asset Management Programs)
- Reputation line: "Reliable. Resourceful. Responsive." (existing site copy keeps "Reliability, Reactivity, and Responsiveness.")

---

## Fonts

| Font | Tailwind class | Where it's used |
|---|---|---|
| **Archivo** (variable, incl. `wdth` axis) | `font-display` | All headings, stat numbers, pillar words, wordmark, numeric motifs |
| **Inter** (variable) | `font-sans` | Body text, navigation, buttons, labels — the default site font |

Loaded via `next/font/google` in `layout.tsx` as CSS variables (`--font-archivo`, `--font-inter`); `@theme inline` maps them to `--font-display` / `--font-sans`. Archivo is loaded with `axes: ["wdth"]`, but **headlines use the normal width** — the client found the Expanded (125%) headlines too wide. The `font-stretch-expanded` utility survives only in the small `Wordmark` logotype.

**Site-wide headline pattern:** `font-display font-bold uppercase tracking-[0.02em]` + a **trailing period in the copy** ("About Us.", "Case Studies.") — often with the last word in `text-brass`.

The Safe Glo page keeps its own route-scoped **Barlow Condensed** (see sub-palette below).

---

## Colors — "Navy & Brass"

> Exact palette from the client's mood board. One rule above all: **brass is a detail color, not a field color** — thin rules on navy, stars, two display accent words. Never large brass surfaces.

### Proportion (client-specified, `ref/ColorSuggestion.png`, Aug 2026)

The client's note: *"the gold/brass is too much as that is the color of safeglo brand, so here's a suggestion."* The suggested hexes are identical to the ones already shipped — what changed is the **balance**:

| Colour | Role | Share of the page |
|---|---|---|
| Deep Riviera Navy `#071A2B` | **Primary brand colour** | 55–65% |
| Warm White `#F7F6F2` | Primary background / space | 25–35% |
| Graphite `#33383D` | Body copy, secondary type | 5–10% |
| Muted Brass `#B8945A` | **Accent only** | 3–5% |

Navy is therefore the dominant *surface*, not merely a band: the homepage stat band and pillars, the About Vision & Mission, every "In Action" block on Our Services, and the Contact office panel are all full-bleed navy.

**Where brass is still allowed** (this is the whole 3–5% budget):

- `.brass-rule` — but only on `data-surface="navy"`; on light surfaces the same class renders navy
- the two display accent words: "Together." in the hero H1 and "Experts." in the closing CTA (the latter uses `brass-deep` because those CTA bands are light)
- feedback stars, via `--color-star`
- the header active-link underline and mobile-drawer active border
- the 3Rs underline decorations
- the selected case-study map marker and the map's HQ badge
- `.stat-unit` and `.eyebrow` when they sit on a navy surface

Everywhere else brass was replaced by navy or ivory.
>
> Note on the navy: the client explicitly confirmed (2026-08-13) that the navy must be **exactly `#071A2B`** — the hex printed on the mood board. An earlier attempt to use the board's *rendered* pixel value (`#021423`, darker) was rejected. The labeled hex is canonical.

### Core palette

| Name | Hex | Token | Usage |
|---|---|---|---|
| **Deep Riviera Navy** | `#071A2B` | `--color-navy` | Dark bands, footer, primary buttons, headings on light |
| Navy Soft | `#0E2A40` | `--color-navy-soft` | Hover step for navy fills; raised surfaces on navy |
| Navy Deep | `#04111D` | `--color-navy-deep` | Footer bottom bar, map popup tips |
| **Muted Brass** | `#B8945A` | `--color-brass` | Rules, icons, stars, display-size accent words (~5.9:1 on navy) |
| Brass Deep | `#85683C` | `--color-brass-deep` | **Small brass text on light** — eyebrows, tracked links (~4.9:1 on ivory, AA) |
| Brass Light | `#CBA76B` | `--color-brass-light` | Hover step; on-navy eyebrows and link hovers |
| **Warm White (Ivory)** | `#F7F6F2` | `--color-ivory` | Page background — the dominant canvas |
| Stone | `#EFECE5` | `--color-stone` | Alternating sections |
| Sand | `#E5E1D6` | `--color-sand` | Location pills, icon chips, map background |
| Hairline | `#DAD5C8` | `--color-hairline` | Borders, dividers (`divide-hairline`) |
| **Graphite** | `#33383D` | `--color-graphite` | Body text |
| Text muted | `#6B7076` | `--color-text-muted` | Secondary labels |
| On-dark | `#F7F6F2` / `#A9B4BD` | `--color-text-on-dark(-muted)` | Text on navy bands |
| Stars | = brass | `--color-star` | Feedback star ratings (supersedes the old yellow `#FACC15` spec) |
| Brand Indigo | `#10008F` | `--color-brand-indigo` | **The real logo artwork only.** Not a UI colour, not a palette member |

### Contrast rule (important)

Base brass `#B8945A` **fails AA for small text on ivory** (~2.9:1). Small brass text on light backgrounds always uses `brass-deep`. Base brass is fine at display sizes, as a fill behind navy text, and as text on navy.

### Brass details vocabulary

- `.brass-rule` — the 40×2px bar that opens nearly every section (a `w-6` variant opens footer columns / stat cells). **Surface-aware**: `var(--rule-color)` resolves to navy by default and to brass under `[data-surface="navy"]`
- `.eyebrow` — uppercase 0.2em-tracked label; muted graphite on light, on-dark-muted on navy
- `.link-tracked` — "LEARN MORE →"-style uppercase tracked link; navy on light, ivory on navy
- `.img-duotone` — `grayscale + sepia` filter that pulls photography into the warm palette
- Numeric motifs — "01 / 03" indices in `font-display text-brass`
- Offset brass hairline frame — `absolute -right-4 -top-4 border border-brass` behind feature photos

Gradient buttons, gradient text, and `GradientMesh` are **gone**. Corners are square (`rounded-none`) everywhere except tiny elements where rounding is structural (spinner, legend dots).

### Inline highlighting

Key phrases: `text-navy font-semibold` in running text; single accent words in headings: `text-brass`.

### Safe Glo sub-palette (scoped to `/safe-glo` only)

Unchanged by the rebrand — Safe Glo keeps its **own** branding (values measured from safeglolight.com, 2026-07-23) and now harmonises naturally with brass:

| Name | Hex | Role |
|---|---|---|
| Near-black | `#0D0D0D` | Hero, dark bands |
| Metallic Gold | `#DAB866` | Signature accent |
| White | `#FFFFFF` | Content sections |
| Body grey | `#424242` / `#2b2b2b` | Body / headings on white |

Type: Barlow Condensed, route-scoped via `next/font`. CTAs: gold-outline pills.

---

## Section Layout

### Light-dominant rhythm with navy punctuation

- **`base`** (`bg-ivory`) — default content sections
- **`stone`** (`bg-stone`) — alternating sections
- **`navy`** (`bg-navy`) — full-bleed brand bands (brand promise, "Why Riviera Marine"); at most one or two per page. `SectionWrapper` sets `data-surface="navy"` so headings flip to ivory automatically.
- Footer is navy; the last content section before it stays light to avoid navy-on-navy.

### Section header pattern

```
1. brass-rule  — <span className="brass-rule" /> (mx-auto when centered)
2. Eyebrow     — .eyebrow ("Who We Are", "Track Record"); text-brass-light on navy
3. H2          — headline pattern, trailing period, optional text-brass last word
4. Subtitle    — optional, body font, muted
```

Each wrapped in `<ScrollReveal>` with staggered `delay` (0/100/200ms).

### Spacing tokens

| Token | Value | Typical use |
|---|---|---|
| Section padding | `py-16 sm:py-24 md:py-32` | Vertical section spacing |
| Content max-width | `max-w-7xl` (or `max-w-3xl` centered) | Container width |
| Grid gap | `gap-6` to `gap-8` (or `gap-0` + `divide-x divide-hairline`) | Grids |
| Header → content | `mt-12` to `mt-16` | Section header to body |

Column layouts (pillars, stat band) prefer **hairline dividers** (`md:divide-x md:divide-hairline`) over card boxes.

---

## Components

### WaterRippleHero (homepage)

Full-bleed water photo (`88svh`, the client's requested "photo with the water background") with an **interactive WebGL ripple simulation** — moving/clicking the pointer disturbs the water surface.

- `water-ripple-engine.ts` — framework-free WebGL1 engine: ping-pong height-field sim, drop/update/render passes, cover-fit UVs matching `object-cover`, DPR cap 1.5, idle GPU sleep after 4s, pauses offscreen/hidden-tab.
- `WaterRippleHero.tsx` — layer stack: static `<Image priority>` (the LCP element, never unmounted) → canvas (fades in when ready) → navy scrim (above the canvas so ripples distort only the photo and text contrast stays constant) → server-rendered copy.
- Progressive enhancement: no WebGL / no float FBO / `prefers-reduced-motion` → static photo, nothing breaks.
- Ambient drops make the effect discoverable; they stop permanently on first user interaction.

### Header (HeaderClient)

Two states: **transparent over the homepage hero** (`pathname === '/' && !isScrolled`) — light Wordmark, white/85 links — and **solid** (`bg-ivory border-b border-hairline shadow-sm`) everywhere else / after scroll. Active link gets a brass underline. Mobile drawer is ivory with the Wordmark.

### Wordmark

The **real client logo** (`ref/logo/1.png`), not a typographic stand-in. The artwork is flat indigo `#10008F` on white at 500×500; the trimmed mark is 356×99. Two pre-rendered tone variants ship because indigo is unreadable on navy and on the photo hero:

| Asset | Fill | Used on |
|---|---|---|
| `public/logo-riviera.png` | indigo `#10008F` | light surfaces — scrolled header, mobile drawer |
| `public/logo-riviera-light.png` | warm white `#F7F6F2` | navy / photo — footer, header over the hero |
| `public/logo-riviera-qr.png` | indigo + QR block | **archive only** — the client asked that it never go on the site |

`Wordmark.tsx` is a thin `next/image` wrapper: `tone: 'dark' | 'light'`, `priority` for the header, and a `className` that **replaces** (not merges with) the default height so Tailwind cannot resolve two competing `h-*` classes. `public/logo.png` (indigo on ivory) is the JSON-LD `logo`; `src/app/icon.png` / `apple-icon.png` are the indigo "R" on warm white; `src/app/opengraph-image.png` / `twitter-image.png` are the white mark on a navy field.

Only a 500px raster was supplied — request vector artwork before any print or large-format use.

### Button

Polymorphic — `<Link>` when `href` is provided. All variants: `rounded-none`, uppercase `tracking-[0.12em]` label.

| Variant | Appearance | Where used |
|---|---|---|
| `primary` | Solid navy, ivory text, navy-soft hover | Main CTAs on light |
| `secondary` | 1px navy border, transparent, `bg-navy/5` hover | Secondary actions |
| `ivory` | Solid warm white, **navy** text, white hover | CTAs on navy bands / photo hero (replaced the old `brass` fill — a brass *field* blew the accent budget) |
| `outline-light` | 1px ivory border, ivory text, `bg-ivory/10` hover | Secondary CTA on dark |

### SectionWrapper

`background`: `'base' | 'stone' | 'navy'`; `wide` toggles `max-w-7xl` ↔ `max-w-[1400px]`. Navy sets `data-surface="navy"` (flips heading colors via globals.css).

### Stat band (StatCard)

The counters live on the homepage as a **full-bleed navy band**, not cards: 4 cells in `grid-cols-2 md:grid-cols-4`, divided by `white/12` hairlines. (The fifth cell, `140+ containers`, was removed on the client's instruction in the Strategy 2026 brief.) Each cell: small brass rule → count-up number → tracked uppercase unit → muted label. The cells are surface-agnostic; `.stat-value` / `.stat-unit` / `.stat-label` overrides under `[data-surface="navy"]` flip them for the dark band. Count-up runs on viewport entry (rAF, eased); reduced motion shows final values.

### FeedbackCarousel

`.animate-scroll-x` marquee (doubled array, `w-max` track, pause-on-hover). Cards: `rounded-none border-hairline bg-ivory`; stars are **brass** via `--color-star` (empty stars `text-hairline`).

### CaseStudyExplorer + map

Desktop (md+): Leaflet map (CARTO Positron tiles) on a **sand** background with **navy** markers, glows and popup borders. Brass survives only on the selected marker's ring and the HQ badge. Four pins as of Aug 2026 — the three live-site studies plus OWF Yulin, Taiwan. Overlaid ivory detail card (Problem / Solution / Value-Add labeled in navy) + legend selector. Mobile: stacked hairline cards. Leaflet CSS lives in `globals.css` (`.rm-marker*`, `.rm-popup*`, `.rm-cs-marker*`).

### Card patterns

- **Pillar columns** (home): no boxes — hairline-divided columns with "01 / 03" index, brass icon, pillar word (SOLVE./GROW./IMPROVE.), service name, `.link-tracked` link.
- **Case-study preview cards**: `border-hairline bg-ivory rounded-none`, sand location pill, brass index, lift + brass border on hover.
- **Feature photos**: `.img-duotone` + offset brass hairline frame; navy-band photos get a navy gradient + caption.

---

## Motion

### Easing functions

| Token | CSS value | Character |
|---|---|---|
| `--ease-flow` | `cubic-bezier(0.22, 1, 0.36, 1)` | Smooth deceleration — scroll reveals |
| `--ease-lift` | `cubic-bezier(0.33, 1, 0.68, 1)` | Subtle lift — card hovers |

### Durations

| Token | Value | Use |
|---|---|---|
| `--duration-fast` | 200ms | Micro-interactions |
| `--duration-base` | 400ms | Standard transitions |
| `--duration-smooth` | 700ms | Scroll reveals, canvas fade-in |
| `--duration-slow` | 1000ms | Extended reveals |

### Animation patterns

- **Water ripple**: pointer-driven WebGL sim on the homepage hero (see component above)
- **Scroll reveal**: fade-up 700ms on viewport entry
- **Feedback carousel**: infinite horizontal scroll, pauses on hover
- **Stat counters**: count-up on viewport entry
- **Card hover**: `-translate-y-1` + shadow, `--ease-lift`
- **All animations** respect `prefers-reduced-motion: reduce` (the ripple canvas is not even mounted)

---

## Responsive

### Breakpoints (Tailwind defaults)

| Prefix | Min-width | Notes |
|---|---|---|
| (none) | 0 | Mobile-first base styles |
| `sm` | 640px | Larger phones |
| `md` | 768px | Tablets — case-study map appears at `md`+ |
| `lg` | 1024px | Desktops — full header nav |

### Type scale progression

| Element | Mobile | Tablet (md) | Desktop (lg+) |
|---|---|---|---|
| Hero H1 | `text-4xl` | `text-6xl` | `text-7xl` (xl) |
| Section H2 | `text-3xl` | `text-4xl` | `text-5xl` |
| Body text | `text-base` | `text-lg` | — |
| Stat numbers | `text-4xl` | `text-5xl` | — |

### Layout shifts

- **Stat band**: 2 columns mobile → 5 across at `md` (hairline-divided)
- **Pillars**: stacked mobile → 3 hairline-divided columns at `md`
- **Case studies**: stacked cards mobile → map + detail + legend at `md`+
- **Hero**: `88svh` (svh avoids mobile URL-bar resize churn), copy left-aligned over the scrim
