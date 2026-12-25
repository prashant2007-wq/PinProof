import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "About",
  description:
    "Why PinProof exists, the problem it addresses, and the concept roadmap.",
};

export default function AboutPage() {
  return (
    <PageShell
      kicker="Concept · Route shell"
      title="About PinProof"
      summary="Why buying a home still leaves families guessing about what surrounds the flat, and how visible evidence can replace brochure optimism."
      phaseNote="Phase 1 route shell. Full story, real examples, and roadmap will be built in Phase 5."
    />
  );
}
