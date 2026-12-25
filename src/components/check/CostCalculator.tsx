"use client";

import { useState } from "react";

type CostFieldKey =
  | "tankersPerMonth"
  | "pricePerTanker"
  | "backupMonthly"
  | "commuteTrips"
  | "kmPerTrip"
  | "costPerKm";

type CostInputs = Record<CostFieldKey, string>;

const EMPTY_INPUTS: CostInputs = {
  tankersPerMonth: "",
  pricePerTanker: "",
  backupMonthly: "",
  commuteTrips: "",
  kmPerTrip: "",
  costPerKm: "",
};

function parseNonNegative(value: string): { valid: boolean; num: number } {
  if (value.trim() === "") return { valid: true, num: 0 };
  const parsed = Number(value);
  if (Number.isNaN(parsed) || parsed < 0) {
    return { valid: false, num: 0 };
  }
  return { valid: true, num: parsed };
}

function formatInr(amount: number): string {
  return `₹${Math.round(amount).toLocaleString("en-IN")}`;
}

export function CostCalculator() {
  const [inputs, setInputs] = useState<CostInputs>(EMPTY_INPUTS);

  const handleChange = (key: CostFieldKey, raw: string) => {
    setInputs((prev) => ({ ...prev, [key]: raw }));
  };

  const tankers = parseNonNegative(inputs.tankersPerMonth);
  const tankerPrice = parseNonNegative(inputs.pricePerTanker);
  const backup = parseNonNegative(inputs.backupMonthly);
  const trips = parseNonNegative(inputs.commuteTrips);
  const km = parseNonNegative(inputs.kmPerTrip);
  const rate = parseNonNegative(inputs.costPerKm);

  const hasNegative =
    !tankers.valid ||
    !tankerPrice.valid ||
    !backup.valid ||
    !trips.valid ||
    !km.valid ||
    !rate.valid;

  const waterMonthly = tankers.num * tankerPrice.num;
  const backupMonthly = backup.num;
  const commuteMonthly = trips.num * km.num * rate.num;
  const totalMonthly = waterMonthly + backupMonthly + commuteMonthly;
  const totalFiveYears = totalMonthly * 60;

  const fields: Array<{
    key: CostFieldKey;
    label: string;
    hint: string;
  }> = [
    { key: "tankersPerMonth", label: "Tankers per month", hint: "e.g. 6" },
    { key: "pricePerTanker", label: "Price per tanker (₹)", hint: "e.g. 800" },
    {
      key: "backupMonthly",
      label: "Monthly power backup cost (₹)",
      hint: "e.g. 1500",
    },
    { key: "commuteTrips", label: "Commute trips per month", hint: "e.g. 40" },
    { key: "kmPerTrip", label: "Km per trip", hint: "e.g. 10" },
    { key: "costPerKm", label: "Cost per km (₹)", hint: "e.g. 7.5" },
  ];

  return (
    <section
      aria-labelledby="cost-calc-heading"
      className="rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper-elevated)] p-6"
    >
      <div className="border-b border-[var(--rule)] pb-4">
        <p className="mono-kicker text-[var(--signal-orange)]">
          Hidden Neighbourhood Costs · Your Numbers
        </p>
        <h2
          id="cost-calc-heading"
          className="mt-1 font-serif text-2xl font-medium text-[var(--ink)]"
        >
          Monthly &amp; 5-Year Cost Calculator
        </h2>
        <p className="mt-1.5 text-sm text-[var(--ink-muted)]">
          Enter your own estimates for water tankers, power backup, and daily
          commute. Fields start empty—no numbers are assumed.
        </p>
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {fields.map((field) => {
          const check = parseNonNegative(inputs[field.key]);
          return (
            <div key={field.key}>
              <label
                htmlFor={`cost-${field.key}`}
                className="block font-mono text-xs font-medium text-[var(--ink)]"
              >
                {field.label}
              </label>
              <input
                id={`cost-${field.key}`}
                type="number"
                min="0"
                step="any"
                inputMode="decimal"
                placeholder={field.hint}
                value={inputs[field.key]}
                onChange={(e) => handleChange(field.key, e.target.value)}
                aria-invalid={!check.valid ? "true" : undefined}
                className="mt-1.5 block min-h-11 w-full rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper)] px-3 py-2 font-mono text-sm text-[var(--ink)]"
              />
              {!check.valid ? (
                <p
                  role="alert"
                  className="mt-1 font-mono text-[11px] text-[var(--risk-fg)]"
                >
                  Negative numbers are not allowed.
                </p>
              ) : null}
            </div>
          );
        })}
      </div>

      {hasNegative ? (
        <p
          role="alert"
          className="mt-4 rounded-[2px] border border-[var(--red)]/40 bg-[var(--risk-bg)] px-4 py-2 font-mono text-xs text-[var(--risk-fg)]"
        >
          Please clear or fix negative values to compute totals.
        </p>
      ) : (
        <div className="mt-6 grid grid-cols-1 gap-4 border-t border-[var(--rule)] pt-5 sm:grid-cols-2 lg:grid-cols-5">
          <div className="rounded-[2px] border border-[var(--rule)] bg-[var(--paper)] p-3">
            <p className="font-mono text-[11px] text-[var(--ink-muted)] uppercase">
              Water tankers / mo
            </p>
            <p className="mt-1 font-mono text-lg font-semibold text-[var(--ink)]">
              {formatInr(waterMonthly)}
            </p>
          </div>
          <div className="rounded-[2px] border border-[var(--rule)] bg-[var(--paper)] p-3">
            <p className="font-mono text-[11px] text-[var(--ink-muted)] uppercase">
              Power backup / mo
            </p>
            <p className="mt-1 font-mono text-lg font-semibold text-[var(--ink)]">
              {formatInr(backupMonthly)}
            </p>
          </div>
          <div className="rounded-[2px] border border-[var(--rule)] bg-[var(--paper)] p-3">
            <p className="font-mono text-[11px] text-[var(--ink-muted)] uppercase">
              Commute / mo
            </p>
            <p className="mt-1 font-mono text-lg font-semibold text-[var(--ink)]">
              {formatInr(commuteMonthly)}
            </p>
          </div>
          <div className="rounded-[2px] border border-[var(--ink)] bg-[var(--paper-recessed)] p-3">
            <p className="font-mono text-[11px] text-[var(--deep-green)] uppercase">
              Monthly total
            </p>
            <p className="mt-1 font-mono text-xl font-semibold text-[var(--ink)]">
              {formatInr(totalMonthly)}
            </p>
          </div>
          <div className="rounded-[2px] border border-[var(--signal-orange)] bg-[var(--ink)] p-3 text-[var(--paper)]">
            <p className="font-mono text-[11px] text-[var(--paper)]/80 uppercase">
              5-year total (× 60)
            </p>
            <p className="mt-1 font-mono text-xl font-semibold">
              {formatInr(totalFiveYears)}
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
