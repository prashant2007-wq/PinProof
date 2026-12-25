import { EditorialContainer, EditorialGrid } from "@/components/EditorialGrid";
import { SEVEN_QUESTIONS } from "@/data/homeContent";

export function SevenQuestionsSection() {
  return (
    <section className="border-b border-[var(--rule)] bg-[var(--paper-elevated)] py-16 md:py-24">
      <EditorialContainer>
        <EditorialGrid>
          <div className="col-span-4 md:col-span-8 lg:col-span-5">
            <p className="mono-kicker text-[var(--deep-green)]">
              02 · Seven Questions
            </p>
            <h2 className="display-section mt-3 text-[var(--ink)]">
              No single score. Seven separate questions.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[var(--ink-muted)]">
              A street with great schools can still flood every monsoon. Blending
              everything into one number hides the exact trade-off a family
              needs to see.
            </p>
          </div>

          <div className="col-span-4 md:col-span-8 lg:col-span-7">
            <div className="divide-y divide-[var(--rule-strong)] border-y border-[var(--rule-strong)]">
              {SEVEN_QUESTIONS.map((q, index) => (
                <article key={q.topic} className="py-5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="font-serif text-xl font-medium text-[var(--ink)]">
                      <span className="mr-2.5 font-mono text-xs text-[var(--ink-muted)]">
                        0{index + 1}
                      </span>
                      {q.question}
                    </h3>
                  </div>

                  <dl className="mt-3 grid grid-cols-1 gap-3 text-sm sm:grid-cols-3">
                    <div>
                      <dt className="font-mono text-[11px] tracking-wider text-[var(--red)] uppercase">
                        If you guess wrong
                      </dt>
                      <dd className="mt-1 text-[var(--ink)]">{q.ifWrong}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[11px] tracking-wider text-[var(--deep-green)] uppercase">
                        Evidence
                      </dt>
                      <dd className="mt-1 text-[var(--ink)]">{q.evidence}</dd>
                    </div>
                    <div>
                      <dt className="font-mono text-[11px] tracking-wider text-[var(--ink-muted)] uppercase">
                        Limit
                      </dt>
                      <dd className="mt-1 text-[var(--ink-muted)]">{q.limit}</dd>
                    </div>
                  </dl>
                </article>
              ))}
            </div>
          </div>
        </EditorialGrid>
      </EditorialContainer>
    </section>
  );
}
