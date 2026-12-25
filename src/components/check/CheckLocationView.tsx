"use client";

import { useCallback, useEffect, useState } from "react";
import { EditorialContainer, EditorialGrid } from "@/components/EditorialGrid";
import { RatingBadge } from "@/components/RatingBadge";
import { LeafletPinMap } from "@/components/check/LeafletPinMap";
import { CostCalculator } from "@/components/check/CostCalculator";
import {
  CATEGORY_CONFIG,
  fetchAirQuality,
  fetchElevation,
  fetchOverpass,
  fetchRainfall,
  formatDistance,
  searchNominatim,
  type NominatimPlace,
} from "@/lib/checkServices";
import type {
  AirQualityResult,
  ElevationResult,
  LocationSnapshot,
  OverpassCategory,
  OverpassResult,
  RadiusMeters,
  RainfallResult,
  ServiceState,
} from "@/types/check";

const DEFAULT_COORDS = {
  label: "Bengaluru · Indiranagar (Default Starting Pin)",
  lat: 12.9784,
  lng: 77.6408,
};

const INITIAL_VISIBILITY: Record<OverpassCategory, boolean> = {
  schools: true,
  hospitals: true,
  pharmacies: true,
  markets: true,
  parks: true,
  transit: true,
  water: true,
  drains: true,
  construction: true,
};

const UNKNOWN_GROUND_TRUTH = [
  {
    topic: "Water supply in summer",
    question:
      "Ask current residents or the RWA: how many water tankers arrived last April and May, and how many hours does municipal water run?",
  },
  {
    topic: "Power cuts & backup",
    question:
      "Ask the facility manager for last month's diesel generator log, and check whether backup covers flat sockets or only lifts and lights.",
  },
  {
    topic: "Night safety & street lighting",
    question:
      "Walk the stretch between the main gate and the nearest bus stop or main road at 9:00 PM to check working street lamps.",
  },
];

