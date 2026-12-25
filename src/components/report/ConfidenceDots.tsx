import type { ConfidenceLevel } from "@/types/pinproof";

export function ConfidenceDots({
  reports,
  confidence,
}: {
  reports: number;
  confidence: ConfidenceLevel;
}) {
  const filledDots = Math.min(reports, 5);
  const label = `${reports} independent ${reports === 1 ? "report" : "reports"} · ${confidence} confidence`;

  return (
    <div className="inline-flex items-center gap-2" aria-label={label}>
      <span className="inline-flex items-center gap-1" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((idx) => (
          <span
            key={idx}
            className={`size-2 rounded-full border ${
              idx < filledDots
                ? "border-[var(--deep-green)] bg-[var(--deep-green)]"
                : "border-[var(--rule-strong)] bg-transparent"
            }`}
          />
        ))}
      </span>
      <span className="font-mono text-[11px] text-[var(--ink-muted)]">
        {reports} {reports === 1 ? "report" : "reports"} · {confidence}
      </span>
    </div>
  );
}
