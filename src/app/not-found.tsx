import Link from "next/link";
import { EditorialContainer, EditorialGrid } from "@/components/EditorialGrid";
import { RatingBadge } from "@/components/RatingBadge";

export default function NotFound() {
  return (
    <section className="contour-bg py-16 md:py-24">
      <EditorialContainer>
        <EditorialGrid>
          <div className="col-span-4 md:col-span-8 lg:col-span-7">
            <RatingBadge rating="unknown" />
            <h1 className="display-section mt-4 text-[var(--ink)]">
              404 — Off the map.
            </h1>
            <p className="mt-4 max-w-xl text-base leading-relaxed text-[var(--ink-muted)]">
              This route does not exist in the PinProof prototype. Return to
              the story or inspect the fictional sample report.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/"
                className="inline-flex min-h-11 items-center rounded-[2px] bg-[var(--ink)] px-5 py-2.5 text-sm font-medium text-[var(--paper)] hover:bg-[var(--deep-green)]"
              >
                Back to Home
              </Link>
              <Link
                href="/report"
                className="inline-flex min-h-11 items-center rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper-elevated)] px-5 py-2.5 text-sm font-medium text-[var(--ink)] hover:bg-[var(--paper-recessed)]"
              >
                Open Sample Report
              </Link>
            </div>
          </div>
        </EditorialGrid>
      </EditorialContainer>
    </section>
  );
}
