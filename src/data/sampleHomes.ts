import type { SampleHome, TopicKey } from "@/types/pinproof";

export const TOPIC_LABELS: Record<
  TopicKey,
  { question: string; shortLabel: string; limit: string }
> = {
  flood: {
    question: "Does the street flood?",
    shortLabel: "Flood",
    limit: "Satellite layers can miss street-level waterlogging.",
  },
  water: {
    question: "Is there water in summer?",
    shortLabel: "Water",
    limit: "Needs 3 independent resident reports before rating.",
  },
  power: {
    question: "How often does power fail?",
    shortLabel: "Power",
    limit: "Needs 3 independent resident outage logs before rating.",
  },
  air: {
    question: "How bad is the air?",
    shortLabel: "Air",
    limit: "Nearest CPCB monitor may sit several kilometres away.",
  },
  schools: {
    question: "Which schools are within reach?",
    shortLabel: "Schools",
    limit: "UDISE+ shows facilities and staffing, not teaching quality.",
  },
  safety: {
    question: "Is it safe to walk at night?",
    shortLabel: "Safety",
    limit: "Public crime data is often too coarse for a single street.",
  },
  future: {
    question: "What will be built nearby?",
    shortLabel: "Future",
    limit: "Announced corridors are not approved or funded.",
  },
};

