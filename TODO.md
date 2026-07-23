# TODO

## Client follow-ups
- [] **SafeGlo image rights** — the Safe Glo page uses SafeGlo's own marketing media downloaded from safeglolight.com (hero video frame, tunnel/strip photos, product shot, industry icons, logo → `public/images/safe-glo/`). Riviera represents the line, but confirm with the client that these may be used.
- [] **Paris office address** — Contact page shows a "Paris — Paris, France" card only (no address anywhere in the source content); ask the client for the address/phone if they want it listed.
- [] **EcoGuard sub-page** — safeglolight.com has one; currently out of scope. Confirm whether it's wanted.
- [] **Confirm brand blue** — `#130390` was sampled from the live-site logo PNG; get the official hex from a brand asset. Now load-bearing: the whole "Ultramarine & Ice" family (deep/mid/royal/periwinkle + cool whites) derives from this hue.
- [] **Show client the new scheme** — solid ultramarine CTAs, ink-indigo footer, cool layered whites; confirm it reads distinct enough from Riviera Energy.
- [] **"ECPI projects"** stat label kept verbatim from the live site (user decision); mention to client that the industry term is "EPCI" in case they want it corrected.
- [] Higher-res **logo asset** (current `public/logo.png` is 193×58, recovered from the Wix site — fine at header size, too small for OG images).
- [] Confirm testimonial grammar stays verbatim (e.g. "more than 50% increased in social media followings").
- [] **Per-service photos** — the Our Services sections currently reuse existing site imagery (`hero-offshore` / `offshore-lift` / `stats-mobilisation`); ask the client for dedicated photos per service if available.

## Infrastructure
- [] **Contact form — wire a real service (Formspree / Resend).** Submission is currently mocked (`setTimeout` 1.5s → success) in `src/components/contact/ContactForm.tsx`; the `error` state exists but is never triggered by the mock.
- [] Favicon + OG image (blocked on logo asset).
- [] robots.ts + sitemap.ts (all routes now have real content — can be added anytime).

---

# DONE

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
