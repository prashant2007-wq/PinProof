import type { Rating } from "@/types/pinproof";

type RatingConfig = {
  label: string;
  containerClass: string;
  symbol: "check" | "triangle" | "alert" | "unknown";
};

const RATING_MAP: Record<Rating, RatingConfig> = {
  good: {
    label: "Good",
    containerClass:
      "bg-[var(--good-bg)] text-[var(--good-fg)] border-[var(--deep-green)]/30",
    symbol: "check",
  },
  caution: {
    label: "Caution",
    containerClass:
      "bg-[var(--caution-bg)] text-[var(--caution-fg)] border-[var(--amber)]/45",
    symbol: "triangle",
  },
  risk: {
    label: "Risk",
    containerClass:
      "bg-[var(--risk-bg)] text-[var(--risk-fg)] border-[var(--red)]/40",
    symbol: "alert",
  },
  unknown: {
    label: "Unknown",
    containerClass:
      "unknown-hatch text-[var(--unknown-fg)] border-[var(--unknown-grey)]/45",
    symbol: "unknown",
  },
};

function RatingIcon({ symbol }: { symbol: RatingConfig["symbol"] }) {
  switch (symbol) {
    case "check":
      return (
        <svg
          aria-hidden="true"
          className="size-3.5 shrink-0"
          viewBox="0 0 16 16"
          fill="none"
        >
          <circle cx="8" cy="8" r="6.5" stroke="currentColor" strokeWidth="1.5" />
          <path
            d="M5.2 8.2L7.1 10.1L10.8 6.2"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "triangle":
      return (
        <svg
          aria-hidden="true"
          className="size-3.5 shrink-0"
          viewBox="0 0 16 16"
          fill="none"
        >
          <path
            d="M8 2.4L14 13H2L8 2.4Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M8 6.5V9.3"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="8" cy="11.2" r="0.8" fill="currentColor" />
        </svg>
      );
    case "alert":
      return (
        <svg
          aria-hidden="true"
          className="size-3.5 shrink-0"
          viewBox="0 0 16 16"
          fill="none"
        >
          <rect
            x="2.2"
            y="2.2"
            width="11.6"
            height="11.6"
            rx="2"
            stroke="currentColor"
            strokeWidth="1.5"
          />
          <path
            d="M5.6 5.6L10.4 10.4M10.4 5.6L5.6 10.4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "unknown":
      return (
        <svg
          aria-hidden="true"
          className="size-3.5 shrink-0"
          viewBox="0 0 16 16"
          fill="none"
        >
          <circle
            cx="8"
            cy="8"
            r="6.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeDasharray="2.5 2"
          />
          <path
            d="M6.4 6.2C6.4 5.3 7.1 4.7 8 4.7C8.9 4.7 9.6 5.3 9.6 6.1C9.6 6.8 9 7.2 8.3 7.6C7.9 7.8 7.8 8.1 7.8 8.7"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <circle cx="8" cy="11.1" r="0.85" fill="currentColor" />
        </svg>
      );
  }
}

export function RatingBadge({
  rating,
  className = "",
}: {
  rating: Rating;
  className?: string;
}) {
  const config = RATING_MAP[rating];

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-[2px] border px-2.5 py-1 font-mono text-xs font-medium tracking-wide uppercase ${config.containerClass} ${className}`}
    >
      <RatingIcon symbol={config.symbol} />
      <span>{config.label}</span>
    </span>
  );
}
