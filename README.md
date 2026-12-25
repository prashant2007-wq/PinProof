# PinProof (Working Name)

**Know the neighbourhood before you buy the home: what is known, how sure we are, and what is still unknown.**

PinProof is a concept prototype built with Next.js (App Router), TypeScript, and Tailwind CSS. All neighbourhood report data in this prototype is fictional and visibly labelled **Sample data**. No live reports, accounts, databases, or payments exist.

## Pages

- `/` — Scroll-story introduction ("Under the Brochure"), isometric neighbourhood illustration with pointer tilt, 7-layer peel sequence, seven questions, analysis, verified real-world examples, 8-step process, sample preview, and principles.
- `/check` — Live location checker using Leaflet + OpenStreetMap tiles, Nominatim search, Overpass API counts and straight-line distances, Open-Meteo 8-point terrain elevation, 12-month rainfall, and modelled air quality, plus a monthly and 5-year cost calculator, 3-location comparison, and printable checklist.
- `/report` — Interactive sample report for fictional **Sample Home A (Lakeside Block)**, **Sample Home B (Market Road)**, and **Sample Home C (New Sector)** with a clickable fictional pin map, seven expandable rows, evidence trails, confidence dots, and a printable site-visit checklist.
- `/compare` — Side-by-side comparison of Sample Homes A, B, and C across all seven questions with small-multiple graphics and no overall winner.
- `/method` — Rating definitions (`Good`, `Caution`, `Risk`, `Unknown`), the 3-independent-report threshold rule, planned public sources, and openly stated limits.
- `/contribute` — Demo-only resident ground-truth form with a live `0 of 3 reports` threshold meter. Submits and stores nothing on a server.
- `/about` — Problem statement, four-stage roadmap, and fair overview of others in this space.

## Core Rules

1. **No overall score:** Each of the seven neighbourhood questions is rated separately.
2. **Honest Unknowns:** Water and power stay `Unknown` (hatched grey) with fewer than 3 independent resident reports.
3. **Never colour alone:** Every rating pairs colour with an icon and word.
4. **Reduced motion & mobile:** `prefers-reduced-motion` disables scroll/tilt animations; phones stack each peel layer graphic cleanly below its text.

## Local Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

To verify lint and production build:

```bash
npm run lint
npm run build
npm run start
```
