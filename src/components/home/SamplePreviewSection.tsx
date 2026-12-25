import Link from "next/link";
import { EditorialContainer, EditorialGrid } from "@/components/EditorialGrid";
import { RatingBadge } from "@/components/RatingBadge";
import { SAMPLE_PREVIEW_CARDS } from "@/data/homeContent";

export function SamplePreviewSection() {
  return (
    <section className="border-b border-[var(--rule)] bg-[var(--paper)] py-16 md:py-24">
      <EditorialContainer>
        <EditorialGrid>
          <div className="col-span-4 md:col-span-8 lg:col-span-12">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <p className="mono-kicker text-[var(--deep-green)]">
                    05 · Sample Report Preview
                  </p>
                  <span className="rounded-[2px] border border-[var(--ink)]/30 bg-[var(--paper-recessed)] px-2 py-0.5 font-mono text-[11px] font-semibold text-[var(--ink)] uppercase">
                    Sample data
                  </span>
                </div>
                <h2 className="display-section mt-3 text-[var(--ink)]">
                  Four ratings, side by side.
                </h2>
              </div>
              <Link
                href="/report"
                className="inline-flex min-h-11 items-center rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper-elevated)] px-4 py-2 text-sm font-medium text-[var(--ink)] transition-colors hover:bg-[var(--paper-recessed)]"
              >
                Explore full sample report →
              </Link>
            </div>
          </div>

          {SAMPLE_PREVIEW_CARDS.map((card) => (
            <article
              key={card.topic}
              className="col-span-4 flex flex-col justify-between rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper-elevated)] p-6 md:col-span-4 lg:col-span-3"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] text-[var(--ink-muted)] uppercase">
                    {card.home}
                  </span>
                  <RatingBadge rating={card.rating} />
                </div>
                <h3 className="mt-4 font-serif text-xl font-medium text-[var(--ink)]">
                  {card.topic}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                  {card.summary}
                </p>
              </div>
              <p className="mt-5 border-t border-[var(--rule)] pt-3 font-mono text-xs text-[var(--ink-muted)]">
                {card.meta}
              </p>
            </article>
          ))}
        </EditorialGrid>
      </EditorialContainer>
    </section>
  );
}
