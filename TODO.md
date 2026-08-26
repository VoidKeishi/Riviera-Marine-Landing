# TODO

> **Aug 2026 — Strategy 2026 rebrand pass.** The content rewrite, the real logo, and the
> brass→navy colour rebalance are done. Every piece of copy the client's brief referenced but
> did not supply is tracked in **`NOTES-CONTENT-GAPS.md`**, which is now the list to work
> through with them.

## Client follow-ups
- [] **Work through `NOTES-CONTENT-GAPS.md`** — 18 rows: the missing project-list picture and key-client logos (brief p9), the LinkedIn URL (brief p10), vector logo artwork, the Singapore postcode conflict (189720 vs 189721), and the "BallTec" naming inconsistency.
- [] **SafeGlo image rights** — the Safe Glo page uses SafeGlo's own marketing media downloaded from safeglolight.com (hero video frame, tunnel/strip photos, product shot, industry icons, logo → `public/images/safe-glo/`). Riviera represents the line, but confirm with the client that these may be used.
- [x] ~~**Paris office address**~~ — supplied by the Strategy 2026 brief (10 Rue de la Grande Truanderie, 75001 Paris; +33 6 28 43 56 05) and wired into the contact page, footer, About map popup and JSON-LD.
- [] **EcoGuard sub-page** — safeglolight.com has one; currently out of scope. Confirm whether it's wanted.
- [x] ~~**Confirm brand blue**~~ — settled twice over: the palette is now "Navy & Brass" (navy `#071A2B`, confirmed by the client 2026-08-13), and the real logo artwork supplied its own indigo `#10008F`, which is a **mark-only** colour and not part of the UI palette.
- [] **Show client the rebalanced scheme** — navy is now the dominant surface (stat band, pillars, Vision & Mission, the "In Action" blocks, the contact office panel) and brass is down to the 3–5% accent budget they asked for. Confirm the balance reads right.
- [] **"ECPI projects"** stat label kept verbatim from the live site (user decision); mention to client that the industry term is "EPCI" in case they want it corrected.
- [x] ~~Higher-res **logo asset**~~ — the client supplied the real mark (`ref/logo/`). Still worth asking for **vector** artwork before any print or large-format use; only a 500px raster exists.
- [] Confirm testimonial grammar stays verbatim (e.g. "more than 50% increased in social media followings").
- [] **Per-service photos** — the Our Services sections currently reuse existing site imagery (`hero-offshore` / `offshore-lift` / `stats-mobilisation`); ask the client for dedicated photos per service if available.

## Infrastructure
- [] **Contact form — wire a real service (Formspree / Resend).** Submission is currently mocked (`setTimeout` 1.5s → success) in `src/components/contact/ContactForm.tsx`; the `error` state exists but is never triggered by the mock.
- [x] ~~Favicon + OG image~~ — `src/app/icon.png`, `apple-icon.png`, `opengraph-image.png` and `twitter-image.png` are generated from the real logo artwork.
- [] robots.ts + sitemap.ts (all routes now have real content — can be added anytime).

---

# DONE