export function CheckLocationView() {
  const [coords, setCoords] = useState(DEFAULT_COORDS);
  const [radius, setRadius] = useState<RadiusMeters>(1000);
  const [searchInput, setSearchInput] = useState("");
  const [searchResults, setSearchResults] = useState<NominatimPlace[]>([]);
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [geoError, setGeoError] = useState<string | null>(null);

  const [visibleCategories, setVisibleCategories] =
    useState<Record<OverpassCategory, boolean>>(INITIAL_VISIBILITY);

  const [overpass, setOverpass] = useState<ServiceState<OverpassResult>>({
    status: "idle",
  });
  const [elevation, setElevation] = useState<ServiceState<ElevationResult>>({
    status: "idle",
  });
  const [rainfall, setRainfall] = useState<ServiceState<RainfallResult>>({
    status: "idle",
  });
  const [airQuality, setAirQuality] = useState<ServiceState<AirQualityResult>>({
    status: "idle",
  });

  const [savedCompare, setSavedCompare] = useState<LocationSnapshot[]>([]);

  const loadOverpass = useCallback(
    async (lat: number, lng: number, rad: RadiusMeters) => {
      setOverpass({ status: "loading" });
      try {
        const data = await fetchOverpass(lat, lng, rad);
        setOverpass({ status: "success", data });
      } catch (err) {
        setOverpass({
          status: "error",
          error:
            err instanceof Error
              ? err.message
              : "Could not load OpenStreetMap Overpass features.",
        });
      }
    },
    [],
  );

  const loadElevation = useCallback(async (lat: number, lng: number) => {
    setElevation({ status: "loading" });
    try {
      const data = await fetchElevation(lat, lng);
      setElevation({ status: "success", data });
    } catch (err) {
      setElevation({
        status: "error",
        error:
          err instanceof Error
            ? err.message
            : "Could not load Open-Meteo elevation.",
      });
    }
  }, []);

  const loadRainfall = useCallback(async (lat: number, lng: number) => {
    setRainfall({ status: "loading" });
    try {
      const data = await fetchRainfall(lat, lng);
      setRainfall({ status: "success", data });
    } catch (err) {
      setRainfall({
        status: "error",
        error:
          err instanceof Error
            ? err.message
            : "Could not load Open-Meteo historical rainfall.",
      });
    }
  }, []);

  const loadAirQuality = useCallback(async (lat: number, lng: number) => {
    setAirQuality({ status: "loading" });
    try {
      const data = await fetchAirQuality(lat, lng);
      setAirQuality({ status: "success", data });
    } catch (err) {
      setAirQuality({
        status: "error",
        error:
          err instanceof Error
            ? err.message
            : "Could not load Open-Meteo air quality.",
      });
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled) return;
      void loadOverpass(coords.lat, coords.lng, radius);
      void loadElevation(coords.lat, coords.lng);
      void loadRainfall(coords.lat, coords.lng);
      void loadAirQuality(coords.lat, coords.lng);
    });
    return () => {
      cancelled = true;
    };
  }, [
    coords.lat,
    coords.lng,
    radius,
    loadOverpass,
    loadElevation,
    loadRainfall,
    loadAirQuality,
  ]);

  const handleSearchSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSearchError(null);
    if (searchInput.trim().length < 2) {
      setSearchError("Enter at least 2 characters to search.");
      return;
    }
    setSearchLoading(true);
    try {
      const places = await searchNominatim(searchInput);
      setSearchResults(places);
      if (places.length === 0) {
        setSearchError("No matching places found in Nominatim.");
      } else {
        const first = places[0];
        setCoords({
          label: first.display_name.split(",").slice(0, 3).join(","),
          lat: Number(Number(first.lat).toFixed(5)),
          lng: Number(Number(first.lon).toFixed(5)),
        });
      }
    } catch (err) {
      setSearchError(
        err instanceof Error ? err.message : "Address search failed.",
      );
    } finally {
      setSearchLoading(false);
    }
  };

  const handleUseLocation = () => {
    setGeoError(null);
    if (typeof navigator === "undefined" || !navigator.geolocation) {
      setGeoError("Geolocation is not supported in this browser.");
      return;
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoords({
          label: `Current location (${pos.coords.latitude.toFixed(4)}, ${pos.coords.longitude.toFixed(4)})`,
          lat: Number(pos.coords.latitude.toFixed(5)),
          lng: Number(pos.coords.longitude.toFixed(5)),
        });
      },
      () => {
        setGeoError(
          "Location permission was denied or unavailable. Search an address or tap the map instead.",
        );
      },
      { timeout: 10000 },
    );
  };

  const toggleCategory = (key: OverpassCategory) => {
    setVisibleCategories((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const saveForComparison = () => {
    const snap: LocationSnapshot = {
      id: `${coords.lat}-${coords.lng}-${radius}-${Date.now()}`,
      label: coords.label,
      lat: coords.lat,
      lng: coords.lng,
      radius,
      overpass,
      elevation,
      rainfall,
      airQuality,
    };
    setSavedCompare((prev) => [snap, ...prev].slice(0, 3));
  };

  const checklistQuestions = [
    ...UNKNOWN_GROUND_TRUTH.map((u) => ({
      title: u.topic,
      question: u.question,
    })),
    ...(overpass.data?.categories.water.count
      ? [
          {
            title: "Nearby water bodies",
            question: `${overpass.data.categories.water.count} water feature(s) mapped within radius (nearest ${formatDistance(overpass.data.categories.water.nearestMeters)}). Check local drainage slope and monsoon history.`,
          },
        ]
      : []),
    ...(overpass.data?.categories.construction.count
      ? [
          {
            title: "Mapped construction",
            question: `${overpass.data.categories.construction.count} construction site(s) mapped nearby. Check RERA completion timelines and daytime dust/noise.`,
          },
        ]
      : []),
    ...(elevation.data?.relativePosition === "lower"
      ? [
          {
            title: "Lower terrain hint",
            question: `Pin sits ~${Math.abs(elevation.data.deltaFromAvgM)} m lower than surrounding points. Inspect basement ramp and gate storm drains.`,
          },
        ]
      : []),
  ];

  return (
    <div className="contour-bg py-10 md:py-16">
      <EditorialContainer>
        <EditorialGrid>
          {/* Page Header */}
          <div className="col-span-4 md:col-span-8 lg:col-span-12">
            <p className="mono-kicker text-[var(--deep-green)]">
              Live Open Data · Zero Stored Location
            </p>
            <h1 className="display-section mt-3 text-[var(--ink)]">
              Check a location
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-[var(--ink-muted)] md:text-base">
              Pick any address, click the map, or drag the pin. PinProof fetches
              real OpenStreetMap features, elevation, rainfall, and modelled air
              quality—and leaves unmeasurable items honestly marked Unknown.
            </p>
          </div>

          {/* Search, Radius & Pin Controls */}
          <div className="col-span-4 space-y-4 md:col-span-8 lg:col-span-7 print:hidden">
            <form
              onSubmit={handleSearchSubmit}
              className="rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper-elevated)] p-4"
            >
              <label
                htmlFor="location-search"
                className="block font-mono text-xs font-semibold text-[var(--ink)] uppercase"
              >
                Search address or neighbourhood (press Enter or Search)
              </label>
              <div className="mt-2 flex flex-col gap-2 sm:flex-row sm:flex-wrap">
                <input
                  id="location-search"
                  type="text"
                  value={searchInput}
                  onChange={(e) => setSearchInput(e.target.value)}
                  placeholder="e.g. Koramangala, Bengaluru or Bandra West, Mumbai"
                  className="min-h-11 w-full rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper)] px-3 py-2 text-sm text-[var(--ink)] sm:min-w-0 sm:flex-1"
                />
                <div className="flex flex-wrap gap-2">
                  <button
                    type="submit"
                    disabled={searchLoading}
                    className="inline-flex min-h-11 items-center rounded-[2px] bg-[var(--ink)] px-4 py-2 font-mono text-xs font-medium text-[var(--paper)] uppercase hover:bg-[var(--deep-green)] disabled:opacity-60"
                  >
                    {searchLoading ? "Searching..." : "Search"}
                  </button>
                  <button
                    type="button"
                    onClick={handleUseLocation}
                    className="inline-flex min-h-11 items-center rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper)] px-3 py-2 font-mono text-xs font-medium text-[var(--ink)] uppercase hover:bg-[var(--paper-recessed)]"
                  >
                    Use my location
                  </button>
                </div>
              </div>

              {searchError ? (
                <p role="alert" className="mt-2 font-mono text-xs text-[var(--risk-fg)]">
                  {searchError}
                </p>
              ) : null}
              {geoError ? (
                <p role="alert" className="mt-2 font-mono text-xs text-[var(--caution-fg)]">
                  {geoError}
                </p>
              ) : null}

              {searchResults.length > 1 ? (
                <div className="mt-3 border-t border-[var(--rule)] pt-2">
                  <p className="font-mono text-[11px] text-[var(--ink-muted)] uppercase">
                    Other matches (Nominatim)
                  </p>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {searchResults.map((place) => (
                      <button
                        key={place.place_id}
                        type="button"
                        onClick={() =>
                          setCoords({
                            label: place.display_name
                              .split(",")
                              .slice(0, 3)
                              .join(","),
                            lat: Number(Number(place.lat).toFixed(5)),
                            lng: Number(Number(place.lon).toFixed(5)),
                          })
                        }
                        className="rounded-[2px] border border-[var(--rule)] bg-[var(--paper)] px-2 py-1 text-left font-mono text-[11px] text-[var(--ink)] hover:bg-[var(--paper-recessed)]"
                      >
                        {place.display_name.split(",").slice(0, 2).join(",")}
                      </button>
                    ))}
                  </div>
                </div>
              ) : null}
            </form>

            {/* Map */}
            <LeafletPinMap
              lat={coords.lat}
              lng={coords.lng}
              radius={radius}
              overpass={overpass.data}
              visibleCategories={visibleCategories}
              onSelectCoords={(lat, lng, label) =>
                setCoords({
                  lat,
                  lng,
                  label: label ?? `${lat.toFixed(4)}, ${lng.toFixed(4)}`,
                })
              }
            />

            {/* Radius & Layer Toggles */}
            <div className="rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper-elevated)] p-4">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--rule)] pb-3">
                <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Search radius">
                  <span className="font-mono text-xs font-semibold text-[var(--ink)] uppercase">
                    Radius:
                  </span>
                  {([500, 1000, 2000] as RadiusMeters[]).map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => setRadius(r)}
                      aria-pressed={radius === r}
                      className={`min-h-9 rounded-[2px] border px-3 font-mono text-xs uppercase ${
                        radius === r
                          ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)]"
                          : "border-[var(--rule-strong)] bg-[var(--paper)] text-[var(--ink)] hover:bg-[var(--paper-recessed)]"
                      }`}
                    >
                      {r >= 1000 ? `${r / 1000} km` : `${r} m`}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={saveForComparison}
                  className="inline-flex min-h-9 items-center rounded-[2px] border border-[var(--deep-green)] bg-[var(--good-bg)] px-3 font-mono text-xs font-medium text-[var(--good-fg)] uppercase hover:bg-[var(--deep-green)] hover:text-[var(--paper)]"
                >
                  + Save to compare ({savedCompare.length}/3)
                </button>
              </div>

              <div className="mt-3">
                <p className="font-mono text-[11px] text-[var(--ink-muted)] uppercase">
                  Map layer toggles
                </p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {CATEGORY_CONFIG.map((cat) => {
                    const active = visibleCategories[cat.key];
                    return (
                      <button
                        key={cat.key}
                        type="button"
                        onClick={() => toggleCategory(cat.key)}
                        aria-pressed={active}
                        className={`inline-flex min-h-8 items-center gap-1.5 rounded-[2px] border px-2.5 font-mono text-[11px] ${
                          active
                            ? "border-[var(--ink)] bg-[var(--paper)] text-[var(--ink)]"
                            : "border-[var(--rule)] bg-transparent text-[var(--ink-muted)] opacity-60"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className="size-2 rounded-full"
                          style={{ backgroundColor: cat.color }}
                        />
                        {cat.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Live Data Cards */}
          <div className="col-span-4 space-y-4 md:col-span-8 lg:col-span-5">
            {/* Active Pin Summary */}
            <div className="rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper-elevated)] p-5">
              <p className="mono-kicker text-[var(--deep-green)]">
                Active Pin · No Overall Score
              </p>
              <h2 className="mt-1 font-serif text-xl font-medium text-[var(--ink)]">
                {coords.label}
              </h2>
              <p className="mt-1 font-mono text-xs text-[var(--ink-muted)]">
                {coords.lat.toFixed(5)}°, {coords.lng.toFixed(5)}° · Radius{" "}
                {radius >= 1000 ? `${radius / 1000} km` : `${radius} m`}
              </p>
            </div>

            {/* Elevation Card */}
            <div className="rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper-elevated)] p-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-serif text-lg font-medium text-[var(--ink)]">
                  Terrain Elevation (8-point check)
                </h2>
                {elevation.status === "error" ? (
                  <button
                    type="button"
                    onClick={() => loadElevation(coords.lat, coords.lng)}
                    className="font-mono text-xs text-[var(--signal-orange)] underline"
                  >
                    Retry
                  </button>
                ) : null}
              </div>

              {elevation.status === "loading" ? (
                <p className="mt-2 font-mono text-xs text-[var(--ink-muted)]">
                  Fetching elevation from Open-Meteo...
                </p>
              ) : elevation.status === "error" ? (
                <p className="mt-2 font-mono text-xs text-[var(--risk-fg)]">
                  {elevation.error}
                </p>
              ) : elevation.data ? (
                <div className="mt-2 space-y-2 text-sm">
                  <p className="text-[var(--ink)]">
                    Pin sits at{" "}
                    <strong className="font-mono">
                      {elevation.data.pinElevationM} m
                    </strong>
                    ; 8 surrounding points (~300 m away) average{" "}
                    <strong className="font-mono">
                      {elevation.data.surroundingAvgM} m
                    </strong>{" "}
                    ({elevation.data.deltaFromAvgM >= 0 ? "+" : ""}
                    {elevation.data.deltaFromAvgM} m —{" "}
                    <span className="font-medium">
                      {elevation.data.relativePosition}
                    </span>
                    ).
                  </p>
                  <p className="font-mono text-[11px] text-[var(--ink-muted)]">
                    Source: {elevation.data.source} · Fetched{" "}
                    {elevation.data.fetchedAt}
                  </p>
                  <p className="font-mono text-[11px] text-[var(--ink-muted)]">
                    Limit: {elevation.data.limitation}
                  </p>
                </div>
              ) : null}
            </div>

            {/* Rainfall Card */}
            <div className="rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper-elevated)] p-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-serif text-lg font-medium text-[var(--ink)]">
                  Last 12 Months Rainfall
                </h2>
                {rainfall.status === "error" ? (
                  <button
                    type="button"
                    onClick={() => loadRainfall(coords.lat, coords.lng)}
                    className="font-mono text-xs text-[var(--signal-orange)] underline"
                  >
                    Retry
                  </button>
                ) : null}
              </div>

              {rainfall.status === "loading" ? (
                <p className="mt-2 font-mono text-xs text-[var(--ink-muted)]">
                  Fetching 12-month precipitation archive...
                </p>
              ) : rainfall.status === "error" ? (
                <p className="mt-2 font-mono text-xs text-[var(--risk-fg)]">
                  {rainfall.error}
                </p>
              ) : rainfall.data ? (
                <div className="mt-2 space-y-2 text-sm">
                  <p className="text-[var(--ink)]">
                    Total:{" "}
                    <strong className="font-mono">
                      {rainfall.data.totalMm12Months} mm
                    </strong>{" "}
                    across {rainfall.data.rainyDaysCount} rainy days (≥2.5 mm).
                    Wettest day:{" "}
                    <strong className="font-mono">
                      {rainfall.data.wettestDayMm} mm
                    </strong>{" "}
                    on {rainfall.data.wettestDayDate}.
                  </p>
                  <p className="font-mono text-[11px] text-[var(--ink-muted)]">
                    Source: {rainfall.data.source} · Fetched{" "}
                    {rainfall.data.fetchedAt}
                  </p>
                  <p className="font-mono text-[11px] text-[var(--ink-muted)]">
                    Limit: {rainfall.data.limitation}
                  </p>
                </div>
              ) : null}
            </div>

            {/* Air Quality Card */}
            <div className="rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper-elevated)] p-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-serif text-lg font-medium text-[var(--ink)]">
                  Modelled Air Quality
                </h2>
                {airQuality.status === "error" ? (
                  <button
                    type="button"
                    onClick={() => loadAirQuality(coords.lat, coords.lng)}
                    className="font-mono text-xs text-[var(--signal-orange)] underline"
                  >
                    Retry
                  </button>
                ) : null}
              </div>

              {airQuality.status === "loading" ? (
                <p className="mt-2 font-mono text-xs text-[var(--ink-muted)]">
                  Fetching modelled PM2.5 and PM10...
                </p>
              ) : airQuality.status === "error" ? (
                <p className="mt-2 font-mono text-xs text-[var(--risk-fg)]">
                  {airQuality.error}
                </p>
              ) : airQuality.data ? (
                <div className="mt-2 space-y-2 text-sm">
                  <div className="grid grid-cols-2 gap-2 font-mono text-xs">
                    <div className="rounded-[2px] border border-[var(--rule)] bg-[var(--paper)] p-2.5">
                      <span className="block text-[var(--ink-muted)]">
                        Current PM2.5 / PM10
                      </span>
                      <span className="mt-0.5 block text-sm font-semibold text-[var(--ink)]">
                        {airQuality.data.currentPm25 ?? "—"} /{" "}
                        {airQuality.data.currentPm10 ?? "—"} µg/m³
                      </span>
                    </div>
                    <div className="rounded-[2px] border border-[var(--rule)] bg-[var(--paper)] p-2.5">
                      <span className="block text-[var(--ink-muted)]">
                        7-day avg PM2.5 / PM10
                      </span>
                      <span className="mt-0.5 block text-sm font-semibold text-[var(--ink)]">
                        {airQuality.data.avg7DayPm25 ?? "—"} /{" "}
                        {airQuality.data.avg7DayPm10 ?? "—"} µg/m³
                      </span>
                    </div>
                  </div>
                  <p className="font-mono text-[11px] text-[var(--ink-muted)]">
                    Source: {airQuality.data.source} · Fetched{" "}
                    {airQuality.data.fetchedAt}
                  </p>
                  <p className="font-mono text-[11px] text-[var(--ink-muted)]">
                    Limit: {airQuality.data.limitation}
                  </p>
                </div>
              ) : null}
            </div>
          </div>

          {/* Overpass Categories Table */}
          <div className="col-span-4 md:col-span-8 lg:col-span-12">
            <section className="rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper-elevated)] p-6">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--rule)] pb-3">
                <div>
                  <p className="mono-kicker text-[var(--deep-green)]">
                    OpenStreetMap Overpass Counts &amp; Straight-Line Distances
                  </p>
                  <h2 className="mt-1 font-serif text-2xl font-medium text-[var(--ink)]">
                    What is mapped within{" "}
                    {radius >= 1000 ? `${radius / 1000} km` : `${radius} m`}
                  </h2>
                </div>
                {overpass.status === "error" ? (
                  <button
                    type="button"
                    onClick={() =>
                      loadOverpass(coords.lat, coords.lng, radius)
                    }
                    className="rounded-[2px] border border-[var(--signal-orange)] px-3 py-1.5 font-mono text-xs text-[var(--signal-orange)] uppercase"
                  >
                    Retry Overpass
                  </button>
                ) : null}
              </div>

              {overpass.status === "loading" ? (
                <p className="mt-4 font-mono text-xs text-[var(--ink-muted)]">
                  Querying OpenStreetMap Overpass API...
                </p>
              ) : overpass.status === "error" ? (
                <p className="mt-4 font-mono text-xs text-[var(--risk-fg)]">
                  {overpass.error}
                </p>
              ) : overpass.data ? (
                <>
                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {CATEGORY_CONFIG.map((cat) => {
                      const summary = overpass.data!.categories[cat.key];
                      return (
                        <div
                          key={cat.key}
                          className="rounded-[2px] border border-[var(--rule)] bg-[var(--paper)] p-4"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-2 font-serif text-lg font-medium text-[var(--ink)]">
                              <span
                                aria-hidden="true"
                                className="size-2.5 rounded-full"
                                style={{ backgroundColor: cat.color }}
                              />
                              {cat.label}
                            </span>
                            <span className="font-mono text-sm font-semibold text-[var(--ink)]">
                              {summary.count}
                            </span>
                          </div>
                          <p className="mt-1.5 font-mono text-xs text-[var(--ink-muted)]">
                            Nearest: {formatDistance(summary.nearestMeters)}
                            {summary.nearestName
                              ? ` (${summary.nearestName})`
                              : ""}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                  <p className="mt-4 font-mono text-[11px] text-[var(--ink-muted)]">
                    Source: {overpass.data.source} · Fetched{" "}
                    {overpass.data.fetchedAt} · Limit:{" "}
                    {overpass.data.limitation}
                  </p>
                </>
              ) : null}
            </section>
          </div>

          {/* Honest Unknowns: Water, Power, Night Safety */}
          <div className="col-span-4 md:col-span-8 lg:col-span-12">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {UNKNOWN_GROUND_TRUTH.map((item) => (
                <article
                  key={item.topic}
                  className="unknown-hatch rounded-[2px] border border-[var(--rule-strong)] p-5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-serif text-lg font-medium text-[var(--ink)]">
                      {item.topic}
                    </h2>
                    <RatingBadge rating="unknown" />
                  </div>
                  <p className="mt-3 text-sm text-[var(--ink)]">
                    Public map and weather APIs cannot measure this. Ask on your
                    site visit:
                  </p>
                  <p className="mt-2 font-mono text-xs text-[var(--ink-muted)]">
                    {item.question}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Cost Calculator */}
          <div className="col-span-4 md:col-span-8 lg:col-span-12">
            <CostCalculator />
          </div>

          {/* Side-by-Side Saved Locations Comparison (up to 3) */}
          {savedCompare.length > 0 ? (
            <div className="col-span-4 md:col-span-8 lg:col-span-12">
              <section className="rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper-elevated)] p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--rule)] pb-3">
                  <h2 className="font-serif text-2xl font-medium text-[var(--ink)]">
                    Saved Locations Comparison ({savedCompare.length}/3)
                  </h2>
                  <button
                    type="button"
                    onClick={() => setSavedCompare([])}
                    className="font-mono text-xs text-[var(--ink-muted)] underline"
                  >
                    Clear saved
                  </button>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
                  {savedCompare.map((snap) => (
                    <div
                      key={snap.id}
                      className="rounded-[2px] border border-[var(--rule)] bg-[var(--paper)] p-4 font-mono text-xs"
                    >
                      <p className="font-serif text-base font-medium text-[var(--ink)]">
                        {snap.label}
                      </p>
                      <p className="mt-1 text-[var(--ink-muted)]">
                        Radius:{" "}
                        {snap.radius >= 1000
                          ? `${snap.radius / 1000} km`
                          : `${snap.radius} m`}
                      </p>
                      <dl className="mt-3 space-y-1.5">
                        <div className="flex justify-between">
                          <dt>Schools / Hospitals</dt>
                          <dd>
                            {snap.overpass.data?.categories.schools.count ?? "—"} /{" "}
                            {snap.overpass.data?.categories.hospitals.count ?? "—"}
                          </dd>
                        </div>
                        <div className="flex justify-between">
                          <dt>Markets / Transit</dt>
                          <dd>
                            {snap.overpass.data?.categories.markets.count ?? "—"} /{" "}
                            {snap.overpass.data?.categories.transit.count ?? "—"}
                          </dd>
                        </div>
                        <div className="flex justify-between">
                          <dt>Elevation vs avg</dt>
                          <dd>
                            {snap.elevation.data
                              ? `${snap.elevation.data.deltaFromAvgM >= 0 ? "+" : ""}${snap.elevation.data.deltaFromAvgM} m`
                              : "—"}
                          </dd>
                        </div>
                        <div className="flex justify-between">
                          <dt>12m Rain / Wettest</dt>
                          <dd>
                            {snap.rainfall.data
                              ? `${snap.rainfall.data.totalMm12Months} mm / ${snap.rainfall.data.wettestDayMm} mm`
                              : "—"}
                          </dd>
                        </div>
                        <div className="flex justify-between">
                          <dt>PM2.5 (7d avg)</dt>
                          <dd>
                            {snap.airQuality.data?.avg7DayPm25 !== null &&
                            snap.airQuality.data?.avg7DayPm25 !== undefined
                              ? `${snap.airQuality.data.avg7DayPm25} µg/m³`
                              : "—"}
                          </dd>
                        </div>
                      </dl>
                    </div>
                  ))}
                </div>
              </section>
            </div>
          ) : null}

          {/* Printable Site-Visit Checklist */}
          <div className="col-span-4 md:col-span-8 lg:col-span-12">
            <section className="rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper-elevated)] p-6">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--rule)] pb-4">
                <div>
                  <p className="mono-kicker text-[var(--signal-orange)]">
                    Printable Site-Visit Checklist
                  </p>
                  <h2 className="mt-1 font-serif text-2xl font-medium text-[var(--ink)]">
                    Questions to verify in person at {coords.label}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex min-h-10 items-center rounded-[2px] bg-[var(--ink)] px-4 py-2 font-mono text-xs font-medium text-[var(--paper)] uppercase hover:bg-[var(--deep-green)] print:hidden"
                >
                  Print checklist
                </button>
              </div>
              <ul className="mt-4 space-y-3">
                {checklistQuestions.map((item) => (
                  <li
                    key={item.title}
                    className="flex items-start gap-3 border-b border-[var(--rule)] pb-3 last:border-b-0 last:pb-0"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-1 inline-block size-4 shrink-0 rounded-[2px] border border-[var(--ink)]"
                    />
                    <div>
                      <p className="font-mono text-xs font-semibold text-[var(--ink)] uppercase">
                        {item.title}
                      </p>
                      <p className="mt-0.5 text-sm text-[var(--ink-muted)]">
                        {item.question}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </EditorialGrid>
      </EditorialContainer>
    </div>
  );
}
