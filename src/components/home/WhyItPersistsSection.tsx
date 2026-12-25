import { EditorialContainer, EditorialGrid } from "@/components/EditorialGrid";
import { PERSISTENCE_REASONS, REAL_EXAMPLES } from "@/data/homeContent";

export function WhyItPersistsSection() {
  return (
    <section className="contour-bg border-b border-[var(--rule)] py-16 md:py-24">
      <EditorialContainer>
        <EditorialGrid>
          <div className="col-span-4 md:col-span-8 lg:col-span-12">
            <div className="flex flex-wrap items-center gap-3">
              <p className="mono-kicker text-[var(--deep-green)]">
                03 · Why This Persists
              </p>
              <span className="rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper-elevated)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--ink-muted)] uppercase">
                Our analysis
              </span>
            </div>
            <h2 className="display-section mt-3 max-w-3xl text-[var(--ink)]">
              Why families still end up guessing.
            </h2>
          </div>

          {PERSISTENCE_REASONS.map((reason) => (
            <div
              key={reason.number}
              className="col-span-4 rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper-elevated)] p-6 md:col-span-4 lg:col-span-3"
            >
              <p className="font-mono text-xs font-semibold text-[var(--signal-orange)]">
                {reason.number}
              </p>
              <h3 className="mt-2 font-serif text-xl font-medium text-[var(--ink)]">
                {reason.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                {reason.body}
              </p>
            </div>
          ))}

          <div className="col-span-4 mt-4 md:col-span-8 lg:col-span-12">
            <div className="rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper-recessed)] p-6 md:p-8">
              <p className="mono-kicker text-[var(--ink)]">
                Documented Examples · Verified Sources
              </p>
              <div className="mt-4 grid grid-cols-1 gap-6 md:grid-cols-2">
                {REAL_EXAMPLES.map((ex) => (
                  <article
                    key={ex.id}
                    className="border-l-2 border-[var(--signal-orange)] pl-4"
                  >
                    <p className="font-mono text-xs text-[var(--ink-muted)]">
                      {ex.date} · {ex.location}
                    </p>
                    <p className="mt-1.5 text-base font-medium text-[var(--ink)]">
                      {ex.claim}
                    </p>
                    <a
                      href={ex.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex min-h-8 items-center font-mono text-xs text-[var(--water-blue)] underline underline-offset-4 hover:text-[var(--ink)]"
                    >
                      Source: {ex.sourceLabel} ↗
                    </a>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </EditorialGrid>
      </EditorialContainer>
    </section>
  );
}
