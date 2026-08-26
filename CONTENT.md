# Riviera Marine — Page Content & Structure Context

> This file consolidates all page-level content, copy, and structural decisions for the Riviera Marine Solutions website redesign.
> Sources, in order of authority:
> 1. **`ref/Riviera Marine Solutions Strategy 2026.pdf`** — the client's rebrand brief (Aug 2026). Where it speaks, it wins.
> 2. The current live site (https://www.riviera-marine.com/) — still the source for everything the brief doesn't cover.
> 3. The Safe Glo site (https://safeglolight.com/, captured via Playwright 2026-07-23) and the reference screenshot `image.png` (the "Client Feedback" section).
>
> Purpose: single reference for implementation. Copy is captured **verbatim** from its source; nothing here is invented. Content the brief asked for but did not supply is tracked in **`NOTES-CONTENT-GAPS.md`**.
>
> Shared strings (the About block, Vision/Mission, the 3Rs, both office addresses, the CTA body) live in code at **`src/content/site.ts`** — edit there, not in the page files.

---

## Strategy 2026 — what the brief replaced (Aug 2026)

The sections further down this file are the **live-site archive**. They are still accurate as a record of riviera-marine.com, but the following blocks now supersede them on the site.

### About Us (Home + `/about`) — brief p2

> **Built on experience. Driven by what's next.**
>
> Riviera Marine Solutions is built on decades of hands-on experience across the global energy sector, with deep roots in Oil & Gas and a growing presence in renewable energy.
>
> We combine deep industry knowledge, trusted global relationships and fast, decisive execution. Our strength isn't a catalogue — it's understanding the challenge, moving quickly, and finding the right way forward.
>
> Through Solve, Grow and Improve, we help clients and partners overcome complex requirements, create commercial opportunities, and introduce technologies that improve safety, efficiency and performance.
>
> **Independent in thinking. Fast in execution. Built to last.**

Replaces the live site's "Headquartered in Singapore…" three-paragraph block on both pages. The closing line is also the footer's brand description.

### Vision & Mission (`/about`, navy band) — brief p3. Net-new.

- **Our Vision** — "To set a new standard for partnership in the global energy industry — trusted for our speed, recognised for our thinking, and valued for how far we go to get it right."
- **Our Mission** — "We mobilise expertise, relationships and technology with speed and precision — solving complex challenges, unlocking opportunities and driving continuous improvement."

### The three pillars (Home + `/our-services`) — brief p4

Each pillar gets a tagline, body paragraphs and a closing line. On `/our-services` the brief's copy leads and the live-site service copy follows beneath it as operational detail.

| Pillar | Service | Tagline | Closer |
|---|---|---|---|
| **SOLVE.** | Strategic Procurement Recovery | "Complex challenge. Precise answer." | "Not limited by a catalogue. Focused on the outcome." |
| **GROW.** | Global Market Access | "Connections with purpose. Opportunities with value." | "We don't just make connections. We create commercial momentum." |
| **IMPROVE.** | Sustainable Asset Management Programs | "Advanced technology. Real-world impact." | "Technology with purpose. Built to perform." |

### "In Action" case stories (`/our-services`, navy bands) — brief pp5–7. Net-new.

- **SOLVE** — *"When timing was critical, Riviera found a way."* TotalEnergies recommendation → Skyborn Renewables' Yulin project. Metrics: 10 custom-manufactured slings · 20M – 28M EWL range · 1,400–4,200T MBL range · year-end production. Closer: *"The right capability. Mobilised when it mattered"*. Also added to `/case-studies` as a 4th map pin.
- **GROW** — *"From market presence to market preference."* GN Rope Fittings. Metrics: 10+ countries activated · 200+ procurement, engineering & methods meetings · 270% growth in LinkedIn followers. Closer: *"More than representation. Building preference, presence and commercial momentum."*
- **IMPROVE** — *"When better technology changes the environment."* SafeGlo™. Metrics: IECEx · ATEX · ETL global certification · Zone 1/2 · 21/22 hazardous areas · 50,000+ hrs rated life · EPD environmental declaration · IP66 / IP67 certified · IK10 impact resistance. Closer: *"Technology with purpose. Improvement you can see."* This block also appears on `/safe-glo` as Riviera's own framing of the product line.

### The Riviera 3Rs (Home navy band + `/about`) — brief p8

> **RESOURCEFUL, RESPONSIVE, RELIABLE**
>
> Resourceful in how we approach a challenge.
> Responsive in how we move.
> Reliable in how we deliver.
>
> **Give Riviera the problem. We will find a way.**

Replaces the live site's "Reliability, Reactivity, and Responsiveness." brand-promise band on both pages.

### Offices — brief p10

- **Singapore (HQ)** — The Gateway East, 152 Beach Road, #10-07, Singapore **189720**, +65 8830 2558
  ⚠ The brief says `189721`; the live site says `189720`. We kept `189720` — see `NOTES-CONTENT-GAPS.md` #6.
- **Paris (European office)** — 10 Rue de la Grande Truanderie, 75001 Paris, France, +33 6 28 43 56 05
  Net-new: the Paris card was a "Paris, France" placeholder before this.

### Removed

The stat **">150 containers lashed and loaded"** (rendered `140+ containers`) is gone from the homepage stat band, on the brief's explicit instruction (p9). The band is now four cells.

---

## Global Elements

### Navigation
```
Logo (left)
Links: Home | About Us | Our Services | Case Studies | Safe Glo | Contact
CTA Button (right): "Contact Us"
```

### Footer
```
Col 1: Logo + tagline "Mobilising Success, Together." + "Independent in thinking. Fast in execution. Built to last."
Col 2: Quick Links — Home, About Us, Our Services, Case Studies, Safe Glo, Contact
Col 3: Contact — BOTH offices (Singapore HQ + Paris) with phone numbers, then sales@riviera-marine.com
Bottom bar: © 2025 Riviera Marine Solutions. All rights reserved.
Registration: Registration No. 201928134Z
```

### Key Stats (Home stat strip — reusable)
> **Confirmed** from the client's screenshot of the live site (`stats.png`). Live layout is a **3×2 grid**: 5 stat cards (label top-left, large number bottom-right, hairline, unit bottom-right) + 1 photo tile captioned *"Mobilisation Project OWF Yulin, Taiwan, 2024"*.

| Stat label | Value | Unit |
|---|---|---|
| Combined experience of | 50+ | years |
| ~~Loaded, lashed & delivered~~ | ~~140+~~ | ~~containers~~ — **REMOVED** on the client's instruction (Strategy 2026, p9) |
| Satisfied | 100+ | clients |
| Mobilised successfully | 25+ | ECPI projects — **kept verbatim** per user decision (live spelling; not corrected to "EPCI") |
| Response time of | < 12 | hours |

---

## Page: Home (/)

### Section 1: Hero (full-bleed photo + interactive water ripple)
- **Layout**: White / light hero with a marine-energy image (offshore platform, port, or hydrogen/energy facility) and a subtle blue accent — NOT a full-bleed indigo field (this is the key departure from Energy).
- **Headline**: "Your Gateway to the Energy Industry"
- **CTAs**: "Contact Us" (primary) | "Our Services" (secondary)
- **Source**: riviera-marine.com — Home hero

### Section 2: Impact / Stats strip
- **Headline**: "Transforming Energy: Our Impact Through Innovative Solutions and Proven Results"
- **Layout**: 3×2 grid — 5 animated `StatCard` counters + 1 photo tile ("Mobilisation Project OWF Yulin, Taiwan, 2024", real photo at `public/images/stats-mobilisation.jpg`). Values confirmed — see Key Stats table above.
- **Source**: riviera-marine.com — Home + client screenshot `stats.png`

### Section 3: About Us intro (light bg)
- **Headline**: "About Us"
- **Body**: "Headquartered in Singapore, Riviera Marine Solutions is a niche advisory and sourcing house specialised in the Energy sector. With a strong presence across Asia and Europe—most notably in Singapore and Paris, France - we strive to add tangible value to your business, streamline project mobilisations, and foster meaningful industry connections. Backed by decades of expertise in the Oil & Gas industry, our dynamic and forward-thinking team brings deep industry knowledge and a vast global network. We work closely with Operators, EPCI Contractors, Vessel & Tug Owners, and a diverse range of Installation Aids & Marine Support Partners. This extensive reach enables us to deliver tailored solutions that are both strategically informed and grounded in real-world industry connections."
- **CTA**: "About Us" → /about
- **Source**: riviera-marine.com — Home / About section

### Section 4: Services preview (light bg, 3 cards)
- **Headline**: "Our Services"
- **Layout**: Three cards — title + one-line description + "Learn More" → /our-services. Full copy lives on the Our Services page.

1. **Global Market Access** — "Expanding your brand's reach and recognition in existing and new markets through our extensive global network."
2. **Strategic Procurement Recovery** — "Helping distressed projects regain control of procurement and restore momentum with tailored asset access."
3. **Sustainable Asset Management Programs** — "Optimising asset value across the full lifecycle with responsible buyback and refurbishment."

- **Source**: riviera-marine.com — Our Services (summarised)

### Section 5: Why Riviera Marine (accent bg)
- **Headline**: "Why Riviera Marine"
- **Brand promise** (styled prominently): "Reliability, Reactivity, and Responsiveness."
- **Body**: "Partnering with Riviera Marine Solution means more than engaging a niche advisory—it means entrusting a team that is fully invested in your success, delivering solutions that drive excellence and operational efficiency."
- **Source**: riviera-marine.com — Home

### Section 6: Case Studies preview (light bg)
- **Headline**: "Case Studies"
- **Body**: Short intro + preview of the 3 studies (or the interactive map), linking to /case-studies.
- **CTA**: "View Case Studies" → /case-studies
- **Source**: riviera-marine.com — Case Studies

### Section 7: Client Feedback (carousel — auto-roll, BRASS stars)
- **Headline**: "Client Feedback"
- **Subtitle**: "Their expertise transformed our operations significantly."
- **Layout**: Auto-rolling carousel of testimonial cards (reuse the `.animate-scroll-x` marquee technique from Energy; pause-on-hover). Each card: a row of **5 brass stars** (`--color-star` = `#B8945A`), the quote, then name / role / optional company logo. (Reference `image.png` — the live site uses BLACK stars; the earlier yellow `#FACC15` spec is retired.)
- **Testimonials** (verbatim):

1. **Rating**: ★★★★★ (brass)
   - **Quote**: "With Riviera Marine's expansive & global network, it helped us build our Brand Awareness throughout the Oil & Gas Market, increasing our exposure to potential sales opportunities. Their Business Development and (Re)Branding & Marketing strategies have resulted in a more than 50% increased in social media followings in less than 8 months."
   - **Name**: B. Vossenberg JR — **Role**: Executive Director

2. **Rating**: ★★★★★ (brass)
   - **Quote**: "Riviera Marine Team brought value-added technical & commercial expertise to our projects, ensuring cost optimization and prompt troubleshooting. New Tech Solutions were also developed upon our request to streamline administrative process."
   - **Name**: Jean-Christophe F — **Role**: Supply Chain Lead

3. **Rating**: ★★★★★ (brass)
   - **Quote**: "The Riviera Marine Team's passion and dedication goes above and beyond a traditional consultancy model. Our requirements were always dealt with prompt reactivity & support"
   - **Name**: J. Teo-Anderson — **Role**: CEO — **Company logo**: JT OFFSHORE

4. **Rating**: ★★★★★ (brass)
   - **Quote**: "One of the most accountable rigging supplier I ever met. The Riviera Team is highly dedicated and will definitely ensure that required equipment are delivered in good order and on time."
   - **Name**: A. Fernandez — **Role**: Client Representative, Qatar

- **Source**: riviera-marine.com — Client Feedback + `image.png`

### Section 8: CTA Band
- **Headline**: "Connect with Industry Experts"
- **Body**: "Whether you need global market access, procurement recovery, or sustainable asset management — our team is ready."
- **CTA**: "Contact Us" (primary) → /contact
- **Source**: riviera-marine.com — Our Services CTA

---

## Page: About Us (/about)

> **Net-new page.** On the current site "About us" is only a homepage section. This dedicated page reuses the homepage About copy and the brand promise; **team / values content is TBC — client to provide** (build lean first).

### Section 1: Hero / Intro
- **Headline**: "About Riviera Marine Solutions"
- **Body**: (verbatim homepage About paragraph — see Home Section 3)
- **Badge / supporting**: HQ Singapore · presence in Singapore & Paris, France
- **Source**: riviera-marine.com — Home / About

### Section 2: Brand Promise / What We Stand For
- **Headline**: "Reliability, Reactivity, and Responsiveness."
- **Body**: "Partnering with Riviera Marine Solution means more than engaging a niche advisory—it means entrusting a team that is fully invested in your success, delivering solutions that drive excellence and operational efficiency."
- **Source**: riviera-marine.com — Home

### Section 3: Who We Work With
- **Body**: "We work closely with Operators, EPCI Contractors, Vessel & Tug Owners, and a diverse range of Installation Aids & Marine Support Partners."
- **Layout**: Optional partner-type chips / logo strip.
- **Source**: riviera-marine.com — Home / About

### Section 4: Global Reach (map — light bg)
- **Headline**: "Global Reach"
- **Layout**: Map highlighting **Singapore (HQ)** and **Paris, France**, plus the broader Asia/Europe presence. Reuse Energy's Global Reach Leaflet map pattern.
- **Source**: riviera-marine.com — "strong presence across Asia and Europe—most notably in Singapore and Paris, France"

### Section 5: CTA
- **Headline**: "Connect with Industry Experts"
- **CTA**: "Contact Us" → /contact

**TBC (client to provide):** leadership team, company values, founding year, milestones.

---

## Page: Our Services (/our-services)

> **Single page** — the 3 services as sections (confirmed decision). Full copy is verbatim from the live Our Services page.

### Section 1: Hero
- **Headline**: "Our Services"
- **Subheadline**: "Our Expertise in Oil and Gas Solutions"
- **Source**: riviera-marine.com — Our Services

### Section 2: Global Market Access
- **Body**: "Riviera Marine Solutions' Global Market Access Consulting Services offer a comprehensive approach to expanding your brand's reach and recognition in existing & new markets. Leveraging our extensive global networks, we create tailored strategies that ensure your brand stands out in competitive, high-growth sectors. Through a comprehensive analysis of marketing and sales strategies, we identify key areas for optimization and growth. By uncovering new and untapped markets, we guide you in strategically navigating and penetrating these regions with a well-crafted, sustainable plan. Additionally, Riviera provide on-the-ground representation for your brand at key industry conferences, creating valuable conversations with potential partners and clients. Our global presence ensures that your brand stays at the forefront of industry discussions, further solidifying its reputation and expanding its reach. At Riviera Marine Solutions, we understand the intricacies of global market dynamics and are dedicated to helping you navigate them successfully, ensuring your brand thrives in an interconnected world."
- **Source**: riviera-marine.com — Our Services

### Section 3: Strategic Procurement Recovery
- **Body**: "Riviera Marine Solutions offers expert Strategic Procurement Recovery services designed to assist clients in distressed projects, enabling them to regain control over procurement processes and restore project momentum. Our approach is centred around optimizing procurement strategies to minimize costs, improve supply chain resilience, and recover valuable time lost due to project delays. Leveraging our extensive global network, we provide unparalleled access to a wide range of assets and service support, fully tailored to the unique requirements of your project. Whether you need heavy lifting and offshore subsea installation aids, mooring solutions (both permanent and temporary), Yokohama fenders of all sizes, marine pumps and spare parts, or quayside berthing solutions, etc… we deliver high-quality, reliable resources that keep your project on track. By partnering with Riviera Marine Solutions, you gain a trusted advisor who understands the intricacies of procurement recovery. We help you navigate these complexities efficiently, reducing the risk of further setbacks and setting your project on a path to successful completion."
- **Source**: riviera-marine.com — Our Services

### Section 4: Sustainable Asset Management Programs
- **Body**: "Are you looking for a way to maximize the value of your assets while minimizing environmental impact? Riviera Marine Solutions offers Sustainable Asset Management & Buy Back Programs designed to help clients optimize asset value and ensure responsible, long-term sustainability. Our approach covers the full lifecycle of assets—from procurement through to disposal or repurposing. We assess the remaining value of your assets and identify opportunities for optimization, ensuring that equipment and materials continue to perform efficiently throughout their life. When it's time to transition assets, we provide seamless buyback solutions, offering fair valuations and a hassle-free process to minimize disruptions to your operations. Aligned with our commitment to sustainability, we focus on reducing the environmental impact of asset disposal. Our buyback programs promote the reuse or refurbishment of equipment, keeping valuable materials in circulation and avoiding unnecessary waste, all while supporting your corporate social responsibility objectives."
- **Source**: riviera-marine.com — Our Services

### Section 5: Client Feedback (carousel)
- Reuse the Home feedback carousel (same 4 testimonials, brass stars).

### Section 6: CTA
- **Headline**: "Connect with Industry Experts"
- **CTA**: "Contact Us" → /contact

---

## Page: Case Studies (/case-studies)

> **Interactive Leaflet map** of the studies (reuse Energy's `ProjectExplorer` pattern): pins at each location; click a pin/legend item to show that study's detail (Problem / Solution / Value-Add). Mobile = stacked cards.

### Section 1: Hero
- **Headline**: "Case Studies"
- **Subheadline**: "Selected Project Experience"
- **Source**: riviera-marine.com — Case Studies

### Section 2: Interactive Map + Study Detail
- **Layout**: Map (desktop) / cards (mobile). Data per study below → feeds the `caseStudy` shape (title, location, coordinates, sector, client, equipment, problem, solution, valueAdd).

**Case Study 1 — Offshore Container – Hazardous Zone**
- **Location**: Offshore, Thailand — **Coordinates** (indicative, refined 2026-07-23): `[11.2, 101.2]` — mid-Gulf of Thailand, clearly open water
- **Client**: UK Subsea Equipment Manufacturer
- **Equipment**: Certified Electrical 10FT Offshore DNV Workshop Container
- **Problem**: "The client was unable to source for a fully certified Electrical DNV 10FT Workshop Container available in Thailand or APAC region."
- **Solution**: "Riviera converted an existing 10FT DNV Container unit from our partner's existing fleet to a fully certified electrical workshop container. The unit was modified to be used in Hazardous area offshore"
- **Value-Add**: "By tapping into Riviera's strong international network, BallTec was able to find a solution promptly and suitable for their needs"

**Case Study 2 — Mooring Buoys – Testing Application**
- **Location**: Offshore, Singapore — **Coordinates** (indicative, refined 2026-07-23): `[1.18, 103.87]` — Singapore Strait anchorage
- **Client**: Dutch EPCI Contractor
- **Equipment**: 60 Pieces of Mooring Buoy
- **Problem**: "The Client's Vessel was due to sail in 3 days & needed to execute Hydroacoustic Release tests offshore...The client's procurement was unable to source for the technically apt solution nor in the quantities needed in the region."
- **Solution**: "Within 1 working day, Riviera managed to pull together all 60 pieces, technically sound, fully certified mooring buoys"
- **Value-Add**: "Riviera Team's displayed acute Technical Expertise on this urgent mobilisation...the solution was promptly delivered in time to the vessel."

**Case Study 3 — Vessel Support**
- **Location**: Shipyard, Singapore — **Coordinates** (indicative, refined 2026-07-23): `[1.30, 103.68]` — Jurong shipyard area
- **Client**: Vessel Owner, Netherlands
- **Equipment**: Yokohama Fenders, 3.3m x 6.5mtr
- **Problem**: "Due to the arrival schedule of the vessel, there was limited shipyard space available for berthing. The shipyard's quayside fenders were also not sufficient to prevent any damage of the vessel while berthing"
- **Solution**: "With Riviera's strong connections with the local shipyards, a berthing space was made available within 72 hours. In addition, a rental package of 4 Units of 3.3m x 6.5mtr Yokohama Fenders for the duration of the berth was provided"
- **Value-Add**: "Riviera Marine has a sizeable inventory of Fenders (2.5, 3.3 & 4.5m) available for rental &/or purchase...Riviera provided cost-efficient options – rental as part of the berthing package"

### Section 3: CTA
- **CTA**: "Contact Us" → /contact

---

## Page: Safe Glo (/safe-glo)

> **Net-new product page** for the SafeGlo™ line that Riviera Marine represents: explosion-proof LED flexible strip lighting for hazardous areas (EPD-certified; EcoGuard line). Uses Safe Glo's **own black / metallic-gold / white palette** (scoped to this page — see `DESIGN_GUIDELINE.md`), but the overall project layout/components. Copy captured **verbatim from https://safeglolight.com/ itself** (Playwright + real Chrome, 2026-07-23 — the site blocks plain fetch with 403). This supersedes the earlier client-screenshot capture: the live site is white-dominant with black hero/bands (not black-dominant), gold is `#DAB866`, and the type is Barlow Condensed.

### Section 1: Hero
- **Layout**: Full-bleed dark hero — on the original a background video of night-lit industrial scenes (LED-ringed storage tanks, a "Petroleum Vessel Tanker" with burned-in caption). Our build uses a still frame of the video (`public/images/safe-glo/hero-industrial.jpg`) + SafeGlo logo + the Riviera eyebrow "Represented by Riviera Marine Solutions".
- **Source**: safeglolight.com (hero video `final-video-home-page-with-ADNOC.mp4`; direct download 403-blocked, frame captured via headless Chrome)

### Section 2: SafeGlo™ Series + Solving the Cause
- **Headline**: "SafeGlo™ Series"
- **Tagline (rotating, 3 lines)**: "Light Up." / "Lock Down." / "Take Control."
- **Right column headline**: "Solving the Cause, Not the Problem" (line-break after the comma)
- **Subheadline**: "Counteracting Explosive Hazards at Their Source"
- **Body**: "Engineered to tackle the real root of hazardous incidents; improper and inadequate lighting." *(semicolon sic)* / "SafeGlo™ delivers precise, elongated illumination where it matters most." / "Because when visibility fails in volatile environments, everything else is at risk."
- **Source**: safeglolight.com

### Section 3: Industries served
- **Layout**: Icon strip (gold icon cards): **Oil & Gas · Energy · Industrial · Mining · Food · Farming** (display order; icons downloaded from the site → `public/images/safe-glo/icon-*.png`)
- **Source**: safeglolight.com

### Section 4: Why SafeGlo?
- **Headline**: "WHY SAFEGLO™?" (uppercase on site)
- **Subheadline**: "Because One Key Changes Everything."
- **Body**: "Reimagine what's possible with streamlined safety without compromise, where one key eliminates multiple failure points. In high-risk environments, every extra step, every added complication, is an opportunity for failure. You need a system that works for you, not against you." / "SafeGlo™ isn't just about keeping the lights on. It's about keeping you in control."
- **Benefit points**: "One Key. Total Control." *(periods sic)* · "No More Budget Burn" · "Rock-Solid Durability" — links on the original (targets are sub-pages out of our scope); rendered as a plain list
- **CTA**: "The SafeGlo™ Advantage Explained →" — original links to a sub-page we don't build; ours points to /contact
- **Imagery**: tunnel + strip close-up (`tunnel.jpg`, `strip-closeup.jpg`)
- **Source**: safeglolight.com

### Section 5: Environmental Accountability
- **Headline**: "Where Safety Meets Environmental Accountability"
- **Subheadline**: "Safety That Respects Your Bottom Line & the Planet"
- **Layout**: Dark photo band — glowing-roots seedling image (`env-seedling.jpg`, the site's `hhjdsj.png`)
- **Source**: safeglolight.com

### Section 6: Pioneer responsible industrial practices
- **Headline**: "Pioneer responsible industrial practices"
- **Supporting**: "without compromising performance or protection."
- **Body**: "SafeGlo™ revolutionizes industrial and hazardous lighting security, offering a single-key solution for multiple secure systems." / "This innovative design prioritizes both safety and affordability, challenging the misconception that robust security solutions must be expensive and energy-intensive." / "We're proud to announce that SafeGlo™ has achieved EPD certification, demonstrating our commitment to environmental responsibility and transparency."
- **Sustainability list**: Reduced Material Use · Energy Efficiency in Manufacturing · Sustainable Packaging · Extended Product Lifespan · Recyclable Components
- **Source**: safeglolight.com

### Section 7: One Key. Zero Hassle. Total Control. (closing CTA)
- **Headline**: "One Key. Zero Hassle. Total Control."
- **Body**: "If you're tired of patchwork solutions, endless expenses, and unnecessary risk this is your moment." *(missing comma sic)* / "Light up your operations. Lock in safety. Take control."
- **Bullets**: "Get a solution tailored to YOUR industry." · "Eliminate risk. Cut costs. Work smarter." · "Discover how one key changes everything."
- **Closing**: "Because real leaders don't wait for change. They make it happen. Now, let's light the way forward."
- **CTA**: "Get Your Personalized SafeGlo™ Solution" → /contact
- **Imagery**: glowing LED strip on black (`product-strip.jpg`)
- **Source**: safeglolight.com

**TBC:** EcoGuard sub-page (original site has one; out of scope for now). Image rights: assets are SafeGlo's own marketing media pulled from safeglolight.com — confirm with client.

---

## Page: Contact (/contact)

### Section 1: Hero / Intro
- **Headline**: "Get in Touch"
- **Subheadline**: "We are here to assist you with any inquiries."
- **Source**: riviera-marine.com — Contact

### Section 2: Contact Form
- **Fields**: Name · Email · Message
- **Submit button**: "Send"
- **Heading**: "Connect with us" — "We're here to assist you with your inquiries."
- **Source**: riviera-marine.com — Contact

### Section 3: Office Information
- **Address**: The Gateway East, 152 Beach Road, #10-07, Singapore 189720
- **Phone**: +65 8830 2558
- **Email**: sales@riviera-marine.com
- **Registration**: 201928134Z
- **Note**: Single Singapore office on the live site (copy also mentions a Paris, France presence — no separate address given).
- **Source**: riviera-marine.com — Contact / Footer

---

## Content Mapping: Source → Riviera Marine

| Riviera Marine Section | Primary Source |
|---|---|
| Home hero, stats, About intro, brand promise | riviera-marine.com — Home |
| Our Services (3 services) | riviera-marine.com — /our-services |
| Case Studies (3 studies) | riviera-marine.com — /case-studies |
| Client Feedback (4 testimonials) | riviera-marine.com + `image.png` |
| Contact | riviera-marine.com — /contact |
| About Us page | riviera-marine.com Home / About section (expanded; team & values TBC) |
| Safe Glo page | safeglolight.com (client screenshot) |

---

## Copy Tone Guidelines

- **Voice**: Professional, industry-expert, reliable. Speaks to Oil & Gas / Energy operators and contractors.
- **Sentence length**: Keep the client's phrasing, but favour concise, scannable sections in the redesign.
- **Claims**: Backed by specifics (e.g. "more than 50% increase in social media followings in less than 8 months", "within 1 working day", "72 hours").
- **Brand promise**: "Reliability, Reactivity, and Responsiveness." — use as a recurring anchor.
- **Avoid**: inventing copy, and letting brass grow past its 3–5% accent budget. Navy is the dominant surface; see `DESIGN_GUIDELINE.md`.
- **Formatting**: Verbatim copy is preserved from the live site; British/US spelling inconsistencies in the source (e.g. "optimize" vs "mobilisation") are kept as-is unless the client asks to normalise.
