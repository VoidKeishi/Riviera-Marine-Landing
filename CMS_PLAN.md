# Sanity CMS Integration — Content Manageability Report

Reference implementation: `../Riviera-Energy-Landing` (same stack; singleton + collection pattern). Note: Energy shipped with content **hardcoded** — this is an **aspirational plan** for making Marine's content client-editable if budget allows.

---

## Content Categorization by Page

### Home (`/`)

| Content Block | Editable | Add/Remove | Requires Dev |
|---|---|---|---|
| Hero headline & CTA labels | Yes | — | — |
| Stats (5) — label, value | Yes | Yes — add/remove | — |
| About intro paragraph | Yes | — | — |
| Services preview (3) — title, summary | Yes | — | Add new service (new section) |
| Brand promise + body | Yes | — | — |
| Case-study preview | Yes (via `caseStudy` collection) | — | — |
| Testimonials (4) — rating, quote, name, role, company/logo | Yes | Yes — add/remove/reorder | — |
| CTA band — heading, body, button label | Yes | — | — |

### About (`/about`)

| Content Block | Editable | Add/Remove | Requires Dev |
|---|---|---|---|
| Hero title, body paragraph | Yes | — | — |
| Brand promise section | Yes | — | — |
| "Who we work with" (partner types) | Yes | Yes — add/remove | — |
| Global Reach locations (Singapore, Paris) | Yes | Yes — add/remove | Map layout may need dev if count changes |
| Team members (TBC — future) | Yes | Yes — add/remove | Photos + layout dev |
| CTA section | Yes | — | — |

### Our Services (`/our-services`)

| Content Block | Editable | Add/Remove | Requires Dev |
|---|---|---|---|
| Hero title, subtitle | Yes | — | — |
| Service sections (3) — title, body | Yes | **Yes — ideal CMS collection** | — |
| Client Feedback carousel (shared) | Yes | Yes | — |
| CTA buttons | Yes | — | — |

### Case Studies (`/case-studies`)

| Content Block | Editable | Add/Remove | Requires Dev |
|---|---|---|---|
| Hero title, subtitle | Yes | — | — |
| Case study entries (3) — title, location, coordinates, sector, client, equipment, problem, solution, valueAdd | Yes | **Yes — this is the ideal CMS collection** | — |
| CTA section | Yes | — | — |

> Case Studies is the strongest candidate for CMS — structured, map-driven data that will grow, directly analogous to Energy's `project` schema.

### Safe Glo (`/safe-glo`)

| Content Block | Editable | Add/Remove | Requires Dev |
|---|---|---|---|
| Hero title, tagline | Yes | — | — |
| Section copy (Solving the Cause / Why SafeGlo / Environmental / Pioneer) | Yes | — | Section layout is dev |
| Industries served (6) — label | Yes | Yes — add/remove | Icon requires dev |
| Benefit points (3) & sustainability list (5) | Yes | Yes — add/remove | — |
| Black/gold branding & palette | — | — | **Yes — scoped styling is dev** |

### Contact (`/contact`)

| Content Block | Editable | Add/Remove | Requires Dev |
|---|---|---|---|
| Hero title, description | Yes | — | — |
| Singapore office address | Yes (via `companyInfo`) | — | — |
| Phone number, email | Yes (via `companyInfo`) | — | — |
| Registration number | Yes | — | — |
| Contact form | — | — | **Yes — validation + submission logic** |

### Header & Footer (global)

| Content Block | Editable | Add/Remove | Requires Dev |
|---|---|---|---|
| Footer address, phone, email | Yes (via `companyInfo` singleton) | — | — |
| Brand promise / tagline | Yes | — | — |
| Registration number | Yes | — | — |
| Navigation links | — | — | **Yes — routes are hardcoded, adding pages needs dev** |
| Footer quick links | Yes (label) | — | Adding new pages needs dev |

---

## Proposed Sanity Schemas

### Singletons (one instance each)

| Schema | Key Fields | Notes |
|---|---|---|
| `companyInfo` | address, phone, email, registrationNo, brandPromise, presence[] | Reused by Contact page + Footer |
| `homePage` | heroHeadline, ctaLabels, stats[], aboutParagraph, brandPromiseBody, ctaBandText | Home static text |
| `aboutPage` | heroTitle, bodyParagraph, brandPromiseBody, partnerTypes[], globalReachLocations[] | About static text |
| `servicesPage` | heroTitle, heroSubtitle | Our Services header text (services themselves = collection) |
| `caseStudiesPage` | heroTitle, heroSubtitle | Case Studies header text (studies = collection) |
| `safeGloPage` | heroTitle, tagline, sections[], industries[], benefits[], sustainability[] | Safe Glo static content |
| `contactPage` | heroTitle, description | Contact header text |

### Collections (multiple documents, add/remove/reorder)

| Schema | Key Fields | Notes |
|---|---|---|
| `caseStudy` | title, location, sector, `coordinates{lat,lng}`, client, equipment, problem, solution, valueAdd, displayOrder, isFeatured | Closest to Energy's `project` pattern — drives the map |
| `testimonial` | rating, quote, name, role, company, logo(image), displayOrder, isActive | Feedback carousel (yellow stars) |
| `service` | title, summary, body, icon(select), displayOrder | Our Services sections + Home preview |
| `partner` | name, logo(image), displayOrder | Optional partner/client logo strip |

---

## What Stays Hardcoded (requires dev to change)

- **Page routes** — `/about`, `/our-services`, `/case-studies`, `/safe-glo`, etc. Adding a new top-level page = new route + component + nav entry
- **Navigation structure** — header links and footer quick links are tied to routes
- **Section order & layout** — which sections appear on each page and their arrangement
- **Icons** — SVG icons in service/industry cards, mapped from string IDs to components
- **Design/styling** — colors ("more white, less blue"), the Safe Glo black/gold sub-palette, typography, animations
- **Feedback carousel behavior** — the `.animate-scroll-x` marquee + star rendering
- **Case-study map behavior** — how coordinates render on the Leaflet map
- **Contact form logic** — validation, submission handler

---

## Summary: What's Realistic

**High value, low effort (do first):**
- `companyInfo` singleton — one schema powers Contact page + Footer, frequently needed edits
- `caseStudy` collection — structured, map-driven, most likely to grow (mirrors Energy's `project`)
- `testimonial` collection — client will want to add/remove feedback

**Medium value (do if budget allows):**
- `service` collection — lets the client edit/reorder the 3 services
- Page-text singletons (`homePage`, `aboutPage`, `safeGloPage`, etc.) — copy tweaks without deploys
- `partner` collection — if a client/partner logo strip is added

**Low value / high effort (skip or defer):**
- Adding entirely new top-level pages — needs new route, component, nav update
- Navigation structure — tightly coupled to routes
- Section reordering within pages — layout is component-driven
- Safe Glo scoped styling — bespoke black/gold theme is dev-owned
