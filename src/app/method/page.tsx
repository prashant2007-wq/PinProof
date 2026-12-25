import type { Metadata } from "next";
import Link from "next/link";
import { EditorialContainer, EditorialGrid } from "@/components/EditorialGrid";
import { RatingBadge } from "@/components/RatingBadge";

export const metadata: Metadata = {
  title: "Method",
  description:
    "How PinProof rates each neighbourhood question separately, the 3-report rule, planned public sources, and openly stated limits.",
};

const RATING_DEFINITIONS = [
  {
    rating: "good" as const,
    meaning:
      "Public records and at least 3 consistent resident reports (where applicable) indicate reliable conditions.",
  },
  {
    rating: "caution" as const,
    meaning:
      "Mixed signals, seasonal strain (such as summer tankers or nearby construction), or an unapproved future plan.",
  },
  {
    rating: "risk" as const,
    meaning:
      "Documented hazard or recurring disruption—such as low-lying drain flooding or heavy traffic emissions.",
  },
  {
    rating: "unknown" as const,
    meaning:
      "Insufficient evidence, monitor out of range, or fewer than 3 independent resident reports. Never guessed.",
  },
];

const PLANNED_SOURCES = [
  {
    name: "Satellite flood & elevation layers",
    covers: "Basin topography, historical surface water, drain proximity",
  },
  {
    name: "CPCB air quality monitors",
    covers: "PM2.5, PM10, NO2 station trends with distance recorded",
  },
  {
    name: "UDISE+ school records",
    covers: "School locations, grade range, facilities, and staffing",
  },
  {
    name: "OpenStreetMap",
    covers: "Footpaths, crossings, street networks, and walking distances",
  },
  {
    name: "RERA filings & master plans",
    covers: "Adjacent under-construction projects and draft transit corridors",
  },
  {
    name: "Resident ground truth",
    covers: "Water hours, tanker frequency, power outages, street waterlogging",
  },
];

const OPEN_LIMITS = [
  "Satellite flood layers can miss street-level waterlogging caused by blocked drains.",
  "UDISE+ school records show facilities and staffing, not teaching quality or culture.",
  "Public crime statistics are often aggregated too coarsely to rate a single street.",
  "Draft metro lines and road widenings are often announced years before approval or funding.",
  "Air quality monitors may sit several kilometres from the pin.",
];

export default function MethodPage() {
  return (
    <div className="contour-bg py-10 md:py-16">
      <EditorialContainer>
        <EditorialGrid>
          <div className="col-span-4 md:col-span-8 lg:col-span-10">
            <p className="mono-kicker text-[var(--deep-green)]">
              Methodology · Concept Specification
            </p>
            <h1 className="display-section mt-3 text-[var(--ink)]">
              Rating rules, planned sources, and open limits.
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--ink-muted)] md:text-lg">
              PinProof never blends seven different realities into one overall
              score. Each question is rated on its own evidence—and stays
              Unknown when proof is thin.
            </p>
          </div>

          {/* What Each Rating Means */}
          <div className="col-span-4 md:col-span-8 lg:col-span-12">
            <h2 className="font-serif text-2xl font-medium text-[var(--ink)]">
              What each rating means
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
              {RATING_DEFINITIONS.map((item) => (
                <div
                  key={item.rating}
                  className="rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper-elevated)] p-5"
                >
                  <RatingBadge rating={item.rating} />
                  <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {item.meaning}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* 3-Report Rule */}
          <div className="col-span-4 md:col-span-8 lg:col-span-6">
            <div className="h-full rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper-elevated)] p-6">
              <p className="mono-kicker text-[var(--signal-orange)]">
                The 3-Report Threshold
              </p>
              <h2 className="mt-2 font-serif text-2xl font-medium text-[var(--ink)]">
                Why water and power stay Unknown below 3 reports
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
                A single complaint or a single glowing review can be an outlier.
                For street-level utilities—summer water hours, tanker frequency,
                and power outages—PinProof requires at least three independent
                resident logs before issuing Good, Caution, or Risk.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
                Outliers that contradict multiple consistent logs are flagged
                rather than averaged away.
              </p>
              <Link
                href="/contribute"
                className="mt-5 inline-flex min-h-10 items-center font-mono text-xs font-medium text-[var(--deep-green)] uppercase underline underline-offset-4 hover:text-[var(--ink)]"
              >
                Try the demo report form →
              </Link>
            </div>
          </div>

          {/* Openly Stated Limits */}
          <div className="col-span-4 md:col-span-8 lg:col-span-6">
            <div className="unknown-hatch h-full rounded-[2px] border border-[var(--rule-strong)] p-6">
              <p className="mono-kicker text-[var(--ink)]">
                What our data cannot see
              </p>
              <h2 className="mt-2 font-serif text-2xl font-medium text-[var(--ink)]">
                Limits stated openly
              </h2>
              <ul className="mt-4 space-y-2.5 text-sm text-[var(--ink)]">
                {OPEN_LIMITS.map((limit) => (
                  <li key={limit} className="flex items-start gap-2.5">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 size-1.5 shrink-0 rounded-full bg-[var(--signal-orange)]"
                    />
                    <span>{limit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Planned Sources */}
          <div className="col-span-4 md:col-span-8 lg:col-span-12">
            <h2 className="font-serif text-2xl font-medium text-[var(--ink)]">
              Planned evidence sources
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {PLANNED_SOURCES.map((src) => (
                <div
                  key={src.name}
                  className="rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper-elevated)] p-5"
                >
                  <h3 className="font-serif text-lg font-medium text-[var(--ink)]">
                    {src.name}
                  </h3>
                  <p className="mt-1.5 text-sm text-[var(--ink-muted)]">
                    {src.covers}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </EditorialGrid>
      </EditorialContainer>
    </div>
  );
}
