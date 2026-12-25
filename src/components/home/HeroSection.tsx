import Link from "next/link";
import type { ReactNode } from "react";
import { EditorialContainer, EditorialGrid } from "@/components/EditorialGrid";

export function HeroSection({ visual }: { visual?: ReactNode }) {
  return (
    <section className="contour-bg border-b border-[var(--rule-strong)] py-12 md:py-20">
      <EditorialContainer>
        <EditorialGrid className="items-center">
          <div className="col-span-4 md:col-span-8 lg:col-span-6">
            <p className="mono-kicker text-[var(--deep-green)]">
              Concept Prototype · Neighbourhood Evidence
            </p>
            <h1 className="display-hero mt-4 text-[var(--ink)]">
              Under the Brochure.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--ink-muted)] md:text-xl">
              Know the neighbourhood before you buy the home: what is known, how
              sure we are, and what is still unknown.
            </p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--ink-muted)]">
              A family spends crores on a home. They can inspect walls, tiles,
              and fittings—but not easily what surrounds the building.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/check"
                className="inline-flex min-h-11 items-center rounded-[2px] bg-[var(--ink)] px-5 py-2.5 text-sm font-medium text-[var(--paper)] transition-colors hover:bg-[var(--deep-green)]"
              >
                Check a location
              </Link>
              <Link
                href="/report"
                className="inline-flex min-h-11 items-center rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper-elevated)] px-5 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:bg-[var(--paper-recessed)]"
              >
                Open sample report
              </Link>
              <a
                href="#peel-story"
                className="inline-flex min-h-11 items-center gap-2 rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper)] px-5 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:bg-[var(--paper-recessed)]"
              >
                <span>Peel the brochure</span>
                <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>

          <div className="col-span-4 md:col-span-8 lg:col-span-6">
            {visual ? (
              visual
            ) : (
              <div className="rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper-elevated)] p-6">
                <p className="mono-kicker text-[var(--ink-muted)]">
                  Phase 2 Static Frame · Interactive Scene in Phase 3
                </p>
                <div className="mt-4 flex aspect-[4/3] items-center justify-center border border-dashed border-[var(--rule-strong)] bg-[var(--paper)] p-6 text-center">
                  <p className="max-w-xs font-mono text-xs text-[var(--ink-muted)]">
                    Isometric &amp; 3D neighbourhood block (towers, roads,
                    drain, school, trees, and peel layers) arrives in Phase 3.
                  </p>
                </div>
              </div>
            )}
          </div>
        </EditorialGrid>
      </EditorialContainer>
    </section>
  );
}
