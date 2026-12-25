import Link from "next/link";
import { EditorialContainer, EditorialGrid } from "@/components/EditorialGrid";

export function PageShell({
  kicker,
  title,
  summary,
  phaseNote,
}: {
  kicker: string;
  title: string;
  summary: string;
  phaseNote: string;
}) {
  return (
    <section className="contour-bg py-12 md:py-16">
      <EditorialContainer>
        <EditorialGrid>
          <div className="col-span-4 md:col-span-8 lg:col-span-8">
            <p className="mono-kicker text-[var(--deep-green)]">{kicker}</p>
            <h1 className="display-section mt-3 text-[var(--ink)]">{title}</h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--ink-muted)] md:text-lg">
              {summary}
            </p>
            <div className="mt-8 rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper-elevated)] p-5">
              <p className="font-mono text-xs text-[var(--ink-muted)]">
                {phaseNote}
              </p>
              <Link
                href="/"
                className="mt-4 inline-flex min-h-10 items-center font-mono text-xs font-medium tracking-wider text-[var(--deep-green)] uppercase underline-offset-4 hover:underline"
              >
                ← Back to Home
              </Link>
            </div>
          </div>
        </EditorialGrid>
      </EditorialContainer>
    </section>
  );
}
