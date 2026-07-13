# TODO

## Design & build
- [] Theme: **more white, less blue** — modern, clean. Demote blue from full-bleed section fields to a refined accent; white/off-white dominant. (See `DESIGN_GUIDELINE.md`)
- [] Confirm the **Marine brand blue** hex from the logo (`DESIGN_GUIDELINE.md` uses Energy's `#052698` as a placeholder accent).
- [] Client Feedback section: **auto-rolling carousel** like Energy's customer/partner strip (`.animate-scroll-x` marquee, pause-on-hover). **YELLOW stars `#FACC15`** — the current site uses black stars (ref `image.png`). Cards: quote + name + role + optional company logo (e.g. "JT OFFSHORE"). Star SVG is net-new.
- [] Case Studies: replicate Energy's **interactive map** feature (`ProjectExplorer` / Leaflet). 3 studies with coordinates (Thailand offshore, Singapore offshore, Singapore shipyard) — **refine the indicative coordinates** in `CONTENT.md`.

## Pages
- [] **About Us** — net-new page: company story + brand promise + Global Reach map (Singapore HQ + Paris). Team/values content **TBC — client to provide**.
- [] **Safe Glo** — net-new product page in the **black / metallic-gold / white** palette + project layout. **Confirm exact gold hex** (`~#C29A45`) from a brand asset. Decide if the EcoGuard sub-page is in scope.
- [] **Our Services** — single page, 3 service sections (verbatim copy in `CONTENT.md`).

## Content gaps (client to provide)
- [] **Homepage stat figures** — real numbers TBC (currently JS placeholders "0+"): combined experience (years), containers loaded/lashed/delivered, satisfied clients, EPCI projects mobilised, response time (hours).
- [] Hero / section **imagery** (marine / energy / offshore).

## Infrastructure (separate session)
- [] Scaffold the Next.js app by mirroring the Energy stack (Next 16 App Router, Tailwind v4, Leaflet + react-leaflet).
- [] Contact form — wire a real service (Formspree / Resend); currently a mock.

---

# DONE

## Documentation setup session
- [x] Read the current site (riviera-marine.com) and extract all page copy **verbatim** (Home, Our Services, Case Studies, Contact) → `CONTENT.md`.
- [x] Capture the **Safe Glo** palette (black/gold/white) + copy from the client screenshot → `CONTENT.md` / `DESIGN_GUIDELINE.md`.
- [x] Set up the documentation system mirroring Riviera Energy: `README.md`, `CLAUDE.md`, `CONTENT.md`, `DESIGN_GUIDELINE.md`, `CMS_PLAN.md`, `TODO.md`.
- [x] Confirm with client: scope (docs only), Services structure (single page), Safe Glo color handling (client-provided screenshot).
