export type RadiusMeters = 500 | 1000 | 2000;

export type OverpassCategory =
  | "schools"
  | "hospitals"
  | "pharmacies"
  | "markets"
  | "parks"
  | "transit"
  | "water"
  | "drains"
  | "construction";

export type CategoryMeta = {
  key: OverpassCategory;
  label: string;
  color: string;
  group: "amenities" | "environment";
};

export type OverpassItem = {
  id: string;
  category: OverpassCategory;
  name: string;
  lat: number;
  lng: number;
  distanceMeters: number;
};

export type CategorySummary = {
  category: OverpassCategory;
  count: number;
  nearestMeters: number | null;
  nearestName: string | null;
  items: OverpassItem[];
};

export type OverpassResult = {
  categories: Record<OverpassCategory, CategorySummary>;
  fetchedAt: string;
  source: string;
  limitation: string;
};

export type ElevationResult = {
  pinElevationM: number;
  surroundingAvgM: number;
  surroundingMinM: number;
  surroundingMaxM: number;
  deltaFromAvgM: number;
  relativePosition: "lower" | "level" | "higher";
  fetchedAt: string;
  source: string;
  limitation: string;
};

export type RainfallResult = {
  totalMm12Months: number;
  wettestDayDate: string;
  wettestDayMm: number;
  rainyDaysCount: number;
  fetchedAt: string;
  source: string;
  limitation: string;
};

export type AirQualityResult = {
  currentPm25: number | null;
  currentPm10: number | null;
  avg7DayPm25: number | null;
  avg7DayPm10: number | null;
  fetchedAt: string;
  source: string;
  limitation: string;
};

export type ServiceState<T> = {
  status: "idle" | "loading" | "success" | "error";
  data?: T;
  error?: string;
};

export type LocationSnapshot = {
  id: string;
  label: string;
  lat: number;
  lng: number;
  radius: RadiusMeters;
  overpass: ServiceState<OverpassResult>;
  elevation: ServiceState<ElevationResult>;
  rainfall: ServiceState<RainfallResult>;
  airQuality: ServiceState<AirQualityResult>;
};
