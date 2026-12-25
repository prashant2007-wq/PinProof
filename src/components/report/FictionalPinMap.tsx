import type { SampleHome } from "@/types/pinproof";

type PinCoord = {
  id: string;
  x: number;
  y: number;
  shortName: string;
  label: string;
};

const PINS: PinCoord[] = [
  { id: "home-a", x: 145, y: 175, shortName: "A", label: "Lakeside Block" },
  { id: "home-b", x: 295, y: 115, shortName: "B", label: "Market Road" },
  { id: "home-c", x: 430, y: 205, shortName: "C", label: "New Sector" },
];

export function FictionalPinMap({
  homes,
  selectedId,
  onSelect,
}: {
  homes: SampleHome[];
  selectedId: string;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper-elevated)] p-4">
      <div className="mb-2 flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] font-semibold tracking-wider text-[var(--ink-muted)] uppercase">
          Fictional Schematic Map · Sample Data
        </span>
        <span className="font-mono text-[11px] text-[var(--ink-muted)]">
          Click a pin to switch home
        </span>
      </div>

      <svg
        role="img"
        aria-label="Fictional schematic neighbourhood map showing Sample Home A, Sample Home B, and Sample Home C."
        viewBox="0 0 540 270"
        className="block h-auto w-full rounded-[2px] border border-[var(--rule)] bg-[#EFEAE0]"
      >
        {/* Topographic Contour Lines */}
        <g fill="none" stroke="#14201B" strokeOpacity="0.1" strokeWidth="1">
          <path d="M-10 55 Q 140 25, 290 60 T 550 45" />
          <path d="M-10 115 Q 160 85, 310 120 T 550 105" />
          <path d="M-10 185 Q 150 155, 300 190 T 550 175" />
          <path d="M-10 235 Q 170 205, 320 240 T 550 225" />
        </g>

        {/* Lake & Low Drain Basin near Home A */}
        <path
          d="M 42 195 Q 90 172, 132 204 Q 158 228, 118 248 Q 62 252, 42 195 Z"
          fill="#2F6FB0"
          fillOpacity="0.22"
          stroke="#2F6FB0"
          strokeWidth="1.2"
        />
        <text
          x="62"
          y="224"
          fill="#1D4E82"
          fontSize="9"
          fontFamily="monospace"
        >
          Drain / Basin
        </text>

        {/* Main Arterial Roads */}
        <path
          d="M 30 140 L 295 115 L 510 165"
          fill="none"
          stroke="#5B635F"
          strokeWidth="7"
          strokeLinecap="round"
        />
        <path
          d="M 30 140 L 295 115 L 510 165"
          fill="none"
          stroke="#F4F0E6"
          strokeWidth="1.2"
          strokeDasharray="6 6"
        />
        <path
          d="M 145 175 L 220 123"
          fill="none"
          stroke="#7A837E"
          strokeWidth="4"
        />

        {/* Announced Unapproved Metro Alignment */}
        <line
          x1="70"
          y1="42"
          x2="495"
          y2="82"
          stroke="#E8602C"
          strokeWidth="2.5"
          strokeDasharray="6 5"
        />
        <text
          x="335"
          y="55"
          fill="#B3382C"
          fontSize="9"
          fontFamily="monospace"
          fontWeight="600"
        >
          Proposed metro (unapproved)
        </text>

        {/* Pins for Sample Homes A, B, C */}
        {PINS.map((pin) => {
          const home = homes.find((h) => h.id === pin.id);
          if (!home) return null;
          const isSelected = selectedId === pin.id;

          return (
            <g
              key={pin.id}
              transform={`translate(${pin.x}, ${pin.y})`}
              onClick={() => onSelect(pin.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelect(pin.id);
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={`Select ${home.name} (${pin.label})`}
              aria-pressed={isSelected}
              className="cursor-pointer focus:outline-none"
            >
              {isSelected ? (
                <circle
                  cx="0"
                  cy="-12"
                  r="20"
                  fill="#E8602C"
                  fillOpacity="0.18"
                  stroke="#E8602C"
                  strokeWidth="1.2"
                />
              ) : null}
              <path
                d="M0,-26 C-7,-26 -12,-20.5 -12,-14 C-12,-6 0,4 0,4 C0,4 12,-6 12,-14 C12,-20.5 7,-26 0,-26 Z"
                fill={isSelected ? "#E8602C" : "#14201B"}
                stroke="#F4F0E6"
                strokeWidth="1.5"
              />
              <text
                x="0"
                y="-11"
                textAnchor="middle"
                fill="#F4F0E6"
                fontSize="10"
                fontFamily="monospace"
                fontWeight="700"
              >
                {pin.shortName}
              </text>
              <rect
                x="-44"
                y="8"
                width="88"
                height="16"
                rx="2"
                fill={isSelected ? "#14201B" : "#FAF7F0"}
                stroke="#14201B"
                strokeWidth="0.9"
              />
              <text
                x="0"
                y="19"
                textAnchor="middle"
                fill={isSelected ? "#F4F0E6" : "#14201B"}
                fontSize="8.5"
                fontFamily="monospace"
                fontWeight="600"
              >
                {pin.label}
              </text>
            </g>
          );
        })}
      </svg>

      <p className="mt-2 font-mono text-[10px] text-[var(--ink-muted)]">
        Map concept uses OpenStreetMap attribution in production; schematic
        shown here uses fictional coordinates.
      </p>
    </div>
  );
}
