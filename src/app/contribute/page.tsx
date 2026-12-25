import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Contribute",
  description:
    "Demo resident report form — stores nothing on a server.",
};

export default function ContributePage() {
  return (
    <PageShell
      kicker="Demo only · Route shell"
      title="Resident Ground Truth"
      summary="Share water hours, tanker use, power outages, and street waterlogging without names or flat numbers. This prototype stores nothing on a server."
      phaseNote="Phase 1 route shell. Demo-only resident form will be built in Phase 5."
    />
  );
}
