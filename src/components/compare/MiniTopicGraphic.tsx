import type { Rating, TopicKey } from "@/types/pinproof";

const TONE: Record<Rating, string> = {
  good: "#1F4D3A",
  caution: "#D99A1E",
  risk: "#B3382C",
  unknown: "#5E6662",
};

export function MiniTopicGraphic({
  topic,
  rating,
}: {
  topic: TopicKey;
  rating: Rating;
}) {
  const stroke = TONE[rating];
  const isUnknown = rating === "unknown";

  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 80 32"
      className="h-8 w-20 shrink-0 rounded-[2px] border border-[var(--rule)] bg-[var(--paper)]"
    >
      {isUnknown ? (
        <g stroke="#5E6662" strokeWidth="1" opacity="0.5">
          <line x1="8" y1="26" x2="26" y2="6" />
          <line x1="22" y1="26" x2="40" y2="6" />
          <line x1="36" y1="26" x2="54" y2="6" />
          <line x1="50" y1="26" x2="68" y2="6" />
        </g>
      ) : null}

      {topic === "flood" ? (
        <g fill="none" stroke={stroke} strokeWidth="1.6">
          <path d="M6 22 Q 18 16, 30 22 T 54 22 T 74 22" />
          {rating === "risk" ? (
            <path d="M6 14 Q 18 8, 30 14 T 54 14 T 74 14" opacity="0.7" />
          ) : null}
        </g>
      ) : null}

      {topic === "water" ? (
        <g fill="none" stroke={stroke} strokeWidth="1.6">
          <rect x="12" y="8" width="20" height="16" rx="1.5" />
          <path d="M32 16 H 66" strokeDasharray={rating === "caution" ? "4 3" : undefined} />
          <circle cx="66" cy="16" r="3" fill={stroke} />
        </g>
      ) : null}

      {topic === "power" ? (
        <g>
          {[0, 1, 2, 3, 4].map((idx) => (
            <rect
              key={idx}
              x={10 + idx * 13}
              y="9"
              width="9"
              height="14"
              rx="1"
              fill={
                rating === "good"
                  ? stroke
                  : rating === "caution" && idx < 3
                    ? stroke
                    : "none"
              }
              stroke={stroke}
              strokeWidth="1.2"
            />
          ))}
        </g>
      ) : null}

      {topic === "air" ? (
        <g fill="none" stroke={stroke} strokeWidth="1.6" strokeLinecap="round">
          <line x1="10" y1="11" x2="64" y2="11" />
          <line x1="16" y1="17" x2="70" y2="17" opacity="0.75" />
          <line x1="12" y1="23" x2="54" y2="23" opacity="0.5" />
        </g>
      ) : null}

      {topic === "schools" ? (
        <g fill="none" stroke={stroke} strokeWidth="1.6">
          <circle cx="14" cy="20" r="3" fill={stroke} />
          <path d="M17 20 Q 38 8, 62 18" strokeDasharray="4 3" />
          <rect x="61" y="12" width="10" height="10" rx="1" />
        </g>
      ) : null}

      {topic === "safety" ? (
        <g>
          <line x1="20" y1="26" x2="20" y2="9" stroke={stroke} strokeWidth="1.6" />
          <circle cx="20" cy="8" r="3" fill={rating === "caution" ? stroke : "none"} stroke={stroke} />
          <line x1="56" y1="26" x2="56" y2="9" stroke={stroke} strokeWidth="1.6" />
          <circle cx="56" cy="8" r="3" fill="none" stroke={stroke} />
        </g>
      ) : null}

      {topic === "future" ? (
        <g fill="none" stroke={stroke} strokeWidth="1.8">
          <line
            x1="8"
            y1="22"
            x2="72"
            y2="10"
            strokeDasharray={rating === "caution" ? "5 4" : undefined}
          />
          <circle cx="40" cy="16" r="3" fill="#F4F0E6" stroke={stroke} />
        </g>
      ) : null}
    </svg>
  );
}
