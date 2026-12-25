"use client";

import { useState } from "react";
import { IsometricScene } from "@/components/graphics/IsometricScene";

export function HeroNeighbourhood() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [peekLayer, setPeekLayer] = useState<number>(0);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      x: Number((-py * 4).toFixed(2)),
      y: Number((px * 5).toFixed(2)),
    });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0 });

  return (
    <div className="rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper-elevated)] p-3 sm:p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--rule)] pb-2.5">
        <span className="font-mono text-[11px] tracking-wider text-[var(--ink-muted)] uppercase">
          Plate 01 · {peekLayer === 0 ? "Brochure View" : "Reality Layer"}
        </span>
        <div
          className="inline-flex rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper)] p-0.5"
          role="group"
          aria-label="Hero illustration mode"
        >
          <button
            type="button"
            onClick={() => setPeekLayer(0)}
            aria-pressed={peekLayer === 0}
            className={`min-h-8 rounded-[2px] px-2.5 font-mono text-[11px] uppercase transition-colors ${
              peekLayer === 0
                ? "bg-[var(--ink)] text-[var(--paper)]"
                : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
            }`}
          >
            Brochure
          </button>
          <button
            type="button"
            onClick={() => setPeekLayer(1)}
            aria-pressed={peekLayer === 1}
            className={`min-h-8 rounded-[2px] px-2.5 font-mono text-[11px] uppercase transition-colors ${
              peekLayer === 1
                ? "bg-[var(--signal-orange)] text-[var(--paper)]"
                : "text-[var(--ink-muted)] hover:text-[var(--ink)]"
            }`}
          >
            Monsoon Peek
          </button>
        </div>
      </div>

      <div
        onPointerMove={handlePointerMove}
        onPointerLeave={resetTilt}
        style={{
          transform: `perspective(1100px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
          transition: "transform 220ms ease-out",
        }}
        className="overflow-hidden rounded-[2px] border border-[var(--rule)]"
      >
        <IsometricScene
          activeLayer={peekLayer}
          label="Hero isometric neighbourhood block with towers, school, shops, roads, storm drain, and trees."
        />
      </div>

      <p className="mt-2.5 font-mono text-[11px] text-[var(--ink-muted)]">
        Sample illustration · Move pointer to tilt · Scroll below to peel all 7
        layers
      </p>
    </div>
  );
}
