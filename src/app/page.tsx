import Link from "next/link";
import { EditorialContainer, EditorialGrid } from "@/components/EditorialGrid";
import { RatingBadge } from "@/components/RatingBadge";

export default function HomePage() {
  return (
    <div className="contour-bg border-b border-[var(--rule)] py-12 md:py-20">
      <EditorialContainer>
        <EditorialGrid>
          <div className="col-span-4 md:col-span-8 lg:col-span-8">
            <p className="mono-kicker text-[var(--deep-green)]">
              Phase 1 · Design Tokens, Type, Layout &amp; Navigation
            </p>
            <h1 className="display-hero mt-4 text-[var(--ink)]">
              Under the Brochure.
            </h1>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--ink-muted)] md:text-xl">
              Know the neighbourhood before you buy the home: what is known, how
              sure we are, and what is still unknown.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/report"
                className="inline-flex min-h-11 items-center rounded-[2px] bg-[var(--ink)] px-5 py-2.5 text-sm font-medium text-[var(--paper)] transition-colors hover:bg-[var(--deep-green)]"
              >
                Open Sample Report
              </Link>
              <Link
                href="/compare"
                className="inline-flex min-h-11 items-center rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper-elevated)] px-5 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:bg-[var(--paper-recessed)]"
              >
                Compare Sample Homes
              </Link>
            </div>
          </div>

          <aside className="col-span-4 rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper-elevated)] p-6 md:col-span-8 lg:col-span-4">
            <p className="mono-kicker text-[var(--ink-muted)]">
              12-Column Editorial System
            </p>
            <h2 className="mt-2 font-serif text-2xl font-medium text-[var(--ink)]">
              Rating &amp; Unknown Language
            </h2>
            <p className="mt-2 text-sm text-[var(--ink-muted)]">
              Every rating pairs colour with an icon and word. Unknown uses
              diagonal hatching rather than a guess.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <RatingBadge rating="good" />
              <RatingBadge rating="caution" />
              <RatingBadge rating="risk" />
              <RatingBadge rating="unknown" />
            </div>
            <dl className="mt-6 space-y-2 border-t border-[var(--rule)] pt-4 font-mono text-xs text-[var(--ink-muted)]">
              <div className="flex justify-between gap-4">
                <dt>Display</dt>
                <dd className="text-[var(--ink)]">Fraunces</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt>Body</dt>
                <dd className="text-[var(--ink)]">Inter</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt>Data &amp; Sources</dt>
                <dd className="text-[var(--ink)]">IBM Plex Mono</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt>Grid</dt>
                <dd className="text-[var(--ink)]">4 / 8 / 12 columns</dd>
              </div>
            </dl>
          </aside>
        </EditorialGrid>
      </EditorialContainer>
    </div>
  );
}
