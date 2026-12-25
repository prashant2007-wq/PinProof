import { EditorialContainer, EditorialGrid } from "@/components/EditorialGrid";
import { HOW_IT_WORKS_STEPS } from "@/data/homeContent";

export function HowItWorksSection() {
  return (
    <section className="border-b border-[var(--rule)] bg-[var(--paper-elevated)] py-16 md:py-24">
      <EditorialContainer>
        <EditorialGrid>
          <div className="col-span-4 md:col-span-8 lg:col-span-12">
            <p className="mono-kicker text-[var(--deep-green)]">
              04 · How It Works
            </p>
            <h2 className="display-section mt-3 max-w-3xl text-[var(--ink)]">
              From dropping a pin to a site-visit checklist in eight steps.
            </h2>
          </div>

          {HOW_IT_WORKS_STEPS.map((item) => (
            <div
              key={item.step}
              className="col-span-4 border-t border-[var(--rule-strong)] pt-4 md:col-span-4 lg:col-span-3"
            >
              <p className="font-mono text-xs font-semibold text-[var(--deep-green)]">
                STEP {item.step}
              </p>
              <h3 className="mt-2 font-serif text-xl font-medium text-[var(--ink)]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                {item.detail}
              </p>
            </div>
          ))}
        </EditorialGrid>
      </EditorialContainer>
    </section>
  );
}
