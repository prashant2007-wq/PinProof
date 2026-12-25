"use client";

import { useState } from "react";
import { EditorialContainer, EditorialGrid } from "@/components/EditorialGrid";
import { RatingBadge } from "@/components/RatingBadge";

type DemoEntry = {
  area: string;
  waterHours: string;
  powerCuts: string;
  waterlogging: string;
};

export function ContributeForm() {
  const [area, setArea] = useState("");
  const [waterHours, setWaterHours] = useState("2-4");
  const [powerCuts, setPowerCuts] = useState("1-3");
  const [waterlogging, setWaterlogging] = useState("ankle");
  const [error, setError] = useState<string | null>(null);
  const [entries, setEntries] = useState<DemoEntry[]>([]);

  const count = entries.length;
  const thresholdMet = count >= 3;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (area.trim().length < 3) {
      setError("Please enter a neighbourhood or street name (at least 3 characters).");
      return;
    }
    setError(null);
    setEntries((prev) => [
      ...prev,
      {
        area: area.trim(),
        waterHours,
        powerCuts,
        waterlogging,
      },
    ]);
    setArea("");
  };

  return (
    <div className="contour-bg py-10 md:py-16">
      <EditorialContainer>
        <EditorialGrid>
          <div className="col-span-4 md:col-span-8 lg:col-span-10">
            <div className="flex flex-wrap items-center gap-3">
              <p className="mono-kicker text-[var(--deep-green)]">
                Resident Ground Truth · Demo Form
              </p>
              <span className="rounded-[2px] border border-[var(--ink)]/30 bg-[var(--paper-recessed)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--ink)] uppercase">
                Demo only · Stores nothing
              </span>
            </div>
            <h1 className="display-section mt-3 text-[var(--ink)]">
              Add street-level ground truth.
            </h1>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--ink-muted)] md:text-base">
              This is a concept prototype form. Submitting sends nothing over
              the network and stores nothing on a server—it updates only the
              local threshold meter below.
            </p>
          </div>

          {/* Form */}
          <div className="col-span-4 md:col-span-8 lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper-elevated)] p-6 md:p-8"
            >
              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="area-input"
                    className="block font-mono text-xs font-semibold text-[var(--ink)] uppercase"
                  >
                    Neighbourhood / Street (no flat number or name)
                  </label>
                  <p
                    id="area-hint"
                    className="mt-1 font-mono text-xs text-[var(--ink-muted)]"
                  >
                    Example: Lakeside Block, Sector 4 (never enter your flat
                    number or personal name).
                  </p>
                  <input
                    id="area-input"
                    type="text"
                    required
                    value={area}
                    onChange={(e) => setArea(e.target.value)}
                    aria-describedby="area-hint"
                    aria-invalid={error ? "true" : undefined}
                    className="mt-2 block min-h-11 w-full rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper)] px-3 py-2 text-sm text-[var(--ink)]"
                  />
                  {error ? (
                    <p
                      role="alert"
                      className="mt-2 font-mono text-xs font-medium text-[var(--risk-fg)]"
                    >
                      {error}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="water-select"
                    className="block font-mono text-xs font-semibold text-[var(--ink)] uppercase"
                  >
                    Summer municipal water supply (hours per day)
                  </label>
                  <select
                    id="water-select"
                    value={waterHours}
                    onChange={(e) => setWaterHours(e.target.value)}
                    className="mt-2 block min-h-11 w-full rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper)] px-3 py-2 text-sm text-[var(--ink)]"
                  >
                    <option value="none">No municipal pipe (tankers only)</option>
                    <option value="1-2">Under 2 hours / alternate days</option>
                    <option value="2-4">2–4 hours daily</option>
                    <option value="4+">4+ hours daily</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="power-select"
                    className="block font-mono text-xs font-semibold text-[var(--ink)] uppercase"
                  >
                    Unscheduled power cuts (typical week)
                  </label>
                  <select
                    id="power-select"
                    value={powerCuts}
                    onChange={(e) => setPowerCuts(e.target.value)}
                    className="mt-2 block min-h-11 w-full rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper)] px-3 py-2 text-sm text-[var(--ink)]"
                  >
                    <option value="0">Rare (0–1 brief trips/month)</option>
                    <option value="1-3">1–3 short cuts per week</option>
                    <option value="4+">4+ cuts per week or long outages</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="flood-select"
                    className="block font-mono text-xs font-semibold text-[var(--ink)] uppercase"
                  >
                    Approach road waterlogging during heavy rain
                  </label>
                  <select
                    id="flood-select"
                    value={waterlogging}
                    onChange={(e) => setWaterlogging(e.target.value)}
                    className="mt-2 block min-h-11 w-full rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper)] px-3 py-2 text-sm text-[var(--ink)]"
                  >
                    <option value="none">Drains cleanly</option>
                    <option value="ankle">Ankle-deep pooling</option>
                    <option value="knee">Knee-deep / vehicles stalled</option>
                  </select>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--rule)] pt-5">
                <p className="font-mono text-xs text-[var(--ink-muted)]">
                  No account required · Nothing is saved to a server
                </p>
                <button
                  type="submit"
                  className="inline-flex min-h-11 items-center rounded-[2px] bg-[var(--ink)] px-5 py-2.5 text-sm font-medium text-[var(--paper)] transition-colors hover:bg-[var(--deep-green)]"
                >
                  Add demo report
                </button>
              </div>
            </form>
          </div>

          {/* 0 of 3 Meter */}
          <div className="col-span-4 md:col-span-8 lg:col-span-5">
            <div className="rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper-elevated)] p-6">
              <div className="flex items-center justify-between gap-2">
                <p className="mono-kicker text-[var(--ink)]">
                  Threshold Meter
                </p>
                <RatingBadge rating={thresholdMet ? "caution" : "unknown"} />
              </div>

              <p className="mt-3 font-serif text-3xl font-medium text-[var(--ink)]">
                {Math.min(count, 3)} of 3 reports
              </p>
              <p className="mt-2 text-sm text-[var(--ink-muted)]">
                {thresholdMet
                  ? "Three independent demo entries reached—water and power would now move from Unknown to a provisional rating."
                  : "Fewer than 3 independent reports keep water and power in Unknown."}
              </p>

              {/* Progress Bar */}
              <div
                aria-hidden="true"
                className="mt-4 grid grid-cols-3 gap-2"
              >
                {[0, 1, 2].map((slot) => (
                  <div
                    key={slot}
                    className={`h-2.5 rounded-[1px] border ${
                      slot < count
                        ? "border-[var(--deep-green)] bg-[var(--deep-green)]"
                        : "border-[var(--rule-strong)] bg-[var(--paper)]"
                    }`}
                  />
                ))}
              </div>

              {entries.length > 0 ? (
                <ul className="mt-6 space-y-2 border-t border-[var(--rule)] pt-4">
                  {entries.map((entry, idx) => (
                    <li
                      key={`${entry.area}-${idx}`}
                      className="rounded-[2px] border border-[var(--rule)] bg-[var(--paper)] p-3 font-mono text-xs text-[var(--ink)]"
                    >
                      Demo log #{idx + 1}: {entry.area} · water {entry.waterHours}h · cuts {entry.powerCuts}/wk · rain {entry.waterlogging}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </div>
        </EditorialGrid>
      </EditorialContainer>
    </div>
  );
}
