import type { Metadata } from "next";
import { InteractiveReportView } from "@/components/report/InteractiveReportView";

export const metadata: Metadata = {
  title: "Sample Report",
  description:
    "Interactive sample neighbourhood report for Sample Home A, B, and C with fictional data, evidence trails, and site-visit checklist.",
};

export default function ReportPage() {
  return <InteractiveReportView />;
}
