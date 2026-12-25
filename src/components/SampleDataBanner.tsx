export function SampleDataBanner({
  label = "Sample data",
  detail = "Concept prototype. Fictional neighbourhood values — no live reports or payments exist.",
}: {
  label?: string;
  detail?: string;
}) {
  return (
    <div
      role="note"
      aria-label="Sample data notice"
      className="border-b border-[var(--rule-strong)] bg-[var(--paper-recessed)] px-4 py-2 sm:px-6 lg:px-10"
    >
      <div className="mx-auto flex max-w-[1360px] flex-wrap items-center gap-x-3 gap-y-1 text-xs">
        <span className="inline-flex items-center gap-1.5 rounded-[2px] border border-[var(--ink)]/30 bg-[var(--paper)] px-2 py-0.5 font-mono font-semibold tracking-wider text-[var(--ink)] uppercase">
          <span
            aria-hidden="true"
            className="inline-block size-2 rounded-full bg-[var(--signal-orange)]"
          />
          {label}
        </span>
        <p className="font-mono text-[var(--ink-muted)]">{detail}</p>
      </div>
    </div>
  );
}
