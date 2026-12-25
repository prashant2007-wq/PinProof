# PinProof — *Under the Brochure*

> **Know the neighbourhood before you buy the home: what is known, how sure we are, and what is still unknown.**

PinProof is an editorial, cartographic concept prototype built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**, and **Leaflet + OpenStreetMap**. While a family spending crores on a home can inspect walls, tiles, and fittings inside the flat, they rarely have verifiable, street-level evidence about what surrounds the building. PinProof peels back the sunny property brochure—layer by layer—to expose flooding, summer water tankers, power cuts, air quality, school walking routes, night lighting, and unapproved transit claims.

> **Prototype & Data Notice:** All neighbourhood report data on `/report` and `/compare` is fictional and visibly labelled **`Sample data`**. No user accounts, databases, or payment flows exist. The `/check` page queries live public APIs (OpenStreetMap Nominatim, Overpass API, and Open-Meteo) in real time without storing the user's location.

---

## Table of Contents

1. [The "Under the Brochure" Concept](#the-under-the-brochure-concept)
2. [System & Data Architecture](#system--data-architecture)
3. [Signature Graphics & Visual System](#signature-graphics--visual-system)
4. [Pages & Features](#pages--features)
5. [Design Tokens & Typography](#design-tokens--typography)
6. [Core Evidence Rules](#core-evidence-rules)
7. [Quality, Accessibility & Lighthouse](#quality-accessibility--lighthouse)
8. [Project Structure](#project-structure)
9. [Local Development](#local-development)

---

## The "Under the Brochure" Concept

A property brochure frames everything inside the compound gate: manicured lawns, clear skies, *"minutes from the metro"*, and *"reputed schools nearby"*. PinProof asks seven separate questions about the street outside—and refuses to collapse them into a single misleading score:

| # | Question | If you guess wrong | Evidence source | Known limit |
|---|---|---|---|---|
| **01** | Does the street flood? | Damaged vehicles, ground-floor waterlogging, blocked access | Satellite flood layers, resident reports | Can miss street-level waterlogging |
| **02** | Is there water in summer? | Recurring tanker bills, daily rationing | Resident ground-truth reports | Needs **3 independent reports** |
| **03** | How often does power fail? | Backup costs, disrupted work and study | Resident outage logs | Needs **3 independent reports** |
| **04** | How bad is the air? | Daily exposure you cannot renovate away | CPCB monitors / CAMS model | Nearest monitor may be far away |
| **05** | Which schools are within reach? | Long daily commutes for children | UDISE+ records, OpenStreetMap | Shows facilities, not true quality |
| **06** | Is it safe to walk at night? | Restricted daily life after dark | Crime data, news, resident logs | Public data is too coarse for a street |
| **07** | What will be built nearby? | A promised metro never comes, or a view disappears | RERA filings, master plans | **Announced is not approved** |

---

## System & Data Architecture

```mermaid
flowchart LR
  User["Homebuyer / Browser"] -->|"Search (Enter/Button), Map Click, Drag Pin, or Geolocation"| Map["Leaflet + OpenStreetMap (/check)"]
  Map -->|"Throttled <= 1 req/s"| Nominatim["OSM Nominatim Geocoder"]
  Map -->|"Radius: 500m / 1km / 2km"| Overpass["Overpass API (9 Categories)"]
  Map -->|"Pin + 8 Surrounding Points (~300m)"| Elev["Open-Meteo Elevation (Copernicus DEM)"]
  Map -->|"Past 12 Months Daily Precipitation"| Rain["Open-Meteo Historical Weather"]
  Map -->|"Current + 7-Day Hourly PM2.5 / PM10"| Air["Open-Meteo Air Quality (CAMS)"]

  Nominatim --> Cache["In-Memory Session Cache (No localStorage / DB)"]
  Overpass --> Cache
  Elev --> Cache
  Rain --> Cache
  Air --> Cache

  Cache --> UI["Honesty Cards + Source + Timestamp + Limitations"]
  UI --> Calc["Monthly & 5-Year Cost Calculator (INR)"]
  UI --> Compare["Up to 3 Locations Side-by-Side"]
  UI --> Print["Printable Site-Visit Checklist"]
```

---

## Signature Graphics & Visual System

All illustrations and data graphics are drawn directly in code (clean, scalable inline SVG—zero stock photos, zero third-party clipart):

1. **Architectural Isometric Neighbourhood (`src/components/graphics/IsometricScene.tsx`)**
   - Built on a `2:1` isometric grid (`640×460` viewBox) with three multi-storey towers (windows, balconies, rooftop water tanks), roads with lane markings, a roadside storm drain with cutaway culvert pipe, a school with courtyard and flagpole, neighbourhood shops, trees, cars, pedestrians, street lamps, soft directional shadows, and visible soil strata at the block edges.
2. **Hero Pointer Tilt & Monsoon Peek (`src/components/graphics/HeroNeighbourhood.tsx`)**
   - Subtle perspective tilt following the pointer (disabled automatically under `prefers-reduced-motion: reduce`), paired with an instant **Brochure / Monsoon Peek** toggle.
3. **8-Layer "Under the Brochure" Scroll Peel (`src/components/home/PeelScrollSection.tsx`)**
   - On desktop (`lg+`), a pinned right-hand isometric plate cross-fades smoothly as you scroll through narrative cards on the left; on phones and tablets, each layer's SVG stacks cleanly beneath its card with zero horizontal overflow:

```mermaid
flowchart LR
  L0["00 · Sunny Brochure"] --> L1["01 · Monsoon Flood"]
  L1 --> L2["02 · Tanker & Dashed Pipes"]
  L2 --> L3["03 · Outage Windows"]
  L3 --> L4["04 · Drifting Air Haze"]
  L4 --> L5["05 · School Walk Route"]
  L5 --> L6["06 · Night Street Lamps"]
  L6 --> L7["07 · Announced Metro (Not Approved)"]
```

4. **Evidence Thread & Confidence Meter (`src/components/report/InteractiveReportView.tsx`, `ConfidenceDots.tsx`)**
   - Expanding any question on `/report` draws an SVG connecting line from the rating to its sample sources, dates, distances, and known limits, alongside a 5-dot independent report confidence meter.
5. **Fictional Schematic Pin Map & Small Multiples (`FictionalPinMap.tsx`, `MiniTopicGraphic.tsx`)**
   - Interactive SVG map of *Sample Home A (Lakeside Block)*, *Sample Home B (Market Road)*, and *Sample Home C (New Sector)*, plus 7 topic-specific mini SVG sparklines/diagrams on `/compare`.

---

## Pages & Features

| Route | Purpose | Key Capabilities |
|---|---|---|
| **`/`** | Editorial Scroll Story | Hero with isometric tilt, Brochure vs. Reality contrast, 8-layer peel section, 7 questions table, *Our analysis* (with verified PropNewz & Realty Connect links), 8-step workflow, 4-rating sample preview, principles & untested `₹499` hypothesis. |
| **`/check`** | Live Location Checker | Leaflet + OSM map, Nominatim search (Enter/button only), click/drag pin, on-click geolocation, `500 m` / `1 km` / `2 km` radius circle, 9 category toggles, live Overpass counts & straight-line distances, 8-point terrain elevation check, 12-month rainfall + wettest day, modelled PM2.5/PM10, honest `Unknown` ground-truth cards, Monthly & 5-Year Cost Calculator, 3-location comparison, and printable checklist. |
| **`/report`** | Interactive Sample Report | Fictional Sample Homes A, B, and C; clickable pin map; 7 expandable rows with evidence threads and confidence dots; printable site-visit checklist built from non-`Good` items. |
| **`/compare`** | 3-Home Comparison | Side-by-side comparison grouped by each of the 7 questions with mini SVG graphics and no overall winner declared. |
| **`/method`** | Methodology & Limits | Rating definitions (`Good`, `Caution`, `Risk`, `Unknown`), the 3-report rule, planned public sources, and openly stated data blind spots. |
| **`/contribute`** | Demo Ground-Truth Form | Client-side validation and live `0 of 3 reports` threshold meter. Stores and transmits nothing; states so clearly. |
| **`/about`** | Context & Roadmap | Problem statement, 4-stage roadmap, and fair overview of others in this space (NoBroker Locality IQ, Housing.com, Square Yards Green Living Index, Housify, Propsoch, 1acre). |
| **`404`** | Custom Not-Found | Editorial off-the-map fallback with `Unknown` badge and direct links home. |

---

## Design Tokens & Typography

Defined in `src/app/globals.css`, `src/styles/textures.css`, and `src/lib/fonts.ts`:

- **Palette:**
  - Paper `#F4F0E6` · Elevated `#FAF7F0` · Recessed `#EBE5D6`
  - Ink `#14201B` · Muted Ink `#43524B`
  - Deep Green `#1F4D3A` (`Good`) · Amber `#D99A1E` (`Caution`) · Red `#B3382C` (`Risk`)
  - Signal Orange `#E8602C` · Water Blue `#2F6FB0`
  - Unknown Grey `#5E6662` with diagonal CSS hatching (`unknown-hatch`)
- **Typography:**
  - **Display Headlines:** `Fraunces` (fluid `clamp()` scale)
  - **Body Copy:** `Inter`
  - **Data, Coordinates & Sources:** `IBM Plex Mono`
- **Layout & Texture:** Strict `4 / 8 / 12`-column responsive editorial grid (`EditorialContainer` & `EditorialGrid`), subtle SVG paper grain, and topographic contour line backdrops.

---

## Core Evidence Rules

1. **No overall score:** Seven separate questions stay seven separate ratings.
2. **Honest Unknowns:** Water and power stay **`Unknown`** whenever fewer than 3 independent resident reports exist.
3. **Never colour alone:** Every `RatingBadge` pairs colour with a distinct SVG icon and text label (`GOOD`, `CAUTION`, `RISK`, `UNKNOWN`).
4. **Source provenance & limits:** Every live result on `/check` displays its source, fetch timestamp, and explicit limitation (e.g., *map data may be incomplete*, *air quality is modelled*, *elevation is only a coarse terrain hint*, *nearness to water is not a flood prediction*).
5. **Privacy:** Resident forms never ask for or store names, phone numbers, or flat numbers; `/check` never persists user coordinates.

---

## Quality, Accessibility & Lighthouse

Measured on production build (`npm run build && npm run start`) for `http://localhost:3000`:

| Category | Score |
|---|---|
| **Performance** | **91** |
| **Accessibility** | **96** |
| **Best Practices** | **100** |
| **SEO** | **100** |

- **Accessibility:** Semantic landmarks, skip-to-content link, `:focus-visible` high-contrast rings (`3px solid #E8602C`), WCAG AA contrast pairs, `aria-pressed` / `aria-expanded` / `aria-current="page"` hooks, and complete `prefers-reduced-motion` support.
- **Print Support:** `@media print` hides header/footer navigation so site-visit checklists on `/report` and `/check` print cleanly.

---

## Project Structure

```text
PinProof/
├── AGENTS.md
├── eslint.config.mjs
├── next.config.ts
├── package.json
├── tsconfig.json
├── README.md
└── src/
    ├── app/
    │   ├── about/page.tsx                  # Problem, 4-stage roadmap, landscape
    │   ├── check/page.tsx                  # Live OpenStreetMap + Open-Meteo checker
    │   ├── compare/page.tsx                # 3-home side-by-side comparison
    │   ├── contribute/page.tsx             # Demo-only resident report form
    │   ├── method/page.tsx                 # Rating rules, 3-report threshold, limits
    │   ├── report/page.tsx                 # Interactive sample report
    │   ├── favicon.ico
    │   ├── globals.css                     # Tokens, focus rings, print & reduced-motion
    │   ├── layout.tsx                      # RootLayout, fonts, skip link, header/footer
    │   ├── not-found.tsx                   # Custom 404 page
    │   ├── opengraph-image.tsx             # Dynamic social share card
    │   ├── page.tsx                        # Home scroll story
    │   ├── robots.ts                       # Robots policy
    │   └── sitemap.ts                      # Sitemap routes
    ├── components/
    │   ├── check/
    │   │   ├── CheckLocationView.tsx       # Search, live API cards, unknowns, compare, checklist
    │   │   ├── CostCalculator.tsx          # Monthly & 5-year cost calculator (empty start)
    │   │   └── LeafletPinMap.tsx           # Leaflet + OSM map, draggable pin, radius, layers
    │   ├── compare/
    │   │   └── MiniTopicGraphic.tsx        # Small-multiple SVG graphics per topic
    │   ├── contribute/
    │   │   └── ContributeForm.tsx          # Client-side demo form + 0-of-3 meter
    │   ├── graphics/
    │   │   ├── HeroNeighbourhood.tsx       # Pointer tilt wrapper + Brochure/Monsoon toggle
    │   │   └── IsometricScene.tsx          # Architectural 8-layer isometric SVG block
    │   ├── home/
    │   │   ├── BrochureVsReality.tsx       # Brochure claims vs. 7 questions contrast
    │   │   ├── HeroSection.tsx             # Hero headline, CTAs, and graphic slot
    │   │   ├── HowItWorksSection.tsx       # 8-step process
    │   │   ├── PeelScrollSection.tsx       # Pinned desktop peel + mobile stacked scenes
    │   │   ├── PrinciplesCtaSection.tsx    # Principles & ₹499 untested model
    │   │   ├── SamplePreviewSection.tsx    # 4-rating preview cards
    │   │   ├── SevenQuestionsSection.tsx   # Full 7-question table (risk/evidence/limit)
    │   │   └── WhyItPersistsSection.tsx    # "Our analysis" + verified external examples
    │   ├── report/
    │   │   ├── ConfidenceDots.tsx          # 5-dot independent report confidence meter
    │   │   ├── FictionalPinMap.tsx         # Drawn schematic pin map for Sample Homes A, B, C
    │   │   └── InteractiveReportView.tsx   # Expandable rows, evidence thread, print checklist
    │   ├── EditorialGrid.tsx               # 4 / 8 / 12 column layout primitives
    │   ├── PageShell.tsx                   # Shared route shell helper
    │   ├── RatingBadge.tsx                 # Icon + text + hatched Unknown badge
    │   ├── SampleDataBanner.tsx            # Persistent prototype & sample data notice
    │   ├── SiteFooter.tsx                  # Footer with prototype scope & principles
    │   └── SiteHeader.tsx                  # Sticky header & accessible mobile menu
    ├── data/
    │   ├── homeContent.ts                  # Home copy & verified external example links
    │   ├── peelLayers.ts                   # 8-layer peel definitions
    │   └── sampleHomes.ts                  # Fictional Sample Homes A, B, C
    ├── lib/
    │   ├── checkServices.ts                # Nominatim, Overpass, Open-Meteo clients + cache
    │   ├── fonts.ts                        # Fraunces, Inter, IBM Plex Mono loaders
    │   └── navigation.ts                   # Primary navigation items
    ├── styles/
    │   └── textures.css                    # Paper grain, contour lines, unknown hatch
    └── types/
        ├── check.ts                        # Live checker types
        └── pinproof.ts                     # Report & rating types
```

---

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Lint, build, and run production server
npm run lint
npm run build
npm run start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.
