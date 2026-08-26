# Content gaps and open questions — Strategy 2026 rebrand

Written 2026-08-26, alongside the content rewrite from
`ref/Riviera Marine Solutions Strategy 2026.pdf`.

This file lists every place where the site's copy could **not** be sourced from the
Strategy 2026 brief or from the live site (https://www.riviera-marine.com/). Nothing in
these rows was invented. Each one needs either material from the client or a decision
from them. Fix them manually once that material arrives.

---

## 1. Blocking — the client owes us material

| # | Gap | Where it would go | What we need |
|---|---|---|---|
| 1 | **Project list (brief, page 9)** — the brief says *"Insert the list of projects here, see picture I included of the list of projects."* No such picture is in `ref/`. | A new "Experience, Reach and Proof" section, most naturally on `/case-studies` or `/about`. | The picture, or the list as text. **The section has not been built** — a placeholder would be invented copy. |
| 2 | **Key-client logos (brief, page 9)** — *"& well as logo of key clients"*. No logo files supplied. | Same section as #1, as a logo strip. | The logo files, plus written confirmation that Riviera has permission to display each client's mark. |
| 3 | **LinkedIn page (brief, page 10)** — *"Need to add in Linkedin Page – either address or qr code"*. | Footer social row, and the contact page. | The LinkedIn URL. The QR code embedded in `ref/logo/2.png` was decoded and resolves to `https://www.riviera-marine.com`, **not** to LinkedIn — so it is not the answer. |
| 4 | **Vector logo** — only a 500 × 500 raster (`ref/logo/1.png`) was supplied. The web assets derived from it are fine at screen sizes, but there is no source for print, large-format OG art, or a crisp favicon at odd sizes. | Everywhere the mark appears. | An SVG, AI, EPS or PDF of the mark. |
| 5 | **Rights to the SafeGlo imagery** — the photos in `public/images/safe-glo/` were captured from safeglolight.com. | `/safe-glo`. | Written confirmation from the client that Riviera may use SafeGlo's marketing imagery. |

## 2. Conflicts — we made a call, please confirm

| # | Conflict | What we did | Why |
|---|---|---|---|
| 6 | **Singapore postcode.** The brief (page 10) says `189721`. The live site, `CONTENT.md`, and all previous code say `189720`. | **Kept `189720`.** | A postal code appears in structured data and on every page. We do not silently change a published address when the client's own live site disagrees with their brief. One of the two is a typo; the client should say which. |
| 7 | **"BallTec" named in a case study.** On `/case-studies`, the "Offshore Container – Hazardous Zone" study lists the client as the anonymous *"UK Subsea Equipment Manufacturer"*, but the Value Add sentence names *BallTec*. | **Left verbatim as published on the live site.** | Both readings are already public on riviera-marine.com. Naming or anonymising a client is the client's decision, not ours. Ask whether to name BallTec throughout or redact the name. |
| 8 | **"ECPI projects"** in the homepage stat band is a misspelling of EPCI. | **Kept, sic.** | Previously confirmed by the client as deliberate — it matches the live site. |
| 9 | **`20M – 28M EWL`** in the OWF Yulin case study. The unit is ambiguous in the brief; most likely metres, but written with a capital M. | **Reproduced exactly as written.** | Guessing a unit on an engineering spec is worse than reproducing it. |

## 3. Content retained from the live site because the brief does not cover it

The brief is a *voice* document; it does not replace every page. These blocks were kept
from https://www.riviera-marine.com/ and are unaffected by the rebrand:

| # | Content | Where |
|---|---|---|
| 10 | The four client testimonials (grammar sic). | Home, `/our-services` — `FeedbackCarousel` |
| 11 | The three original case studies (offshore container, mooring buoys, vessel support). | `/case-studies` — the brief adds OWF Yulin but removes nothing |
| 12 | The long-form service descriptions. | `/our-services` — these sit *below* the brief's pillar copy, as operational detail |
| 13 | "Who We Work With" — Operators, EPCI Contractors, Vessel & Tug Owners, Installation Aids & Marine Support Partners. | `/about` |
| 14 | Homepage stats `50+ years`, `100+ clients`, `25+ ECPI projects`, `< 12 hours`. | Home — from the client's earlier `stats.png` |
| 15 | The entire `/safe-glo` product copy. | `/safe-glo` — from safeglolight.com; the brief's page 7 was added *on top* as Riviera's own framing |

## 4. Removed on the client's instruction

| # | What | Source |
|---|---|---|
| 16 | The stat **">150 containers lashed and loaded"** (rendered as `140+ containers`) is gone from the homepage stat band, which is now four cells. | Brief, page 9: *"DO NOT include '>150 containers lashed and loaded'"* |

## 5. Design direction still to be checked with the client

| # | Item | Status |
|---|---|---|
| 17 | Brief page 1: *"COVER. I do not want to show someone's face. Keep it simple, cinematic photo with energy offshore background. Remove also the button 'our approach'."* | The hero photo (`hero-offshore.jpg`) shows no faces and is a cinematic offshore scene, so it complies. There is no "our approach" button on the site. **Worth confirming the client considers this satisfied.** |
| 18 | The brief is a *brochure* breakdown, not a website spec. Its page order (Cover → About → Vision/Mission → Pillars → three case studies → Riviera Standard → Proof → Closing) has been mapped onto the existing six routes rather than reproduced page-for-page. | Confirm the mapping reads correctly to the client. |
