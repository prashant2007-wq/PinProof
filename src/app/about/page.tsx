import type { Metadata } from "next";
import Link from "next/link";
import { EditorialContainer, EditorialGrid } from "@/components/EditorialGrid";

export const metadata: Metadata = {
  title: "About",
  description:
    "Why PinProof exists, the four-stage roadmap, and how it relates to other neighbourhood tools.",
};

const ROADMAP = [
  {
    stage: "Stage 01 · Current",
    title: "Concept prototype",
    detail:
      "Static and interactive demonstration of the seven-question model, Unknown rules, and site-visit checklist using sample data.",
  },
  {
    stage: "Stage 02 · Next",
    title: "Five hand-made reports shown to 15 house-hunters",
    detail:
      "Test whether real families understand the ratings, evidence trails, and checklist—and whether ₹499 feels fair for a full report.",
  },
  {
    stage: "Stage 03",
    title: "A few societies",
    detail:
      "Collect verified, anonymous resident ground-truth logs across a small set of residential clusters to validate the 3-report rule.",
  },
  {
    stage: "Stage 04",
    title: "Wider public data",
    detail:
      "Automate ingestion of satellite flood layers, CPCB stations, UDISE+ schools, OpenStreetMap paths, and RERA filings.",
  },
];

const OTHERS_IN_SPACE = [
  {
    name: "NoBroker Locality IQ",
    offers:
      "Locality livability, connectivity, and amenity snapshots alongside rental and resale listings.",
  },
  {
    name: "Housing.com resident reviews",
    offers:
      "User-submitted ratings and pros/cons for neighbourhoods and housing societies.",
  },
  {
    name: "Square Yards Green Living Index",
    offers:
      "Project and locality environmental indicators integrated into a property marketplace.",
  },
  {
    name: "Housify",
    offers:
      "Property discovery and buyer decision support tools.",
  },
  {
    name: "Propsoch",
    offers:
      "Guided homebuying advisory and project evaluation reports.",
  },
  {
    name: "1acre flood analysis",
    offers:
      "Land and flood-contour risk overlays for buyers evaluating plots and parcels.",
  },
];

export default function AboutPage() {
  return (
    <div className="contour-bg py-10 md:py-16">
      <EditorialContainer>
        <EditorialGrid>
          <div className="col-span-4 md:col-span-8 lg:col-span-10">
            <p className="mono-kicker text-[var(--deep-green)]">
              About · Working Name &amp; Concept
            </p>
            <h1 className="display-section mt-3 text-[var(--ink)]">
              Why inspect the walls, and guess the street?
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--ink-muted)] md:text-lg">
              Families spend crores on a home. They can check tiles, fittings,
              and floor plans, yet still discover summer water tankers, road
              flooding, or missing footpaths only after moving in. PinProof is a
              concept prototype exploring how neighbourhood evidence can be made
              verifiable before a buyer commits.
            </p>
          </div>

          {/* Roadmap */}
          <div className="col-span-4 md:col-span-8 lg:col-span-12">
            <h2 className="font-serif text-2xl font-medium text-[var(--ink)]">
              Roadmap
            </h2>
            <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
              {ROADMAP.map((item) => (
                <div
                  key={item.stage}
                  className="rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper-elevated)] p-5"
                >
                  <p className="font-mono text-xs font-semibold text-[var(--signal-orange)] uppercase">
                    {item.stage}
                  </p>
                  <h3 className="mt-2 font-serif text-lg font-medium text-[var(--ink)]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Others in this space */}
          <div className="col-span-4 md:col-span-8 lg:col-span-12">
            <div className="rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper-elevated)] p-6 md:p-8">
              <p className="mono-kicker text-[var(--deep-green)]">
                Landscape
              </p>
              <h2 className="mt-2 font-serif text-2xl font-medium text-[var(--ink)]">
                Others in this space
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--ink-muted)]">
                Several platforms already help buyers evaluate localities or
                projects. PinProof&apos;s aim is to combine visible source
                provenance, honest Unknown states, and zero builder or broker
                funding.
              </p>

              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {OTHERS_IN_SPACE.map((org) => (
                  <div
                    key={org.name}
                    className="border-t border-[var(--rule)] pt-3"
                  >
                    <h3 className="font-serif text-base font-medium text-[var(--ink)]">
                      {org.name}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--ink-muted)]">
                      {org.offers}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3 border-t border-[var(--rule)] pt-5">
                <Link
                  href="/report"
                  className="inline-flex min-h-11 items-center rounded-[2px] bg-[var(--ink)] px-5 py-2.5 text-sm font-medium text-[var(--paper)] hover:bg-[var(--deep-green)]"
                >
                  Open Sample Report
                </Link>
                <Link
                  href="/method"
                  className="inline-flex min-h-11 items-center rounded-[2px] border border-[var(--rule-strong)] bg-[var(--paper)] px-5 py-2.5 text-sm font-medium text-[var(--ink)] hover:bg-[var(--paper-recessed)]"
                >
                  Read Methodology
                </Link>
              </div>
            </div>
          </div>
        </EditorialGrid>
      </EditorialContainer>
    </div>
  );
}
