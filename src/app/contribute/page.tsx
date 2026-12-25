import type { Metadata } from "next";
import { ContributeForm } from "@/components/contribute/ContributeForm";

export const metadata: Metadata = {
  title: "Contribute",
  description:
    "Demo-only resident ground-truth form for water hours, power cuts, and street waterlogging. Stores nothing on a server.",
};

export default function ContributePage() {
  return <ContributeForm />;
}