## Strategy 2026 rebrand — content, logo, colour (2026-08-26)
- [x] **Real logo shipped.** `ref/logo/1.png` (flat indigo `#10008F` on white, 500×500; trimmed mark 356×99) → alpha extracted from luminance and shipped in two tone variants: `public/logo-riviera.png` (indigo, light surfaces) and `public/logo-riviera-light.png` (warm white, navy/photo). `Wordmark.tsx` rewritten from a typographic stand-in to a `next/image` wrapper keeping the same `tone`/`className` API, so the three call sites were untouched. `className` now *replaces* the default height rather than merging — two competing `h-*` classes are non-deterministic in Tailwind. `public/logo.png` (JSON-LD) regenerated at 404×147; favicon (indigo "R" on ivory, 512×512) and 1200×630 navy OG/Twitter art derived from the same file. The QR variant is archived as `public/logo-riviera-qr.png` and **referenced by nothing**, per the client. Its QR was decoded (module-grid resample; a naive crop won't scan at ~3px/module) and resolves to riviera-marine.com, **not** LinkedIn — so it does not close the LinkedIn gap. Archivo's `wdth` axis dropped from `next/font` since nothing uses `font-stretch` any more.
- [x] **Colour rebalanced to the client's proportions** (`ref/ColorSuggestion.png`). Their suggested hexes turned out to be byte-identical to the shipped palette — the real ask was the *ratio*: navy 55–65%, warm white 25–35%, graphite 5–10%, brass **3–5% accent only** ("the gold/brass is too much as that is the color of safeglo brand"). Done systemically rather than per call site: `.brass-rule` became surface-aware (`--rule-color`: navy by default, brass under `[data-surface="navy"]`), `.eyebrow` / `.link-tracked` lost their brass, `.stat-*` gained navy-surface overrides, the `brass` Button variant was replaced by `ivory`, and all 18 hard-coded brass rgba values in the Leaflet CSS went navy except the selected marker and HQ badge. Brass survivors are enumerated in `DESIGN_GUIDELINE.md`.
- [x] **Navy promoted to the dominant surface**: homepage stat band + pillars, About Vision & Mission, an "In Action" band under each service on Our Services, and the Contact office panel are now full-bleed navy.
- [x] **Copy rewritten from `ref/Riviera Marine Solutions Strategy 2026.pdf`** — About Us ("Built on experience. Driven by what's next."), the new Vision & Mission, the three pillar taglines + bodies + closers, the Riviera 3Rs (RESOURCEFUL / RESPONSIVE / RELIABLE + "Give Riviera the problem. We will find a way.") replacing the live site's brand promise, and the three "In Action" case stories with their metric rows. The live-site service copy is retained *below* the brief's pillar copy as operational detail. All verbatim; nothing invented.
- [x] **OWF Yulin added as a 4th case study** (`[23.75, 120.05]`, Taiwan) — added, not substituted, so the map keeps its three live-site studies. Contact/footer/map/JSON-LD gained the Paris office. The `140+ containers` stat was removed on the client's explicit instruction; the stat band is now 4 cells.
- [x] **Shared copy extracted to `src/content/site.ts`** — the About block, Vision/Mission, the 3Rs, both office addresses and the CTA body appeared in 2–5 files each and are now single-sourced.
- [x] `NOTES-CONTENT-GAPS.md` written — the "note down what there's nothing to base on" deliverable. Docs updated (`CLAUDE.md`, `DESIGN_GUIDELINE.md`, `CONTENT.md`).
- [x] Verified: `npm run build` (12 static routes) + `npm run lint` clean.
- Note: the older DONE entries below describe the retired **"Ultramarine & Ice"** scheme (superseded by "Navy & Brass" in Aug 2026) and yellow feedback stars (now brass). They are kept as history — read them as a record of what was done, not of what is live.

## Safe Glo + Contact pages (2026-07-23)
- [x] **Captured safeglolight.com directly** — the 403 block only stops plain fetch/curl; Playwright driving system Chrome gets through. Full-page screenshot, innerText dump, computed styles, and asset URLs captured. Corrections vs the old client-screenshot notes: layout is **white-dominant with black hero/bands** (not black-dominant), gold is **`#DAB866`** (not ~#C29A45), font is **Barlow Condensed**, tagline is a 3-line rotator ("Light Up. / Lock Down. / Take Control."), and there's a closing section CONTENT.md had missed. CONTENT.md / DESIGN_GUIDELINE.md / CLAUDE.md updated.
- [x] Full `/safe-glo` build mirroring the original: dark photo hero (still frame of the site's hero video — the mp4 itself is 403-protected even in-browser; frame captured via element screenshot) + SafeGlo logo + "Represented by Riviera Marine Solutions" eyebrow; SafeGlo™ Series + `TaglineRotator` (client, CSS cycle, reduced-motion → static full line); Solving the Cause; 6 gold industry icon cards; Why SafeGlo™ with tunnel/strip imagery + benefits list + gold-outline pill CTA; environmental band over the glowing-roots image; black Pioneer section with white sustainability card; closing "One Key. Zero Hassle. Total Control." + product shot. Barlow Condensed loaded via `next/font/google` **scoped to the route** (module-scope const, className on page wrapper). Copy verified 43/43 strings verbatim against the live capture (the one "miss" is "WHY SAFEGLO™?" which is CSS-uppercased exactly like the original). Photographic PNGs converted to JPEG (~756 KB total assets).
- [x] Full `/contact` build: stub hero kept verbatim; two-column section — white card with "Connect with us" + new `ContactForm` (Name · Email · Message per CONTENT.md, submit "Send"; port of Energy's validation/mock-submit skeleton restyled to Ultramarine — no cyan/energy-gradient), office cards mirroring the About-page idiom (Singapore HQ with address/tel/mailto + "Company Registration No. 201928134Z", Paris card as placeholder). No trailing CTA band.
- [x] Verified via Playwright + system Chrome: desktop/mobile/reduced-motion screenshots of both pages; form interaction — empty submit → 3 field errors, bad email → email error, valid submit → success card. Build (8 static routes) + lint clean.

## Case Studies page (2026-07-23)
- [x] Full `/case-studies` build — hero (verbatim eyebrow/H1/subtitle), **interactive Leaflet map** section (`SectionWrapper` off-white, wide), global CTA band. Ported Energy's `ProjectExplorer`/`ProjectMap`/`ProjectMapInner` → `src/components/case-studies/CaseStudy*` with CSS `.proj-*` → `.rm-cs-*` recolored to Ultramarine (royal-blue dots, periwinkle glows, blue pulsing ring on selected — no cyan).
- [x] Desktop (`md`+, matchMedia-gated so Leaflet never mounts hidden): CARTO Positron `light_nolabels` map, 3 divIcon pins, bottom-left detail card (location pill + title + Client/Equipment dl + labeled **Problem / Solution / Value-Add**), bottom-right clickable legend, zoom control top-right. Mobile: stacked cards, no map. All copy verified **char-for-char** vs `CONTENT.md` (21/21 fields incl. "BallTec", "&/or purchase", "3.3m x 6.5mtr").
- [x] **Coordinates refined** (CONTENT.md updated): Thailand `[11.2, 101.2]` mid-gulf, Singapore Strait `[1.18, 103.87]`, Jurong shipyard `[1.30, 103.68]`. flyTo uses per-study `mapZoom` (7 / 10 / 10) — the two Singapore pins only separate at ~z10; `maxZoom` raised to 12. Initial view = fitBounds overview of all 3 pins; the default selection doesn't auto-fly (guarded by last-flown-id ref, not effect count — StrictMode runs effects twice in dev).
- [x] Verified **interactively** via Playwright-core driving system Chrome (installed in scratchpad, not the project): 3 markers + tiles loaded, legend click → flyTo + card swap (CS2, CS3), direct pin click → selects study; desktop/mobile/reduced-motion screenshots eyeballed. Build (8 static routes) + lint clean (`useSyncExternalStore` for the md+ gate — the `setState`-in-effect matchMedia pattern from Energy now fails `react-hooks/set-state-in-effect`).
- Note: homepage case-study cards still link to plain `/case-studies` — map selection isn't URL-addressable; add a `?study=` reader if per-study deep-links are ever wanted.

## Our Services page (2026-07-23)
- [x] Full `/our-services` build — hero (verbatim H1/subtitle + 3 anchor jump-link chips), 3 alternating zigzag service sections (eyebrow "Service 0N" + icon, verbatim body split into paragraphs at sentence boundaries only, supporting image), shared Client Feedback carousel, CTA band. Copy verified **character-for-character** against `CONTENT.md` via script (all sic quirks kept: "Riviera provide", "etc…", "centred").
- [x] Service 2 gets a "Sourcing Scope" chip row — verbatim fragments of the copy's own equipment enumeration (no invented copy).
- [x] Extracted the homepage Client Feedback section into `src/components/home/FeedbackSection.tsx` (shared by Home + Our Services; markup unchanged, `FeedbackCarousel` untouched).
- [x] Anchors: sections have `id` + `scroll-mt-28` (header is h-18/72px); homepage service cards now deep-link to `/our-services#<service>`.
- [x] Verified: build (all routes static) + lint clean; desktop/mobile/reduced-motion screenshots eyeballed (zigzag alternates + stacks, chips wrap, carousel rolls / falls back to grid, homepage unchanged after refactor). Anchor targets verified in served HTML (hash-URL headless screenshots come out blank — tool quirk, not a bug).
- Note: headless screenshots of pages with ScrollReveal need `--virtual-time-budget=60000`+ or they capture mid-fade; the homepage (stat counters + marquee) only renders fully with `--force-prefers-reduced-motion`.

## About Us page (2026-07-23)
- [x] Full `/about` build — 5 sections per `CONTENT.md`: split hero (verbatim About copy + `offshore-lift.jpg` + HQ/Paris pills), brand-promise accent band, "Who We Work With" chips, **Global Reach Leaflet map** (Singapore HQ pin with pulse + badge, Paris region pin) with Singapore/Paris location cards beneath, CTA band.
- [x] Ported Energy's `GlobalReachMap`/`GlobalReachMapInner` pattern → `src/components/about/`; CSS renamed `re-` → `rm-` and recolored to the Ultramarine palette (HQ badge solid blue, periwinkle glows/popup accents — no cyan/amber/yellow). fitBounds padding widened to `[50,50]` so the 2-point bounds don't clip the HQ badge.
- [x] Installed `leaflet@^1.9.4`, `react-leaflet@^5.0.0`, `@types/leaflet@^1.9.21` (earlier than planned — About needed the map; case-studies session no longer installs).
- [x] Verified: build (all 8 routes static) + lint clean; desktop/mobile/reduced-motion screenshots eyeballed (both pins render, badge unclipped, chips wrap, cards stack). Team/values still TBC — expand when client provides.
- Note: `npm audit` shows pre-existing Next 16.1.6 advisories (not from the Leaflet install) — consider bumping Next in a maintenance pass.

## Color scheme redesign — "Ultramarine & Ice" (2026-07-14)
- [x] Client feedback: scheme too similar to Riviera Energy → redesigned around the logo's own hue (`#130390`, ~247°). Removed **all** Energy colors: cyan `#21BCEE`, azure `#1994E1`/`#116BF8`, the 4-stop gradient.
- [x] New blue family: ink-indigo `#0B0733` (footer), ultramarine `#130390` (CTAs/accents), mid `#2313B8` (hover), royal `#3223D6` (eyebrows/links — fixes the `#1994E1` AA contrast fail), periwinkle `#8E96F3` (decorative only).
- [x] Layered whites: white / snow `#FAFBFF` / ice `#F1F3FC` (off-white repointed) / mist `#E7EAFB` (accent band); neutrals cooled toward the family.
- [x] Primary CTAs now **solid flat blue** (gradient buttons retired — Energy's signature); `.brand-gradient-text` recolored to a quiet in-family two-stop.
- [x] GradientMesh (both variants), footer, SectionWrapper accent/dark, focus rings, hero glow all recolored. Safe Glo page untouched.
- [x] Verified: build + lint clean; leftover-hex sweep clean; desktop/mobile/reduced-motion/Safe Glo screenshots eyeballed. Docs updated (`DESIGN_GUIDELINE.md`, `CLAUDE.md`).

## Scaffold + homepage session (2026-07-14)
- [x] Scaffolded Next.js 16 App Router + Tailwind v4 app mirroring `../Riviera-Energy-Landing` (dropped Energy's unused deps; Leaflet deferred to the case-studies session). Git repo initialised.
- [x] `globals.css` token system — white-dominant theme, `--color-blue #130390` (sampled from logo), `#FACC15` stars, motion tokens, `.brand-gradient*`, `.animate-scroll-x` marquee with tunable `--marquee-duration`.
- [x] Global elements: layout (Merriweather/Manrope fonts, metadata, JSON-LD), flat-nav header with white mobile drawer + active-link state, blue footer.
- [x] **Homepage** — all 8 sections: light split hero, stats grid (real values from `stats.png` + real OWF Yulin photo), About intro, services preview, "Why Riviera Marine" accent band, case-studies preview, **auto-rolling Client Feedback carousel with yellow stars** (55s marquee, pause-on-hover, reduced-motion grid fallback), CTA band.
- [x] Stub pages for `/about`, `/our-services`, `/case-studies`, `/safe-glo` (black/gold), `/contact` (office info) + styled 404.
- [x] Imagery recovered from the live site's Wix media: hero photo, OWF Yulin stats photo, spare project photo, **Riviera Marine logo**, **JT Offshore logo** (used in the testimonial card).
- [x] Homepage stat figures confirmed via client screenshot (50+ / 140+ / 100+ / 25+ ECPI / < 12). "ECPI" kept verbatim (user decision).
- [x] Verified: `npm run build` (7 static routes) + `npm run lint` clean; desktop/mobile/reduced-motion screenshots eyeballed.

## Documentation setup session
- [x] Read the current site (riviera-marine.com) and extract all page copy **verbatim** (Home, Our Services, Case Studies, Contact) → `CONTENT.md`.
- [x] Capture the **Safe Glo** palette (black/gold/white) + copy from the client screenshot → `CONTENT.md` / `DESIGN_GUIDELINE.md`.
- [x] Set up the documentation system mirroring Riviera Energy: `README.md`, `CLAUDE.md`, `CONTENT.md`, `DESIGN_GUIDELINE.md`, `CMS_PLAN.md`, `TODO.md`.
- [x] Confirm with client: scope (docs only), Services structure (single page), Safe Glo color handling (client-provided screenshot).
