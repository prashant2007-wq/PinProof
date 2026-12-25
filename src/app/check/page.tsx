import type { Metadata } from "next";
import { CheckLocationView } from "@/components/check/CheckLocationView";

export const metadata: Metadata = {
  title: "Check a location",
  description:
    "Check any location using live OpenStreetMap, elevation, rainfall, and modelled air quality data, plus a monthly and 5-year cost calculator.",
};

export default function CheckPage() {
  return <CheckLocationView />;
}
