import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Compare Sample Homes",
  description:
    "Side-by-side comparison of fictional Sample Home A, Sample Home B, and Sample Home C.",
};

export default function ComparePage() {
  return (
    <PageShell
      kicker="Sample data · Route shell"
      title="Compare Three Homes"
      summary="Compare Sample Home A, Sample Home B, and Sample Home C side by side across each independent neighbourhood layer."
      phaseNote="Phase 1 route shell. Three-home small-multiple comparison will be built in Phase 4."
    />
  );
}