export const SAMPLE_HOMES: SampleHome[] = [
  {
    id: "home-a",
    name: "Sample Home A",
    areaLabel: "Lakeside Block",
    coordinates: "12.914° N, 77.648° E (Fictional)",
    isSampleData: true,
    claims: [
      {
        topic: "flood",
        rating: "risk",
        summary:
          "Low-lying approach road sits 40 m from a stormwater drain; 4 residents logged ankle-to-knee waterlogging during heavy rain.",
        reports: 4,
        confidence: "high",
        sources: [
          { name: "Example source: Satellite flood layer", date: "Sample · May 2026", distanceKm: 0.1 },
          { name: "Example source: 4 independent resident logs", date: "Sample · Jun 2026" },
        ],
        visitCheck:
          "Inspect basement ramp gradient, storm drain grating outside the main gate, and high-water marks on boundary walls.",
      },
      {
        topic: "water",
        rating: "caution",
        summary:
          "Municipal supply runs alternate mornings; 5 residents report private tankers twice weekly in April and May.",
        reports: 5,
        confidence: "high",
        sources: [
          { name: "Example source: 5 independent resident logs", date: "Sample · May 2026" },
          { name: "Example source: Society water log summary", date: "Sample · Apr 2026" },
        ],
        visitCheck:
          "Ask the association for last summer's monthly tanker bill per flat and check overhead tank capacity.",
      },
      {
        topic: "power",
        rating: "good",
        summary:
          "4 resident logs report fewer than 2 short outages per month with full DG backup for lifts and flats.",
        reports: 4,
        confidence: "medium",
        sources: [
          { name: "Example source: 4 independent resident logs", date: "Sample · Jun 2026" },
        ],
        visitCheck:
          "Confirm whether backup covers air-conditioning or only lighting and router points.",
      },
      {
        topic: "air",
        rating: "caution",
        summary:
          "Nearest CPCB monitor is 3.8 km away; winter PM2.5 readings frequently exceed daily norms near the arterial road.",
        reports: 2,
        confidence: "medium",
        sources: [
          { name: "Example source: CPCB continuous air station", date: "Sample · Jan 2026", distanceKm: 3.8 },
        ],
        visitCheck:
          "Check bedroom window orientation relative to the main arterial road and dust from nearby plots.",
      },
      {
        topic: "schools",
        rating: "good",
        summary:
          "Three UDISE+ listed schools within 1.4 km connected by continuous paved footpaths.",
        reports: 3,
        confidence: "high",
        sources: [
          { name: "Example source: UDISE+ school directory", date: "Sample · 2025–26", distanceKm: 1.4 },
          { name: "Example source: OpenStreetMap footpath layer", date: "Sample · Jun 2026", distanceKm: 1.4 },
        ],
        visitCheck:
          "Walk the school route at 8:00 AM to check pedestrian crossing safety.",
      },
      {
        topic: "safety",
        rating: "unknown",
        summary:
          "Only 1 resident report on night lighting; ward-level crime records are too coarse to rate this street.",
        reports: 1,
        confidence: "low",
        sources: [
          { name: "Example source: 1 resident report (below 3-report threshold)", date: "Sample · May 2026" },
        ],
        visitCheck:
          "Visit the street at 9:00 PM to check working street lamps between the main road and gate.",
      },
      {
        topic: "future",
        rating: "caution",
        summary:
          "An elevated metro line appears in draft corridor announcements, but no final approval or land acquisition is recorded.",
        reports: 2,
        confidence: "medium",
        sources: [
          { name: "Example source: Master plan draft alignment", date: "Sample · 2026", distanceKm: 0.6 },
          { name: "Example source: RERA nearby project filings", date: "Sample · May 2026", distanceKm: 0.8 },
        ],
        visitCheck:
          "Ask the builder for written RERA disclosures on adjacent vacant plots and do not price in unapproved metro dates.",
      },
    ],
  },
  {
    id: "home-b",
    name: "Sample Home B",
    areaLabel: "Market Road",
    coordinates: "12.931° N, 77.612° E (Fictional)",
    isSampleData: true,
    claims: [
      {
        topic: "flood",
        rating: "good",
        summary:
          "Higher ridge elevation with wide side drains; 4 residents report quick runoff even in heavy rain.",
        reports: 4,
        confidence: "high",
        sources: [
          { name: "Example source: Satellite elevation & flood layer", date: "Sample · May 2026", distanceKm: 0.2 },
          { name: "Example source: 4 independent resident logs", date: "Sample · Jun 2026" },
        ],
        visitCheck:
          "Check courtyard drainage grates near the rear parking bay.",
      },
      {
        topic: "water",
        rating: "good",
        summary:
          "Established municipal pipeline; 5 residents report daily morning supply without tanker dependency.",
        reports: 5,
        confidence: "high",
        sources: [
          { name: "Example source: 5 independent resident logs", date: "Sample · May 2026" },
        ],
        visitCheck:
          "Verify municipal water meter status and summer pressure on upper floors.",
      },
      {
        topic: "power",
        rating: "caution",
        summary:
          "4 residents report 4–6 brief feeder trips a week during summer afternoons; common-area backup only.",
        reports: 4,
        confidence: "medium",
        sources: [
          { name: "Example source: 4 independent resident logs", date: "Sample · May 2026" },
        ],
        visitCheck:
          "Check inverter wiring in the flat and whether lifts stay on backup.",
      },
      {
        topic: "air",
        rating: "risk",
        summary:
          "Dense commercial traffic and bus junction 250 m away; nearby monitor records elevated PM10 and NO2.",
        reports: 3,
        confidence: "high",
        sources: [
          { name: "Example source: CPCB traffic-corridor monitor", date: "Sample · Mar 2026", distanceKm: 0.9 },
        ],
        visitCheck:
          "Stand on the balcony at peak evening traffic (6:30 PM) to test noise and exhaust.",
      },
      {
        topic: "schools",
        rating: "caution",
        summary:
          "Nearest UDISE+ schools are 2.8 km away across a busy 6-lane junction.",
        reports: 3,
        confidence: "medium",
        sources: [
          { name: "Example source: UDISE+ school directory", date: "Sample · 2025–26", distanceKm: 2.8 },
        ],
        visitCheck:
          "Time the morning school bus or drop-off turn onto Market Road.",
      },
      {
        topic: "safety",
        rating: "caution",
        summary:
          "Main road stays bright and busy until 10:30 PM, though 3 residents note the side lane behind the block lacks lamps.",
        reports: 3,
        confidence: "medium",
        sources: [
          { name: "Example source: 3 independent resident logs", date: "Sample · May 2026" },
        ],
        visitCheck:
          "Walk the rear lane after 8:30 PM if you plan to use the back gate.",
      },
      {
        topic: "future",
        rating: "good",
        summary:
          "Built-up neighbourhood with approved zoning and no large vacant parcels adjacent to the block.",
        reports: 2,
        confidence: "medium",
        sources: [
          { name: "Example source: Municipal zoning map", date: "Sample · 2026", distanceKm: 0.3 },
        ],
        visitCheck:
          "Confirm road-widening setback lines on the municipal plan.",
      },
    ],
  },
  {
    id: "home-c",
    name: "Sample Home C",
    areaLabel: "New Sector",
    coordinates: "12.882° N, 77.704° E (Fictional)",
    isSampleData: true,
    claims: [
      {
        topic: "flood",
        rating: "caution",
        summary:
          "Unpaved shoulder along the eastern boundary collects shallow water; satellite layer shows seasonal moisture nearby.",
        reports: 2,
        confidence: "medium",
        sources: [
          { name: "Example source: Satellite flood layer", date: "Sample · May 2026", distanceKm: 0.4 },
        ],
        visitCheck:
          "Check whether the eastern boundary drain connects to a completed municipal outfall.",
      },
      {
        topic: "water",
        rating: "unknown",
        summary:
          "Only 2 resident reports submitted so far. Fewer than 3 independent reports means summer water stays Unknown.",
        reports: 2,
        confidence: "low",
        sources: [
          { name: "Example source: 2 resident logs (needs 3 to rate)", date: "Sample · Jun 2026" },
        ],
        visitCheck:
          "Ask current occupants how many tankers arrived last April and whether municipal pipes are active.",
      },
      {
        topic: "power",
        rating: "unknown",
        summary:
          "Only 1 resident outage log submitted. Fewer than 3 independent reports means power reliability stays Unknown.",
        reports: 1,
        confidence: "low",
        sources: [
          { name: "Example source: 1 resident log (needs 3 to rate)", date: "Sample · Jun 2026" },
        ],
        visitCheck:
          "Ask the facility manager for last month's diesel generator run-hours.",
      },
      {
        topic: "air",
        rating: "unknown",
        summary:
          "Nearest CPCB monitor is 11.4 km away—too far to represent local construction dust reliably.",
        reports: 0,
        confidence: "low",
        sources: [
          { name: "Example source: CPCB station (out of local range)", date: "Sample · May 2026", distanceKm: 11.4 },
        ],
        visitCheck:
          "Look for active excavation or concrete batching plants within 500 m.",
      },
      {
        topic: "schools",
        rating: "risk",
        summary:
          "Closest UDISE+ school is 5.2 km away along a highway service road with no continuous footpath.",
        reports: 3,
        confidence: "high",
        sources: [
          { name: "Example source: UDISE+ school directory", date: "Sample · 2025–26", distanceKm: 5.2 },
          { name: "Example source: OpenStreetMap road & path layer", date: "Sample · Jun 2026", distanceKm: 5.2 },
        ],
        visitCheck:
          "Confirm school bus routes that actually enter New Sector.",
      },
      {
        topic: "safety",
        rating: "unknown",
        summary:
          "Newly occupied sector with 0 resident night-walkability logs and coarse district crime figures.",
        reports: 0,
        confidence: "low",
        sources: [
          { name: "Example source: No resident night logs yet", date: "Sample · Jun 2026" },
        ],
        visitCheck:
          "Check street lamp spacing and evening bus-stop lighting in person.",
      },
      {
        topic: "future",
        rating: "caution",
        summary:
          "Three RERA-registered towers under construction within 400 m; multi-year construction traffic expected.",
        reports: 2,
        confidence: "medium",
        sources: [
          { name: "Example source: RERA nearby project filings", date: "Sample · May 2026", distanceKm: 0.4 },
        ],
        visitCheck:
          "Verify completion timelines for adjacent RERA phases.",
      },
    ],
  },
];
