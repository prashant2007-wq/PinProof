import type { Rating, TopicKey } from "@/types/pinproof";

export type QuestionRow = {
  topic: TopicKey;
  question: string;
  ifWrong: string;
  evidence: string;
  limit: string;
};

export const SEVEN_QUESTIONS: QuestionRow[] = [
  {
    topic: "flood",
    question: "Does the street flood?",
    ifWrong: "Damaged vehicles, ground-floor waterlogging, blocked access",
    evidence: "Satellite flood layers, resident reports",
    limit: "Can miss street-level waterlogging",
  },
  {
    topic: "water",
    question: "Is there water in summer?",
    ifWrong: "Recurring tanker bills, daily rationing",
    evidence: "Resident reports",
    limit: "Needs 3 independent reports",
  },
  {
    topic: "power",
    question: "How often does power fail?",
    ifWrong: "Backup costs, disrupted work and study",
    evidence: "Resident outage logs",
    limit: "Needs 3 independent reports",
  },
  {
    topic: "air",
    question: "How bad is the air?",
    ifWrong: "Daily exposure you cannot renovate away",
    evidence: "CPCB air quality monitors",
    limit: "Nearest monitor may be far away",
  },
  {
    topic: "schools",
    question: "Which schools are within reach?",
    ifWrong: "Long daily commutes for children",
    evidence: "UDISE+ school records, OpenStreetMap",
    limit: "Shows facilities and staffing, not true quality",
  },
  {
    topic: "safety",
    question: "Is it safe to walk at night?",
    ifWrong: "Restricted daily life after dark",
    evidence: "Crime data, local news, resident reports",
    limit: "Often too coarse to rate a single street",
  },
  {
    topic: "future",
    question: "What will be built nearby?",
    ifWrong: "A promised metro never comes, or a view disappears",
    evidence: "RERA filings, municipal master plans",
    limit: "Announced is not approved",
  },
];

export const BROCHURE_CLAIMS = [
  "Landscaped podium gardens & clear blue skies",
  "\"Minutes from the proposed metro station\"",
  "\"Reputed schools within 5 km\"",
  "24/7 power & assured municipal water",
];

export const PERSISTENCE_REASONS = [
  {
    number: "01",
    title: "Data is split across departments",
    body: "Flood, air, schools, and zoning records sit in separate agencies that use different ward and grid boundaries.",
  },
  {
    number: "02",
    title: "Street-level reliability is hard to obtain",
    body: "Summer tanker frequency and unscheduled power cuts rarely appear in public municipal portals.",
  },
  {
    number: "03",
    title: "Portals are funded by sellers",
    body: "Platforms earning from builders and brokers have little commercial reason to surface bad news beside a listing.",
  },
  {
    number: "04",
    title: "Most families buy rarely",
    body: "Because a household may buy only once or twice in a lifetime, buyers often learn which questions to ask too late.",
  },
];

export const REAL_EXAMPLES = [
  {
    id: "bengaluru-2026",
    date: "22 May 2026",
    location: "Bengaluru",
    claim:
      "On 22 May 2026, rain flooded parts of Bengaluru including Silk Board, KR Circle and Bellandur outer service road.",
    sourceLabel: "PropNewz — Bengaluru Flash Flood Buyer Checklist",
    url: "https://www.propnewz.com/blog/bengaluru-flash-flood-22-may-2026-buyer-flood-risk-checklist-whitefield-silk-board-bellandur-2026-05-24-7a220",
  },
  {
    id: "maharashtra-2026",
    date: "1 Jun – 22 Sep 2026",
    location: "Maharashtra",
    claim:
      "Maharashtra recorded a 17% rainfall shortfall from 1 June to 22 September 2026.",
    sourceLabel: "Realty Connect — Maharashtra 17% Rain Deficit",
    url: "https://realtyconnect.tech/maharashtras-17-rain-deficit-puts-housings-water-readiness-under-scrutiny/",
  },
];

export const HOW_IT_WORKS_STEPS = [
  {
    step: "01",
    title: "Drop a pin",
    detail: "Start from the exact building or plot you are considering.",
  },
  {
    step: "02",
    title: "Gather public data",
    detail:
      "Pull satellite flood layers, CPCB air monitors, UDISE+ school records, OpenStreetMap, RERA filings, and master plans.",
  },
  {
    step: "03",
    title: "Add ground truth",
    detail:
      "Residents report water hours, tanker use, power outages, and street waterlogging without names or flat numbers.",
  },
  {
    step: "04",
    title: "Check & filter",
    detail:
      "Require multiple independent reports before rating; flag single-source outliers.",
  },
  {
    step: "05",
    title: "Rate each question",
    detail:
      "Assign Good, Caution, Risk, or Unknown to each topic separately—never a single blended score.",
  },
  {
    step: "06",
    title: "Show the proof",
    detail:
      "Display the source, date, distance, and confidence level beside every claim.",
  },
  {
    step: "07",
    title: "Compare homes",
    detail:
      "Place up to three candidate neighbourhoods side by side on the same seven layers.",
  },
  {
    step: "08",
    title: "Visit with a checklist",
    detail:
      "Turn every Risk, Caution, and Unknown into concrete questions for your site visit.",
  },
];

export type PreviewCardItem = {
  topic: string;
  rating: Rating;
  home: string;
  summary: string;
  meta: string;
};

export const SAMPLE_PREVIEW_CARDS: PreviewCardItem[] = [
  {
    topic: "Schools within reach",
    rating: "good",
    home: "Sample Home A",
    summary:
      "Three UDISE+ listed schools sit within 1.4 km along continuous footpaths.",
    meta: "Example source · 1.4 km",
  },
  {
    topic: "Air quality",
    rating: "caution",
    home: "Sample Home A",
    summary:
      "Nearest CPCB station is 3.8 km away; winter PM2.5 readings exceed daily norms.",
    meta: "Example source · 3.8 km",
  },
  {
    topic: "Street flooding",
    rating: "risk",
    home: "Sample Home A",
    summary:
      "Low-lying service road adjacent to storm drain; 4 resident waterlogging logs.",
    meta: "4 independent reports",
  },
  {
    topic: "Summer water",
    rating: "unknown",
    home: "Sample Home C",
    summary:
      "Only 2 resident reports received so far. PinProof requires 3 independent reports before rating.",
    meta: "2 of 3 reports · Unknown",
  },
];

export const PRINCIPLES = [
  {
    title: "Evidence before opinion",
    detail: "Every claim carries its source, date, distance, and confidence.",
  },
  {
    title: "Unknown is a valid answer",
    detail:
      "When data is missing or fewer than 3 independent reports exist, we show hatched grey Unknown instead of guessing.",
  },
  {
    title: "No builder or broker money",
    detail:
      "PinProof is designed around buyer trust, never seller advertising.",
  },
  {
    title: "Privacy in ground truth",
    detail:
      "Resident reports never collect or publish names, phone numbers, or flat numbers.",
  },
];
