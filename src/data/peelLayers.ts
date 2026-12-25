import type { Rating } from "@/types/pinproof";

export type PeelLayer = {
  index: number;
  id: string;
  kicker: string;
  title: string;
  description: string;
  tag: string;
  rating?: Rating;
};

export const PEEL_LAYERS: PeelLayer[] = [
  {
    index: 0,
    id: "brochure",
    kicker: "Layer 00 · The Brochure",
    title: "Sunny render, clean compound",
    description:
      "Every property brochure starts here: manicured trees, clear sky, tidy towers, and an uncluttered road.",
    tag: "Brochure view",
  },
  {
    index: 1,
    id: "flood",
    kicker: "Layer 01 · Flood Risk",
    title: "Rain falls and water rises on the low road",
    description:
      "A single heavy downpour overwhelms the roadside storm drain, pooling across the low-lying approach road.",
    tag: "Satellite + 4 reports",
    rating: "risk",
  },
  {
    index: 2,
    id: "water",
    kicker: "Layer 02 · Summer Water",
    title: "Tanker arrives, dashed pipes feed the towers",
    description:
      "When municipal supply drops in April and May, private water tankers and temporary lines fill rooftop tanks.",
    tag: "Tanker dependency",
    rating: "caution",
  },
  {
    index: 3,
    id: "power",
    kicker: "Layer 03 · Power Outages",
    title: "Sky darkens and windows go out in sequence",
    description:
      "Without diesel backup, feeder trips leave upper floors dark while only inverter-backed rooms stay lit.",
    tag: "Outage log",
    rating: "caution",
  },
  {
    index: 4,
    id: "air",
    kicker: "Layer 04 · Air Quality",
    title: "Haze drifts and the sun fades",
    description:
      "Particulate haze settles along the main road corridor—a daily exposure you cannot renovate away.",
    tag: "CPCB monitor 3.8 km",
    rating: "caution",
  },
  {
    index: 5,
    id: "schools",
    kicker: "Layer 05 · Schools in Reach",
    title: "Walking routes draw from towers to the school",
    description:
      "Actual footpath and crossing routes show whether children can walk safely or face a long arterial commute.",
    tag: "UDISE+ & OSM",
    rating: "good",
  },
  {
    index: 6,
    id: "safety",
    kicker: "Layer 06 · Night Walkability",
    title: "Night falls: only some street lamps work",
    description:
      "After 8 PM, dark stretches between working lamps change how safe the walk back from the bus stop feels.",
    tag: "Insufficient data",
    rating: "unknown",
  },
  {
    index: 7,
    id: "future",
    kicker: "Layer 07 · Future Construction",
    title: "Dashed metro line: announced, not approved",
    description:
      "A proposed transit corridor is often sold as guaranteed. PinProof marks unapproved alignments clearly.",
    tag: "Announced, not approved",
    rating: "caution",
  },
];
