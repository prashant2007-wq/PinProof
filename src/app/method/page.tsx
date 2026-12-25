import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Method",
  description:
    "Data sources, rating rules, 3-report threshold, and openly stated limits.",
};

export default function MethodPage() {
  return (
    <PageShell
      kicker="Methodology · Route shell"
      title="Sources, Rules & Limits"
      summary="How PinProof combines public datasets with resident ground truth, why fewer than 3 independent reports default to Unknown, and what our data cannot see."
      phaseNote="Phase 1 route shell. Full methodology, rating rules, and limits will be built in Phase 5."
    />
  );
}
