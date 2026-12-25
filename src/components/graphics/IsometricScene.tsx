import type { CSSProperties } from "react";

type IsometricSceneProps = {
  activeLayer: number;
  className?: string;
  label?: string;
};

/**
 * Original architectural isometric neighbourhood SVG.
 * Uses a consistent 2:1 isometric grid on a 640x460 viewBox.
 * Layers 0..7 cross-fade smoothly via CSS opacity transitions.
 */
export function IsometricScene({
  activeLayer,
  className = "",
  label = "Isometric neighbourhood illustration showing buildings, roads, storm drain, school, trees, and layered risks.",
}: IsometricSceneProps) {
  const isRain = activeLayer === 1;
  const isTanker = activeLayer === 2;
  const isOutage = activeLayer === 3;
  const isHaze = activeLayer === 4;
  const isSchoolRoute = activeLayer === 5;
  const isNight = activeLayer === 6;
  const isMetro = activeLayer === 7;

  const skyFill = isNight
    ? "#182420"
    : isOutage
      ? "#323F3A"
      : isRain
        ? "#D9E2E6"
        : isHaze
          ? "#E6DFCE"
          : "#F7F3E8";

  const layerStyle = (visible: boolean): CSSProperties => ({
    opacity: visible ? 1 : 0,
    transition: "opacity 450ms ease",
  });

  return (
    <svg
      role="img"
      aria-label={label}
      viewBox="0 0 640 460"
      className={`block h-auto w-full select-none ${className}`}
    >
      <defs>
        <linearGradient id="pp-flood-grad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2F6FB0" stopOpacity="0.62" />
          <stop offset="100%" stopColor="#1D4E82" stopOpacity="0.78" />
        </linearGradient>
        <radialGradient id="pp-lamp-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F5C451" stopOpacity="0.65" />
          <stop offset="65%" stopColor="#D99A1E" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#D99A1E" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="pp-haze-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#C8B99B" stopOpacity="0" />
          <stop offset="30%" stopColor="#C8B99B" stopOpacity="0.52" />
          <stop offset="70%" stopColor="#B8A889" stopOpacity="0.58" />
          <stop offset="100%" stopColor="#C8B99B" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Sky Backdrop */}
      <rect
        x="0"
        y="0"
        width="640"
        height="460"
        rx="2"
        fill={skyFill}
        style={{ transition: "fill 500ms ease" }}
      />

      {/* Sun / Moon Disc */}
      <circle
        cx="536"
        cy="68"
        r={isHaze ? 22 : 26}
        fill={isNight ? "#E5E2D6" : isHaze ? "#D9B87A" : "#E8602C"}
        opacity={isRain ? 0.18 : isOutage ? 0.25 : isHaze ? 0.45 : 0.85}
        style={{ transition: "all 500ms ease" }}
      />

      {/* Subtle Map Grid Coordinates in Background */}
      <g opacity={isNight ? 0.15 : 0.25} stroke="#14201B" strokeWidth="0.6">
        <line x1="28" y1="40" x2="612" y2="40" strokeDasharray="2 6" />
        <line x1="28" y1="100" x2="612" y2="100" strokeDasharray="2 6" />
      </g>

      {/* Isometric Earth Cutaway Depth (Soil Edges) */}
      {/* Left Soil Wall */}
      <polygon
        points="56,268 320,400 320,432 56,300"
        fill="#5D4A3A"
        stroke="#14201B"
        strokeWidth="1.2"
      />
      {/* Soil Strata Detail (Left) */}
      <polyline
        points="56,282 320,414"
        fill="none"
        stroke="#3E3025"
        strokeWidth="1"
        strokeDasharray="6 4"
      />
      {/* Right Soil Wall */}
      <polygon
        points="320,400 584,268 584,300 320,432"
        fill="#443528"
        stroke="#14201B"
        strokeWidth="1.2"
      />
      {/* Storm Drain Culvert Pipe Cutout in Right Soil Wall */}
      <ellipse
        cx="404"
        cy="374"
        rx="9"
        ry="11"
        fill={isRain ? "#2F6FB0" : "#1C2421"}
        stroke="#14201B"
        strokeWidth="1.2"
      />

      {/* Isometric Ground Plane */}
      <polygon
        points="320,136 584,268 320,400 56,268"
        fill="#DDE4D2"
        stroke="#14201B"
        strokeWidth="1.4"
      />

      {/* Landscaped Compound Lawn */}
      <polygon
        points="210,192 340,257 224,315 94,250"
        fill="#C6D6B8"
        stroke="#1F4D3A"
        strokeOpacity="0.3"
        strokeWidth="1"
      />

      {/* Main Avenue (SW to NE) */}
      <polygon
        points="116,298 436,138 476,158 156,318"
        fill="#525A56"
        stroke="#14201B"
        strokeWidth="1"
      />
      {/* Main Avenue Dashed Centerline */}
      <line
        x1="140"
        y1="306"
        x2="452"
        y2="150"
        stroke="#F4F0E6"
        strokeWidth="1.5"
        strokeDasharray="7 6"
        opacity="0.75"
      />

      {/* Cross Street (NW to SE) */}
      <polygon
        points="210,206 490,346 456,363 176,223"
        fill="#5B635F"
        stroke="#14201B"
        strokeWidth="1"
      />
      <line
        x1="200"
        y1="218"
        x2="466"
        y2="351"
        stroke="#F4F0E6"
        strokeWidth="1.3"
        strokeDasharray="6 6"
        opacity="0.65"
      />

      {/* Storm Drain Grate on Low Road */}
      <g transform="translate(384, 306)">
        <polygon
          points="0,-6 14,1 0,8 -14,1"
          fill="#242E2A"
          stroke="#14201B"
          strokeWidth="1"
        />
        <line x1="-8" y1="0" x2="6" y2="-3" stroke="#7A8580" strokeWidth="1" />
        <line x1="-4" y1="3" x2="10" y2="0" stroke="#7A8580" strokeWidth="1" />
      </g>

      {/* Layer 1: Floodwater on Low Road & Drain Overflow */}
      <g style={layerStyle(isRain)}>
        <polygon
          points="250,248 470,336 420,362 210,268"
          fill="url(#pp-flood-grad)"
          stroke="#2F6FB0"
          strokeWidth="1.2"
        />
        <ellipse
          cx="355"
          cy="308"
          rx="42"
          ry="16"
          fill="none"
          stroke="#DCEAF7"
          strokeWidth="1"
          opacity="0.75"
        />
        <ellipse
          cx="392"
          cy="322"
          rx="22"
          ry="9"
          fill="none"
          stroke="#DCEAF7"
          strokeWidth="1"
          opacity="0.65"
        />
      </g>

      {/* Soft Isometric Building Shadows */}
      <g fill="#14201B" opacity="0.14">
        <polygon points="150,224 218,190 250,206 182,240" />
        <polygon points="222,254 282,224 308,237 248,267" />
        <polygon points="116,262 164,238 188,250 140,274" />
        <polygon points="412,246 496,204 524,218 440,260" />
      </g>

      {/* TOWER A (Tallest, 9 stories, back-left) */}
      <g id="tower-a">
        {/* Left face */}
        <polygon
          points="152,102 194,123 194,242 152,221"
          fill="#EAE4D3"
          stroke="#14201B"
          strokeWidth="1.2"
        />
        {/* Right face */}
        <polygon
          points="194,123 236,102 236,221 194,242"
          fill="#CFC7B2"
          stroke="#14201B"
          strokeWidth="1.2"
        />
        {/* Roof */}
        <polygon
          points="194,81 236,102 194,123 152,102"
          fill="#F6F2E7"
          stroke="#14201B"
          strokeWidth="1.2"
        />
        {/* Rooftop Water Tank */}
        <polygon
          points="186,88 202,96 202,84 186,76"
          fill="#7C98B3"
          stroke="#14201B"
          strokeWidth="1"
        />
        <polygon
          points="202,96 214,90 214,78 202,84"
          fill="#5B7894"
          stroke="#14201B"
          strokeWidth="1"
        />
        <polygon
          points="198,70 214,78 202,84 186,76"
          fill="#9EB7CE"
          stroke="#14201B"
          strokeWidth="1"
        />
        {/* Windows Left Face (3 cols x 5 rows) */}
        {[0, 1, 2, 3, 4].map((row) =>
          [0, 1, 2].map((col) => {
            const x = 158 + col * 11;
            const y = 114 + row * 21 + col * 5.5;
            const isLitBackup = isOutage && row === 2 && col === 1;
            const fill = isOutage
              ? isLitBackup
                ? "#D99A1E"
                : "#1F2A26"
              : isNight
                ? row % 2 === 0
                  ? "#E6B84C"
                  : "#23302B"
                : "#527B8E";
            return (
              <polygon
                key={`ta-l-${row}-${col}`}
                points={`${x},${y} ${x + 7},${y + 3.5} ${x + 7},${y + 13} ${x},${y + 9.5}`}
                fill={fill}
                stroke="#14201B"
                strokeWidth="0.6"
              />
            );
          }),
        )}
        {/* Balconies Right Face */}
        {[1, 2, 3, 4].map((row) => {
          const y = 122 + row * 21;
          return (
            <polygon
              key={`ta-b-${row}`}
              points={`201,${y} 229,${y - 14} 233,${y - 12} 205,${y + 2}`}
              fill="#F4F0E6"
              stroke="#14201B"
              strokeWidth="0.8"
            />
          );
        })}
      </g>

      {/* TOWER B (Medium, 6 stories, center-left) */}
      <g id="tower-b">
        <polygon
          points="224,158 264,178 264,268 224,248"
          fill="#EAE4D3"
          stroke="#14201B"
          strokeWidth="1.2"
        />
        <polygon
          points="264,178 302,159 302,249 264,268"
          fill="#CFC7B2"
          stroke="#14201B"
          strokeWidth="1.2"
        />
        <polygon
          points="262,139 302,159 264,178 224,158"
          fill="#F6F2E7"
          stroke="#14201B"
          strokeWidth="1.2"
        />
        {/* Rooftop Tank */}
        <polygon
          points="254,146 268,153 268,142 254,135"
          fill="#7C98B3"
          stroke="#14201B"
          strokeWidth="1"
        />
        <polygon
          points="268,153 279,147 279,136 268,142"
          fill="#5B7894"
          stroke="#14201B"
          strokeWidth="1"
        />
        <polygon
          points="265,129 279,136 268,142 254,135"
          fill="#9EB7CE"
          stroke="#14201B"
          strokeWidth="1"
        />
        {/* Windows */}
        {[0, 1, 2, 3].map((row) =>
          [0, 1, 2].map((col) => {
            const x = 230 + col * 10.5;
            const y = 170 + row * 19 + col * 5.2;
            const isLitBackup = isOutage && row === 1 && col === 0;
            const fill = isOutage
              ? isLitBackup
                ? "#D99A1E"
                : "#1F2A26"
              : isNight
                ? col === 1
                  ? "#E6B84C"
                  : "#23302B"
                : "#527B8E";
            return (
              <polygon
                key={`tb-l-${row}-${col}`}
                points={`${x},${y} ${x + 6.5},${y + 3.2} ${x + 6.5},${y + 11.5} ${x},${y + 8.3}`}
                fill={fill}
                stroke="#14201B"
                strokeWidth="0.6"
              />
            );
          }),
        )}
      </g>

      {/* TOWER C (Low, 4 stories, front-left) */}
      <g id="tower-c">
        <polygon
          points="116,198 150,215 150,275 116,258"
          fill="#EAE4D3"
          stroke="#14201B"
          strokeWidth="1.2"
        />
        <polygon
          points="150,215 184,198 184,258 150,275"
          fill="#CFC7B2"
          stroke="#14201B"
          strokeWidth="1.2"
        />
        <polygon
          points="150,181 184,198 150,215 116,198"
          fill="#F6F2E7"
          stroke="#14201B"
          strokeWidth="1.2"
        />
        {/* Rooftop Tank */}
        <polygon
          points="144,187 156,193 156,184 144,178"
          fill="#7C98B3"
          stroke="#14201B"
          strokeWidth="1"
        />
        <polygon
          points="156,193 166,188 166,179 156,184"
          fill="#5B7894"
          stroke="#14201B"
          strokeWidth="1"
        />
        <polygon
          points="154,173 166,179 156,184 144,178"
          fill="#9EB7CE"
          stroke="#14201B"
          strokeWidth="1"
        />
        {/* Windows */}
        {[0, 1].map((row) =>
          [0, 1].map((col) => {
            const x = 123 + col * 12;
            const y = 211 + row * 21 + col * 6;
            const fill = isOutage
              ? "#1F2A26"
              : isNight
                ? row === 0
                  ? "#E6B84C"
                  : "#23302B"
                : "#527B8E";
            return (
              <polygon
                key={`tc-l-${row}-${col}`}
                points={`${x},${y} ${x + 8},${y + 4} ${x + 8},${y + 13} ${x},${y + 9}`}
                fill={fill}
                stroke="#14201B"
                strokeWidth="0.6"
              />
            );
          }),
        )}
      </g>

      {/* Small Neighbourhood Shops */}
      <g id="shops">
        <polygon
          points="296,266 332,284 332,308 296,290"
          fill="#E5DEC9"
          stroke="#14201B"
          strokeWidth="1"
        />
        <polygon
          points="332,284 358,271 358,295 332,308"
          fill="#C7BFA8"
          stroke="#14201B"
          strokeWidth="1"
        />
        <polygon
          points="322,253 358,271 332,284 296,266"
          fill="#EFE9D8"
          stroke="#14201B"
          strokeWidth="1"
        />
        {/* Awning */}
        <polygon
          points="298,277 330,293 324,298 292,282"
          fill="#E8602C"
          stroke="#14201B"
          strokeWidth="0.8"
        />
      </g>

      {/* SCHOOL WITH FLAG (Right Wing) */}
      <g id="school">
        {/* Courtyard */}
        <polygon
          points="414,228 504,273 454,298 364,253"
          fill="#D4DFC7"
          stroke="#1F4D3A"
          strokeOpacity="0.35"
          strokeWidth="1"
        />
        {/* Main School Building */}
        <polygon
          points="412,196 468,224 468,256 412,228"
          fill="#F2ECE0"
          stroke="#14201B"
          strokeWidth="1.2"
        />
        <polygon
          points="468,224 504,206 504,238 468,256"
          fill="#D2C9B5"
          stroke="#14201B"
          strokeWidth="1.2"
        />
        <polygon
          points="448,178 504,206 468,224 412,196"
          fill="#C85D3B"
          stroke="#14201B"
          strokeWidth="1.2"
        />
        {/* School Flagpole & Flag */}
        <line
          x1="448"
          y1="212"
          x2="448"
          y2="164"
          stroke="#14201B"
          strokeWidth="1.4"
        />
        <polygon
          points="448,165 466,171 448,177"
          fill="#E8602C"
          stroke="#14201B"
          strokeWidth="0.8"
        />
      </g>

      {/* Trees */}
      {[
        [104, 240],
        [204, 272],
        [366, 200],
        [494, 246],
        [324, 174],
      ].map(([tx, ty], i) => (
        <g key={`tree-${i}`} transform={`translate(${tx}, ${ty})`}>
          <line x1="0" y1="0" x2="0" y2="-10" stroke="#4D3D2D" strokeWidth="2.2" />
          <circle
            cx="0"
            cy="-16"
            r="10"
            fill={isHaze ? "#6D7C6B" : "#2E6A4F"}
            stroke="#14201B"
            strokeWidth="1"
          />
          <circle
            cx="-4"
            cy="-18"
            r="6"
            fill={isHaze ? "#7E8C7B" : "#3E7F61"}
          />
        </g>
      ))}

      {/* Cars on Road */}
      <g id="car-1" transform="translate(274, 212)">
        <polygon
          points="0,0 16,-8 24,-4 8,4"
          fill="#D99A1E"
          stroke="#14201B"
          strokeWidth="0.9"
        />
        <polygon
          points="4,-3 12,-7 16,-5 8,-1"
          fill="#F4F0E6"
          stroke="#14201B"
          strokeWidth="0.6"
        />
      </g>
      <g id="car-2" transform="translate(364, 300)">
        <polygon
          points="0,0 16,8 22,5 6,-3"
          fill="#E8602C"
          stroke="#14201B"
          strokeWidth="0.9"
        />
      </g>

      {/* Pedestrians */}
      {[
        [212, 294],
        [346, 232],
        [424, 260],
      ].map(([px, py], i) => (
        <g key={`person-${i}`} transform={`translate(${px}, ${py})`}>
          <circle cx="0" cy="-8" r="2.1" fill="#14201B" />
          <line x1="0" y1="-6" x2="0" y2="0" stroke="#14201B" strokeWidth="1.6" />
        </g>
      ))}

      {/* Street Lamps */}
      {[
        { x: 186, y: 274, working: true },
        { x: 268, y: 232, working: false },
        { x: 350, y: 192, working: true },
        { x: 392, y: 294, working: false },
      ].map((lamp, idx) => (
        <g key={`lamp-${idx}`} transform={`translate(${lamp.x}, ${lamp.y})`}>
          {isNight && lamp.working ? (
            <ellipse cx="0" cy="2" rx="34" ry="18" fill="url(#pp-lamp-glow)" />
          ) : null}
          <line x1="0" y1="0" x2="0" y2="-22" stroke="#14201B" strokeWidth="1.4" />
          <circle
            cx="0"
            cy="-23"
            r="2.6"
            fill={isNight ? (lamp.working ? "#F5C451" : "#3A4440") : "#EAE4D3"}
            stroke="#14201B"
            strokeWidth="0.8"
          />
        </g>
      ))}

      {/* Layer 2: Water Tanker & Dashed Supply Pipes */}
      <g style={layerStyle(isTanker)}>
        {/* Tanker Truck */}
        <g transform="translate(214, 240)">
          <polygon
            points="0,0 28,-14 40,-8 12,6"
            fill="#F4F0E6"
            stroke="#14201B"
            strokeWidth="1.1"
          />
          <polygon
            points="0,-10 26,-23 36,-18 10,-5"
            fill="#2F6FB0"
            stroke="#14201B"
            strokeWidth="1.1"
          />
          <polygon
            points="28,-14 38,-19 44,-16 34,-11"
            fill="#E8602C"
            stroke="#14201B"
            strokeWidth="1"
          />
        </g>
        {/* Dashed Supply Pipes to Rooftop Tanks */}
        <path
          d="M 224 236 L 200 226 L 200 94"
          fill="none"
          stroke="#2F6FB0"
          strokeWidth="2.2"
          strokeDasharray="5 4"
        />
        <path
          d="M 234 232 L 266 218 L 266 152"
          fill="none"
          stroke="#2F6FB0"
          strokeWidth="2.2"
          strokeDasharray="5 4"
        />
        <path
          d="M 218 244 L 154 250 L 154 192"
          fill="none"
          stroke="#2F6FB0"
          strokeWidth="2.2"
          strokeDasharray="5 4"
        />
      </g>

      {/* Layer 4: Drifting Air Haze Bands */}
      <g style={layerStyle(isHaze)}>
        <rect x="40" y="96" width="560" height="36" fill="url(#pp-haze-grad)" />
        <rect x="80" y="152" width="500" height="44" fill="url(#pp-haze-grad)" />
        <rect x="60" y="218" width="520" height="38" fill="url(#pp-haze-grad)" />
      </g>

      {/* Layer 5: Walking Routes from Towers to School */}
      <g style={layerStyle(isSchoolRoute)}>
        <path
          d="M 194 244 L 264 268 L 352 240 L 428 248"
          fill="none"
          stroke="#1F4D3A"
          strokeWidth="3"
          strokeDasharray="7 5"
          strokeLinecap="round"
        />
        <circle cx="194" cy="244" r="4.5" fill="#1F4D3A" stroke="#F4F0E6" strokeWidth="1.5" />
        <circle cx="428" cy="248" r="4.5" fill="#E8602C" stroke="#F4F0E6" strokeWidth="1.5" />
        <g transform="translate(278, 224)">
          <rect
            x="0"
            y="0"
            width="118"
            height="22"
            rx="2"
            fill="#F4F0E6"
            stroke="#1F4D3A"
            strokeWidth="1.2"
          />
          <text
            x="8"
            y="14"
            fill="#14201B"
            fontSize="10"
            fontFamily="monospace"
            fontWeight="600"
          >
            650 m · 8 min walk
          </text>
        </g>
      </g>

      {/* Layer 6: Night Darkness Tint */}
      <g style={layerStyle(isNight)} pointerEvents="none">
        <polygon
          points="320,136 584,268 320,400 56,268"
          fill="#0E1714"
          opacity="0.34"
        />
      </g>

      {/* Layer 7: Dashed Metro Line — "Announced, not approved" */}
      <g style={layerStyle(isMetro)}>
        {/* Support Pillars */}
        {[
          [320, 128],
          [416, 80],
          [512, 32],
        ].map(([mx, my], idx) => (
          <line
            key={`pillar-${idx}`}
            x1={mx}
            y1={my}
            x2={mx}
            y2={my + 66}
            stroke="#E8602C"
            strokeWidth="2.2"
            strokeDasharray="4 4"
          />
        ))}
        {/* Elevated Viaduct Alignment */}
        <line
          x1="230"
          y1="173"
          x2="576"
          y2="0"
          stroke="#E8602C"
          strokeWidth="4"
          strokeDasharray="9 6"
        />
        {/* Proposed Station Marker */}
        <polygon
          points="396,74 436,54 446,59 406,79"
          fill="#F4F0E6"
          stroke="#E8602C"
          strokeWidth="1.8"
          strokeDasharray="4 3"
        />
        {/* Editorial Callout */}
        <g transform="translate(342, 24)">
          <rect
            x="0"
            y="0"
            width="172"
            height="24"
            rx="2"
            fill="#14201B"
            stroke="#E8602C"
            strokeWidth="1.2"
          />
          <text
            x="10"
            y="15"
            fill="#F4F0E6"
            fontSize="10"
            fontFamily="monospace"
            fontWeight="600"
          >
            ANNOUNCED, NOT APPROVED
          </text>
        </g>
      </g>

      {/* Rain Streaks Overlay */}
      <g style={layerStyle(isRain)} stroke="#2F6FB0" strokeWidth="1.2" opacity="0.55">
        {[
          [110, 48],
          [160, 74],
          [210, 38],
          [270, 82],
          [330, 52],
          [390, 88],
          [450, 44],
          [510, 92],
          [140, 128],
          [250, 148],
          [360, 134],
          [470, 140],
        ].map(([rx, ry], idx) => (
          <line
            key={`rain-${idx}`}
            x1={rx}
            y1={ry}
            x2={rx - 10}
            y2={ry + 28}
          />
        ))}
      </g>
    </svg>
  );
}
