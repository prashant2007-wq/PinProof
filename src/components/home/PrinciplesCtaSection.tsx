import Link from "next/link";
import { EditorialContainer, EditorialGrid } from "@/components/EditorialGrid";
import { PRINCIPLES } from "@/data/homeContent";

export function PrinciplesCtaSection() {
  return (
    <section className="contour-bg py-16 md:py-24">
      <EditorialContainer>
        <EditorialGrid>
          <div className="col-span-4 md:col-span-8 lg:col-span-7">
            <p className="mono-kicker text-[var(--deep-green)]">
              06 · Principles &amp; Prototype Scope
            </p>
            <h2 className="display-section mt-3 text-[var(--ink)]">
              Built for buyers, never funded by builders.
            </h2>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {PRINCIPLES.map((item) => (
                <div
                  key={item.title}
                  className="border-t border-[var(--rule-strong)] pt-4"
                >
                  <h3 className="font-serif text-lg font-medium text-[var(--ink)]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="col-span-4 md:col-span-8 lg:col-span-5">
            <div className="rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper-elevated)] p-6 md:p-8">
              <p className="mono-kicker text-[var(--signal-orange)]">
                Planned, untested business model
              </p>
              <h3 className="mt-2 font-serif text-2xl font-medium text-[var(--ink)]">
                Free summary, full report around ₹499
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)]">
                To be tested with real homebuyers. This site is a concept
                prototype: no payments, live reports, or accounts exist yet.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/report"
                  className="inline-flex min-h-11 items-center rounded-[2px] bg-[var(--ink)] px-5 py-2.5 text-sm font-medium text-[var(--paper)] transition-colors hover:bg-[var(--deep-green)]"
                >
                  Inspect Sample Report
                </Link>
                <Link
                  href="/compare"
                  className="inline-flex min-h-11 items-center rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper)] px-5 py-2.5 text-sm font-medium text-[var(--ink)] transition-colors hover:bg-[var(--paper-recessed)]"
                >
                  Compare 3 Homes
                </Link>
              </div>
            </div>
          </div>
        </EditorialGrid>
      </EditorialContainer>
    </section>
  );
}
