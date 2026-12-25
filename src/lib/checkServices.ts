import type {
  AirQualityResult,
  CategoryMeta,
  CategorySummary,
  ElevationResult,
  OverpassCategory,
  OverpassItem,
  OverpassResult,
  RadiusMeters,
  RainfallResult,
} from "@/types/check";

export const CATEGORY_CONFIG: CategoryMeta[] = [
  { key: "schools", label: "Schools", color: "#1F4D3A", group: "amenities" },
  { key: "hospitals", label: "Hospitals", color: "#B3382C", group: "amenities" },
  { key: "pharmacies", label: "Pharmacies", color: "#2F6FB0", group: "amenities" },
  { key: "markets", label: "Markets", color: "#D99A1E", group: "amenities" },
  { key: "parks", label: "Parks", color: "#2E6A4F", group: "amenities" },
  { key: "transit", label: "Transit", color: "#14201B", group: "amenities" },
  { key: "water", label: "Water bodies", color: "#2F6FB0", group: "environment" },
  { key: "drains", label: "Drains", color: "#5E6662", group: "environment" },
  { key: "construction", label: "Construction", color: "#E8602C", group: "environment" },
];

export function haversineMeters(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number,
): number {
  const R = 6371000;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return Math.round(2 * R * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)));
}

export function formatDistance(meters: number | null): string {
  if (meters === null) return "None mapped in radius";
  if (meters < 1000) return `${meters} m`;
  return `${(meters / 1000).toFixed(2)} km`;
}

export type NominatimPlace = {
  place_id: number;
  display_name: string;
  lat: string;
  lon: string;
};

let lastNominatimCall = 0;

export async function searchNominatim(query: string): Promise<NominatimPlace[]> {
  const trimmed = query.trim();
  if (trimmed.length < 2) return [];

  const now = Date.now();
  const waitMs = Math.max(0, 1000 - (now - lastNominatimCall));
  if (waitMs > 0) {
    await new Promise((resolve) => setTimeout(resolve, waitMs));
  }
  lastNominatimCall = Date.now();

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);
  try {
    const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(trimmed)}&limit=5`;
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        Accept: "application/json",
      },
    });
    if (!res.ok) {
      throw new Error(`Nominatim returned HTTP ${res.status}`);
    }
    return (await res.json()) as NominatimPlace[];
  } finally {
    clearTimeout(timer);
  }
}

// In-memory cache only — never persisted to localStorage
const overpassCache = new Map<string, OverpassResult>();
const elevationCache = new Map<string, ElevationResult>();
const rainfallCache = new Map<string, RainfallResult>();
const airCache = new Map<string, AirQualityResult>();

function coordKey(lat: number, lng: number, radius?: number): string {
  const base = `${lat.toFixed(4)},${lng.toFixed(4)}`;
  return radius !== undefined ? `${base},${radius}` : base;
}

function classifyOverpassElement(tags: Record<string, string> | undefined): OverpassCategory | null {
  if (!tags) return null;
  if (tags.amenity === "school") return "schools";
  if (tags.amenity === "hospital" || tags.amenity === "clinic") return "hospitals";
  if (tags.amenity === "pharmacy") return "pharmacies";
  if (
    tags.shop === "supermarket" ||
    tags.shop === "convenience" ||
    tags.shop === "greengrocer" ||
    tags.amenity === "marketplace"
  ) {
    return "markets";
  }
  if (tags.leisure === "park" || tags.leisure === "garden") return "parks";
  if (
    tags.highway === "bus_stop" ||
    tags.railway === "station" ||
    tags.railway === "halt" ||
    tags.public_transport === "station" ||
    tags.public_transport === "platform"
  ) {
    return "transit";
  }
  if (
    tags.natural === "water" ||
    tags.waterway === "river" ||
    tags.waterway === "canal" ||
    tags.landuse === "reservoir"
  ) {
    return "water";
  }
  if (tags.waterway === "drain" || tags.waterway === "ditch") return "drains";
  if (tags.landuse === "construction" || tags.building === "construction") {
    return "construction";
  }
  return null;
}

export async function fetchOverpass(
  lat: number,
  lng: number,
  radius: RadiusMeters,
): Promise<OverpassResult> {
  const key = coordKey(lat, lng, radius);
  const cached = overpassCache.get(key);
  if (cached) return cached;

  const query = `
