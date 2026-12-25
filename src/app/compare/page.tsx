import type { Metadata } from "next";
import Link from "next/link";
import { EditorialContainer, EditorialGrid } from "@/components/EditorialGrid";
import { RatingBadge } from "@/components/RatingBadge";
import { ConfidenceDots } from "@/components/report/ConfidenceDots";
import { MiniTopicGraphic } from "@/components/compare/MiniTopicGraphic";
import { SAMPLE_HOMES, TOPIC_LABELS } from "@/data/sampleHomes";
import type { TopicKey } from "@/types/pinproof";

export const metadata: Metadata = {
  title: "Compare Sample Homes",
  description:
    "Side-by-side comparison of Sample Home A (Lakeside Block), Sample Home B (Market Road), and Sample Home C (New Sector) across seven independent questions.",
};

const TOPICS: TopicKey[] = [
  "flood",
  "water",
  "power",
  "air",
  "schools",
  "safety",
  "future",
];

export default function ComparePage() {
  return (
    <div className="contour-bg py-10 md:py-16">
      <EditorialContainer>
        <EditorialGrid>
          <div className="col-span-4 md:col-span-8 lg:col-span-12">
            <div className="flex flex-wrap items-center gap-3">
              <p className="mono-kicker text-[var(--deep-green)]">
                Side-by-Side Comparison
              </p>
              <span className="rounded-[2px] border border-[var(--ink)]/30 bg-[var(--paper-recessed)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--ink)] uppercase">
                Sample data
              </span>
            </div>
            <div className="mt-3 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h1 className="display-section text-[var(--ink)]">
                  Three homes, compared layer by layer.
                </h1>
                <p className="mt-2 max-w-2xl text-sm text-[var(--ink-muted)] md:text-base">
                  No winner is declared. Each family weighs flood risk,
                  summer water, power, air, schools, night walkability, and
                  future construction differently.
                </p>
              </div>
              <Link
                href="/report"
                className="inline-flex min-h-11 items-center rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper-elevated)] px-4 py-2 font-mono text-xs font-medium text-[var(--ink)] uppercase hover:bg-[var(--paper-recessed)]"
              >
                Open full sample report →
              </Link>
            </div>
          </div>

          {/* Topic Rows */}
          <div className="col-span-4 space-y-6 md:col-span-8 lg:col-span-12">
            {TOPICS.map((topic, idx) => {
              const meta = TOPIC_LABELS[topic];
              return (
                <section
                  key={topic}
                  aria-labelledby={`compare-topic-${topic}`}
                  className="rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper-elevated)] p-5 md:p-6"
                >
                  <div className="border-b border-[var(--rule)] pb-3">
                    <p className="font-mono text-xs font-semibold text-[var(--deep-green)] uppercase">
                      0{idx + 1} · {meta.shortLabel}
                    </p>
                    <h2
                      id={`compare-topic-${topic}`}
                      className="mt-1 font-serif text-2xl font-medium text-[var(--ink)]"
                    >
                      {meta.question}
                    </h2>
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
                    {SAMPLE_HOMES.map((home) => {
                      const claim = home.claims.find((c) => c.topic === topic);
                      if (!claim) return null;

                      return (
                        <article
                          key={`${home.id}-${topic}`}
                          className="flex flex-col justify-between rounded-[2px] border border-[var(--rule)] bg-[var(--paper)] p-4"
                        >
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <div>
                                <h3 className="font-serif text-base font-medium text-[var(--ink)]">
                                  {home.name}
                                </h3>
                                <p className="font-mono text-[11px] text-[var(--ink-muted)]">
                                  {home.areaLabel}
                                </p>
                              </div>
                              <RatingBadge rating={claim.rating} />
                            </div>

                            <div className="mt-3 flex items-center gap-3">
                              <MiniTopicGraphic
                                topic={topic}
                                rating={claim.rating}
                              />
                              <ConfidenceDots
                                reports={claim.reports}
                                confidence={claim.confidence}
                              />
                            </div>

                            <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
                              {claim.summary}
                            </p>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                </section>
              );
            })}
          </div>
        </EditorialGrid>
      </EditorialContainer>
    </div>
  );
}
