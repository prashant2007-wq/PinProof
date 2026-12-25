import Link from "next/link";
import { NAV_ITEMS } from "@/lib/navigation";
import { EditorialContainer, EditorialGrid } from "@/components/EditorialGrid";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-[var(--rule-strong)] bg-[var(--paper-recessed)] py-12">
      <EditorialContainer>
        <EditorialGrid>
          <div className="col-span-4 md:col-span-4 lg:col-span-6">
            <p className="font-serif text-2xl font-medium tracking-tight text-[var(--ink)]">
              PinProof
            </p>
            <p className="mt-2 max-w-md text-sm text-[var(--ink-muted)]">
              Know the neighbourhood before you buy the home: what is known, how
              sure we are, and what is still unknown.
            </p>
            <p className="mt-4 font-mono text-xs text-[var(--ink-muted)]">
              Working name · Concept prototype · No live reports or payments
              exist.
            </p>
          </div>

          <div className="col-span-4 md:col-span-4 lg:col-span-3">
            <h2 className="mono-kicker text-[var(--ink)]">Pages</h2>
            <ul className="mt-3 space-y-2 text-sm">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="inline-flex min-h-8 items-center text-[var(--ink-muted)] underline-offset-4 hover:text-[var(--ink)] hover:underline"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="col-span-4 md:col-span-8 lg:col-span-3">
            <h2 className="mono-kicker text-[var(--ink)]">Principles</h2>
            <ul className="mt-3 space-y-2 text-sm text-[var(--ink-muted)]">
              <li>Evidence before opinion.</li>
              <li>Unknown is a valid answer.</li>
              <li>No builder or broker money.</li>
              <li>No names or flat numbers in resident reports.</li>
            </ul>
          </div>
        </EditorialGrid>
      </EditorialContainer>
    </footer>
  );
}
