export type Rating = "good" | "caution" | "risk" | "unknown";

export type TopicKey =
  | "flood"
  | "water"
  | "power"
  | "air"
  | "schools"
  | "safety"
  | "future";

export type ConfidenceLevel = "low" | "medium" | "high";

export type Source = {
  name: string;
  url?: string;
  date: string;
  distanceKm?: number;
};

export type Claim = {
  topic: TopicKey;
  rating: Rating;
  summary: string;
  reports: number;
  confidence: ConfidenceLevel;
  sources: Source[];
  visitCheck: string;
};

export type SampleHome = {
  id: string;
  name: string;
  areaLabel: string;
  coordinates: string;
  isSampleData: true;
  claims: Claim[];
};
