"use client";

import { useState } from "react";
import Link from "next/link";
import { EditorialContainer, EditorialGrid } from "@/components/EditorialGrid";
import { RatingBadge } from "@/components/RatingBadge";
import { ConfidenceDots } from "@/components/report/ConfidenceDots";
import { FictionalPinMap } from "@/components/report/FictionalPinMap";
import { SAMPLE_HOMES, TOPIC_LABELS } from "@/data/sampleHomes";
import type { TopicKey } from "@/types/pinproof";

export function InteractiveReportView() {
  const [selectedHomeId, setSelectedHomeId] = useState<string>(
    SAMPLE_HOMES[0].id,
  );
  const [expandedTopics, setExpandedTopics] = useState<Record<string, boolean>>(
    { flood: true, water: true },
  );

  const selectedHome =
    SAMPLE_HOMES.find((h) => h.id === selectedHomeId) ?? SAMPLE_HOMES[0];

  const toggleTopic = (topic: TopicKey) => {
    setExpandedTopics((prev) => ({
      ...prev,
      [topic]: !prev[topic],
    }));
  };

  const checklistItems = selectedHome.claims.filter(
    (claim) => claim.rating !== "good",
  );

  return (
    <div className="contour-bg py-10 md:py-16">
      <EditorialContainer>
        <EditorialGrid>
          {/* Header & Home Selector */}
          <div className="col-span-4 md:col-span-8 lg:col-span-12">
            <div className="flex flex-wrap items-center gap-3">
              <p className="mono-kicker text-[var(--deep-green)]">
                Interactive Neighbourhood Report
              </p>
              <span className="rounded-[2px] border border-[var(--ink)]/30 bg-[var(--paper-recessed)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--ink)] uppercase">
                Sample data
              </span>
            </div>
            <h1 className="display-section mt-3 text-[var(--ink)]">
              {selectedHome.name}: {selectedHome.areaLabel}
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-[var(--ink-muted)] md:text-base">
              Seven independent questions rated separately—no overall blended
              score. Water and power remain Unknown until at least 3 independent
              resident reports exist.
            </p>

            {/* Home Selector Buttons */}
            <div
              className="mt-6 flex flex-wrap items-center gap-2 print:hidden"
              role="group"
              aria-label="Select fictional sample home"
            >
              {SAMPLE_HOMES.map((home) => {
                const active = home.id === selectedHome.id;
                return (
                  <button
                    key={home.id}
                    type="button"
                    onClick={() => setSelectedHomeId(home.id)}
                    aria-pressed={active}
                    className={`min-h-11 rounded-[2px] border px-4 py-2 text-left transition-colors ${
                      active
                        ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)]"
                        : "border-[var(--rule-strong)] bg-[var(--paper-elevated)] text-[var(--ink)] hover:bg-[var(--paper-recessed)]"
                    }`}
                  >
                    <span className="block font-serif text-base font-medium">
                      {home.name}
                    </span>
                    <span
                      className={`block font-mono text-[11px] ${
                        active
                          ? "text-[var(--paper)]/80"
                          : "text-[var(--ink-muted)]"
                      }`}
                    >
                      {home.areaLabel}
                    </span>
                  </button>
                );
              })}

              <Link
                href="/compare"
                className="ml-auto inline-flex min-h-11 items-center rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper-elevated)] px-4 py-2 font-mono text-xs font-medium text-[var(--ink)] uppercase hover:bg-[var(--paper-recessed)]"
              >
                Compare all 3 →
              </Link>
            </div>
          </div>

          {/* Left: Fictional Pin Map & Coordinates */}
          <div className="col-span-4 md:col-span-8 lg:col-span-5">
            <div className="lg:sticky lg:top-32 space-y-4">
              <FictionalPinMap
                homes={SAMPLE_HOMES}
                selectedId={selectedHome.id}
                onSelect={setSelectedHomeId}
              />

              <div className="rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper-elevated)] p-5">
                <p className="mono-kicker text-[var(--ink-muted)]">
                  Pin Metadata
                </p>
                <dl className="mt-3 space-y-2 font-mono text-xs">
                  <div className="flex justify-between gap-4 border-b border-[var(--rule)] pb-2">
                    <dt className="text-[var(--ink-muted)]">Home</dt>
                    <dd className="text-[var(--ink)]">
                      {selectedHome.name} ({selectedHome.areaLabel})
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4 border-b border-[var(--rule)] pb-2">
                    <dt className="text-[var(--ink-muted)]">Coordinates</dt>
                    <dd className="text-[var(--ink)]">
                      {selectedHome.coordinates}
                    </dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-[var(--ink-muted)]">Overall Score</dt>
                    <dd className="text-[var(--signal-orange)]">
                      None (7 separate ratings)
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>

          {/* Right: 7 Expandable Rows with Evidence Thread */}
          <div className="col-span-4 md:col-span-8 lg:col-span-7">
            <div className="divide-y divide-[var(--rule-strong)] rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper-elevated)]">
              {selectedHome.claims.map((claim, idx) => {
                const meta = TOPIC_LABELS[claim.topic];
                const isExpanded = Boolean(expandedTopics[claim.topic]);

                return (
                  <article key={claim.topic} className="p-5 md:p-6">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="min-w-0 flex-1">
                        <p className="font-mono text-[11px] text-[var(--ink-muted)] uppercase">
                          0{idx + 1} · {meta.shortLabel}
                        </p>
                        <h2 className="mt-1 font-serif text-xl font-medium text-[var(--ink)]">
                          {meta.question}
                        </h2>
                      </div>
                      <RatingBadge rating={claim.rating} />
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[var(--ink)]">
                      {claim.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                      <ConfidenceDots
                        reports={claim.reports}
                        confidence={claim.confidence}
                      />

                      <button
                        type="button"
                        onClick={() => toggleTopic(claim.topic)}
                        aria-expanded={isExpanded}
                        className="inline-flex min-h-9 items-center gap-1.5 rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper)] px-3 py-1 font-mono text-xs font-medium text-[var(--ink)] hover:bg-[var(--paper-recessed)] print:hidden"
                      >
                        <span>
                          {isExpanded ? "Hide evidence trail" : "Show evidence trail"}
                        </span>
                        <span aria-hidden="true">
                          {isExpanded ? "−" : "+"}
                        </span>
                      </button>
                    </div>

                    {/* Evidence Trail with Drawn Connecting Line */}
                    {isExpanded ? (
                      <div className="mt-4 border-t border-[var(--rule)] pt-4">
                        <div className="relative pl-6">
                          {/* Drawn SVG Connecting Thread */}
                          <svg
                            aria-hidden="true"
                            className="absolute top-1 left-1 h-full w-4 overflow-visible"
                          >
                            <line
                              x1="4"
                              y1="0"
                              x2="4"
                              y2="88%"
                              stroke="var(--deep-green)"
                              strokeWidth="1.5"
                              strokeDasharray="3 3"
                            />
                            <circle cx="4" cy="4" r="3" fill="var(--signal-orange)" />
                          </svg>

                          <p className="font-mono text-[11px] font-semibold text-[var(--deep-green)] uppercase">
                            Evidence Trail (Sample Data)
                          </p>
                          <ul className="mt-2 space-y-2">
                            {claim.sources.map((src) => (
                              <li
                                key={src.name}
                                className="flex flex-wrap items-baseline justify-between gap-2 rounded-[2px] border border-[var(--rule)] bg-[var(--paper)] px-3 py-2 font-mono text-xs"
                              >
                                <span className="text-[var(--ink)]">
                                  {src.name}
                                </span>
                                <span className="text-[var(--ink-muted)]">
                                  {src.date}
                                  {src.distanceKm !== undefined
                                    ? ` · ${src.distanceKm} km`
                                    : ""}
                                </span>
                              </li>
                            ))}
                          </ul>

                          <p className="mt-3 font-mono text-xs text-[var(--ink-muted)]">
                            <strong className="font-semibold text-[var(--ink)]">
                              Known limit:
                            </strong>{" "}
                            {meta.limit}
                          </p>
                        </div>
                      </div>
                    ) : null}
                  </article>
                );
              })}
            </div>

            {/* Site-Visit Checklist */}
            <section
              aria-labelledby="checklist-heading"
              className="mt-8 rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper-elevated)] p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--rule)] pb-4">
                <div>
                  <p className="mono-kicker text-[var(--signal-orange)]">
                    Built from Caution, Risk &amp; Unknown items
                  </p>
                  <h2
                    id="checklist-heading"
                    className="mt-1 font-serif text-2xl font-medium text-[var(--ink)]"
                  >
                    Site-Visit Checklist ({checklistItems.length} checks)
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
                {checklistItems.map((item) => {
                  const meta = TOPIC_LABELS[item.topic];
                  return (
                    <li
                      key={item.topic}
                      className="flex items-start gap-3 border-b border-[var(--rule)] pb-3 last:border-b-0 last:pb-0"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-1 inline-block size-4 shrink-0 rounded-[2px] border border-[var(--ink)]"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-mono text-xs font-semibold text-[var(--ink)] uppercase">
                            {meta.shortLabel}
                          </span>
                          <RatingBadge rating={item.rating} />
                        </div>
                        <p className="mt-1 text-sm text-[var(--ink)]">
                          {item.visitCheck}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </section>
          </div>
        </EditorialGrid>
      </EditorialContainer>
    </div>
  );
}
