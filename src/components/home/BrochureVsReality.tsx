import { EditorialContainer, EditorialGrid } from "@/components/EditorialGrid";
import { BROCHURE_CLAIMS, SEVEN_QUESTIONS } from "@/data/homeContent";

export function BrochureVsReality() {
  return (
    <section
      id="peel-story"
      className="border-b border-[var(--rule)] bg-[var(--paper)] py-16 md:py-24"
    >
      <EditorialContainer>
        <EditorialGrid>
          <div className="col-span-4 md:col-span-8 lg:col-span-12">
            <p className="mono-kicker text-[var(--deep-green)]">
              01 · Contrast
            </p>
            <h2 className="display-section mt-3 max-w-3xl text-[var(--ink)]">
              What the brochure shows, and what it can leave out.
            </h2>
          </div>

          <div className="col-span-4 rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper-elevated)] p-6 md:col-span-4 lg:col-span-6 md:p-8">
            <p className="mono-kicker text-[var(--deep-green)]">
              What the brochure shows
            </p>
            <h3 className="mt-2 font-serif text-2xl font-medium text-[var(--ink)]">
              Everything inside the compound gate
            </h3>
            <ul className="mt-6 space-y-4">
              {BROCHURE_CLAIMS.map((claim) => (
                <li
                  key={claim}
                  className="flex items-start gap-3 border-b border-[var(--rule)] pb-3 text-base text-[var(--ink)] last:border-b-0 last:pb-0"
                >
                  <span
                    aria-hidden="true"
                    className="mt-1 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-[var(--good-bg)] font-mono text-xs text-[var(--deep-green)]"
                  >
                    +
                  </span>
                  <span>{claim}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="unknown-hatch col-span-4 rounded-[2px] border border-[var(--rule-strong)] p-6 md:col-span-4 lg:col-span-6 md:p-8">
            <p className="mono-kicker text-[var(--signal-orange)]">
              What it can leave out
            </p>
            <h3 className="mt-2 font-serif text-2xl font-medium text-[var(--ink)]">
              Seven questions about the street outside
            </h3>
            <ol className="mt-6 space-y-3">
              {SEVEN_QUESTIONS.map((item, idx) => (
                <li
                  key={item.topic}
                  className="flex items-baseline gap-3 border-b border-[var(--rule)] pb-2.5 text-base text-[var(--ink)] last:border-b-0 last:pb-0"
                >
                  <span className="font-mono text-xs font-semibold text-[var(--ink-muted)]">
                    0{idx + 1}
                  </span>
                  <span className="font-medium">{item.question}</span>
                </li>
              ))}
            </ol>
          </div>
        </EditorialGrid>
      </EditorialContainer>
    </section>
  );
}
