import type { Metadata } from "next";
import { PageShell } from "@/components/PageShell";

export const metadata: Metadata = {
  title: "Sample Report",
  description:
    "Interactive sample neighbourhood report with fictional Sample Home data.",
};

export default function ReportPage() {
  return (
    <PageShell
      kicker="Sample data · Route shell"
      title="Interactive Sample Report"
      summary="Fictional neighbourhood evidence across seven questions: flooding, summer water, power outages, air quality, schools, night walkability, and future construction."
      phaseNote="Phase 1 route shell. Interactive report, evidence thread, and confidence meter will be built in Phase 4."
    />
  );
}
