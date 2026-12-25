"use client";

import { useEffect, useRef, useState } from "react";
import { EditorialContainer, EditorialGrid } from "@/components/EditorialGrid";
import { RatingBadge } from "@/components/RatingBadge";
import { IsometricScene } from "@/components/graphics/IsometricScene";
import { PEEL_LAYERS } from "@/data/peelLayers";

export function PeelScrollSection() {
  const [activeLayer, setActiveLayer] = useState(0);
  const stepRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-layer-index"));
            if (!Number.isNaN(idx)) {
              setActiveLayer(idx);
            }
          }
        }
      },
      {
        rootMargin: "-35% 0px -45% 0px",
        threshold: 0.1,
      },
    );

    for (const el of stepRefs.current) {
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, []);

  const current = PEEL_LAYERS[activeLayer] ?? PEEL_LAYERS[0];

  return (
    <section
      id="under-the-brochure-peel"
      className="border-b border-[var(--rule-strong)] bg-[var(--paper-recessed)] py-16 md:py-24"
    >
      <EditorialContainer>
        <EditorialGrid>
          <div className="col-span-4 md:col-span-8 lg:col-span-12">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="mono-kicker text-[var(--signal-orange)]">
                  Under the Brochure · Layer-by-Layer Peel
                </p>
                <h2 className="display-section mt-2 max-w-3xl text-[var(--ink)]">
                  One neighbourhood, seven hidden layers.
                </h2>
              </div>
              <div className="rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper-elevated)] px-3 py-2 font-mono text-xs text-[var(--ink)]">
                Layer 0{current.index} / 07 · {current.tag}
              </div>
            </div>
          </div>

          {/* Left Column: Narrative Steps */}
          <div className="col-span-4 space-y-6 md:col-span-8 lg:col-span-5 lg:space-y-10">
            {PEEL_LAYERS.map((layer, index) => {
              const isActive = activeLayer === index;
              return (
                <div
                  key={layer.id}
                  ref={(el) => {
                    stepRefs.current[index] = el;
                  }}
                  data-layer-index={index}
                  className={`rounded-[2px] border p-5 transition-colors md:p-6 ${
                    isActive
                      ? "border-[var(--ink)] bg-[var(--paper-elevated)] shadow-sm"
                      : "border-[var(--rule-strong)] bg-[var(--paper)]/75"
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveLayer(index)}
                      aria-pressed={isActive}
                      className="min-h-8 text-left font-mono text-xs font-semibold tracking-wider text-[var(--deep-green)] uppercase underline-offset-4 hover:underline"
                    >
                      {layer.kicker}
                    </button>
                    {layer.rating ? (
                      <RatingBadge rating={layer.rating} />
                    ) : (
                      <span className="font-mono text-[11px] text-[var(--ink-muted)] uppercase">
                        {layer.tag}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2 font-serif text-2xl font-medium text-[var(--ink)]">
                    {layer.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {layer.description}
                  </p>

                  {/* Mobile & Tablet Stacked Graphic (< lg) — no pinning on phones */}
                  <div className="mt-4 overflow-hidden rounded-[2px] border border-[var(--rule)] lg:hidden">
                    <IsometricScene
                      activeLayer={index}
                      label={`${layer.kicker}: ${layer.title}`}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right Column: Pinned Desktop Isometric Scene (lg+) */}
          <div className="hidden lg:col-span-7 lg:block">
            <div className="sticky top-28 rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper-elevated)] p-5">
              <div className="mb-3 flex items-center justify-between border-b border-[var(--rule)] pb-3">
                <div>
                  <p className="font-mono text-xs font-semibold text-[var(--deep-green)] uppercase">
                    {current.kicker}
                  </p>
                  <p className="font-serif text-xl font-medium text-[var(--ink)]">
                    {current.title}
                  </p>
                </div>
                {current.rating ? <RatingBadge rating={current.rating} /> : null}
              </div>

              <div className="overflow-hidden rounded-[2px] border border-[var(--rule)]">
                <IsometricScene
                  activeLayer={activeLayer}
                  label={`${current.kicker}: ${current.title}`}
                />
              </div>

              {/* Layer Stepper Dots */}
              <div
                className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--rule)] pt-3"
                role="group"
                aria-label="Select neighbourhood layer"
              >
                <div className="flex flex-wrap gap-1.5">
                  {PEEL_LAYERS.map((layer) => {
                    const selected = activeLayer === layer.index;
                    return (
                      <button
                        key={layer.id}
                        type="button"
                        onClick={() => setActiveLayer(layer.index)}
                        aria-pressed={selected}
                        className={`min-h-8 rounded-[2px] border px-2.5 font-mono text-[11px] uppercase transition-colors ${
                          selected
                            ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--paper)]"
                            : "border-[var(--rule-strong)] bg-[var(--paper)] text-[var(--ink-muted)] hover:text-[var(--ink)]"
                        }`}
                      >
                        0{layer.index}
                      </button>
                    );
                  })}
                </div>
                <span className="font-mono text-[11px] text-[var(--ink-muted)]">
                  Scroll or select a layer
                </span>
              </div>
            </div>
          </div>
        </EditorialGrid>
      </EditorialContainer>
    </section>
  );
}