[out:json][timeout:15];
(
  nwr["amenity"="school"](around:${radius},${lat},${lng});
  nwr["amenity"~"^(hospital|clinic|pharmacy)$"](around:${radius},${lat},${lng});
  nwr["shop"~"^(supermarket|convenience|greengrocer)$"](around:${radius},${lat},${lng});
  nwr["amenity"="marketplace"](around:${radius},${lat},${lng});
  nwr["leisure"~"^(park|garden)$"](around:${radius},${lat},${lng});
  nwr["highway"="bus_stop"](around:${radius},${lat},${lng});
  nwr["railway"~"^(station|halt)$"](around:${radius},${lat},${lng});
  nwr["public_transport"~"^(station|platform)$"](around:${radius},${lat},${lng});
  nwr["natural"="water"](around:${radius},${lat},${lng});
  nwr["waterway"~"^(river|canal|drain|ditch)$"](around:${radius},${lat},${lng});
  nwr["landuse"~"^(reservoir|construction)$"](around:${radius},${lat},${lng});
  nwr["building"="construction"](around:${radius},${lat},${lng});
);
out center tags;
`.trim();

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 16000);

  try {
    const res = await fetch("https://overpass-api.de/api/interpreter", {
      method: "POST",
      body: `data=${encodeURIComponent(query)}`,
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      signal: controller.signal,
    });
    if (!res.ok) {
      throw new Error(`Overpass API returned HTTP ${res.status}`);
    }
    const json = (await res.json()) as {
      elements?: Array<{
        id: number;
        type: string;
        lat?: number;
        lon?: number;
        center?: { lat: number; lon: number };
        tags?: Record<string, string>;
      }>;
    };

    const buckets: Record<OverpassCategory, OverpassItem[]> = {
      schools: [],
      hospitals: [],
      pharmacies: [],
      markets: [],
      parks: [],
      transit: [],
      water: [],
      drains: [],
      construction: [],
    };

    const seen = new Set<string>();
    for (const el of json.elements ?? []) {
      const cat = classifyOverpassElement(el.tags);
      if (!cat) continue;
      const elLat = el.lat ?? el.center?.lat;
      const elLng = el.lon ?? el.center?.lon;
      if (elLat === undefined || elLng === undefined) continue;

      const uniqueId = `${cat}-${el.type}-${el.id}`;
      if (seen.has(uniqueId)) continue;
      seen.add(uniqueId);

      const dist = haversineMeters(lat, lng, elLat, elLng);
      buckets[cat].push({
        id: uniqueId,
        category: cat,
        name: el.tags?.name || `Unnamed ${cat.slice(0, -1)}`,
        lat: elLat,
        lng: elLng,
        distanceMeters: dist,
      });
    }

    const categories = {} as Record<OverpassCategory, CategorySummary>;
    for (const meta of CATEGORY_CONFIG) {
      const list = buckets[meta.key].sort(
        (a, b) => a.distanceMeters - b.distanceMeters,
      );
      categories[meta.key] = {
        category: meta.key,
        count: list.length,
        nearestMeters: list[0]?.distanceMeters ?? null,
        nearestName: list[0]?.name ?? null,
        items: list,
      };
    }

    const result: OverpassResult = {
      categories,
      fetchedAt: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      source: "OpenStreetMap via Overpass API",
      limitation:
        "Map data may be incomplete. Missing schools, shops, or drains usually mean they are not mapped in OpenStreetMap yet; nearness to water is not a flood prediction.",
    };
    overpassCache.set(key, result);
    return result;
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchElevation(
  lat: number,
  lng: number,
): Promise<ElevationResult> {
  const key = coordKey(lat, lng);
  const cached = elevationCache.get(key);
  if (cached) return cached;

  // Pin + 8 surrounding points (~300m away in 8 compass directions)
  const dLat = 0.0027;
  const dLng = 0.0027 / Math.max(0.2, Math.cos((lat * Math.PI) / 180));
  const points: Array<[number, number]> = [
    [lat, lng],
    [lat + dLat, lng],
    [lat + dLat, lng + dLng],
    [lat, lng + dLng],
    [lat - dLat, lng + dLng],
    [lat - dLat, lng],
    [lat - dLat, lng - dLng],
    [lat, lng - dLng],
    [lat + dLat, lng - dLng],
  ];

  const lats = points.map((p) => p[0].toFixed(5)).join(",");
  const lngs = points.map((p) => p[1].toFixed(5)).join(",");

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);

  try {
    const res = await fetch(
      `https://api.open-meteo.com/v1/elevation?latitude=${lats}&longitude=${lngs}`,
      { signal: controller.signal },
    );
    if (!res.ok) {
      throw new Error(`Open-Meteo Elevation returned HTTP ${res.status}`);
    }
    const json = (await res.json()) as { elevation?: number[] };
    const elevs = json.elevation;
    if (!elevs || elevs.length < 9) {
      throw new Error("Incomplete elevation response");
    }

    const pinElev = elevs[0];
    const surrounding = elevs.slice(1);
    const avg = surrounding.reduce((sum, v) => sum + v, 0) / surrounding.length;
    const delta = Number((pinElev - avg).toFixed(1));
    const relativePosition =
      delta <= -1.5 ? "lower" : delta >= 1.5 ? "higher" : "level";

    const result: ElevationResult = {
      pinElevationM: Math.round(pinElev),
      surroundingAvgM: Math.round(avg),
      surroundingMinM: Math.round(Math.min(...surrounding)),
      surroundingMaxM: Math.round(Math.max(...surrounding)),
      deltaFromAvgM: delta,
      relativePosition,
      fetchedAt: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      source: "Open-Meteo Elevation API (Copernicus DEM)",
      limitation:
        "Elevation is only a coarse terrain hint (30–90 m grid). It cannot see local storm drains, basement ramps, or plinth height.",
    };
    elevationCache.set(key, result);
    return result;
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchRainfall(
  lat: number,
  lng: number,
): Promise<RainfallResult> {
  const key = coordKey(lat, lng);
  const cached = rainfallCache.get(key);
  if (cached) return cached;

  const end = new Date();
  end.setDate(end.getDate() - 2);
  const start = new Date(end);
  start.setFullYear(start.getFullYear() - 1);

  const fmt = (d: Date) => d.toISOString().slice(0, 10);
  const url = `https://archive-api.open-meteo.com/v1/archive?latitude=${lat.toFixed(4)}&longitude=${lng.toFixed(4)}&start_date=${fmt(start)}&end_date=${fmt(end)}&daily=precipitation_sum&timezone=auto`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 12000);

  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) {
      throw new Error(`Open-Meteo Archive returned HTTP ${res.status}`);
    }
    const json = (await res.json()) as {
      daily?: { time?: string[]; precipitation_sum?: Array<number | null> };
    };
    const dates = json.daily?.time ?? [];
    const vals = json.daily?.precipitation_sum ?? [];

    let total = 0;
    let wettestMm = 0;
    let wettestDate = "—";
    let rainyDays = 0;

    for (let i = 0; i < vals.length; i++) {
      const v = vals[i] ?? 0;
      total += v;
      if (v >= 2.5) rainyDays++;
      if (v > wettestMm) {
        wettestMm = v;
        wettestDate = dates[i] ?? "—";
      }
    }

    const result: RainfallResult = {
      totalMm12Months: Math.round(total),
      wettestDayDate: wettestDate,
      wettestDayMm: Number(wettestMm.toFixed(1)),
      rainyDaysCount: rainyDays,
      fetchedAt: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      source: "Open-Meteo Historical Weather API",
      limitation:
        "Grid-based historical reanalysis (~9–25 km). Cloudburst intensity on a specific street may differ.",
    };
    rainfallCache.set(key, result);
    return result;
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchAirQuality(
  lat: number,
  lng: number,
): Promise<AirQualityResult> {
  const key = coordKey(lat, lng);
  const cached = airCache.get(key);
  if (cached) return cached;

  const url = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat.toFixed(4)}&longitude=${lng.toFixed(4)}&current=pm2_5,pm10&hourly=pm2_5,pm10&past_days=7&forecast_days=1`;

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 10000);

  try {
    const res = await fetch(url, { signal: controller.signal });
    if (!res.ok) {
      throw new Error(`Open-Meteo Air Quality returned HTTP ${res.status}`);
    }
    const json = (await res.json()) as {
      current?: { pm2_5?: number | null; pm10?: number | null };
      hourly?: { pm2_5?: Array<number | null>; pm10?: Array<number | null> };
    };

    const pm25List = (json.hourly?.pm2_5 ?? []).filter(
      (v): v is number => typeof v === "number",
    );
    const pm10List = (json.hourly?.pm10 ?? []).filter(
      (v): v is number => typeof v === "number",
    );

    const avg = (arr: number[]) =>
      arr.length > 0
        ? Number((arr.reduce((s, v) => s + v, 0) / arr.length).toFixed(1))
        : null;

    const result: AirQualityResult = {
      currentPm25:
        typeof json.current?.pm2_5 === "number"
          ? Number(json.current.pm2_5.toFixed(1))
          : null,
      currentPm10:
        typeof json.current?.pm10 === "number"
          ? Number(json.current.pm10.toFixed(1))
          : null,
      avg7DayPm25: avg(pm25List),
      avg7DayPm10: avg(pm10List),
      fetchedAt: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      source: "Open-Meteo Air Quality API (CAMS model)",
      limitation:
        "Air quality is modelled at regional grid resolution, not measured by a roadside sensor.",
    };
    airCache.set(key, result);
    return result;
  } finally {
    clearTimeout(timer);
  }
}
