import type { Metadata } from "next";
import ServiceAreasHero from "../components/service-areas-hero";
import ServiceAreasCoverageGrid from "../components/service-areas-coverage-grid";
import ServiceAreasServiceProcessRows from "../components/service-areas-service-process-rows";
import ServiceAreasConversionBand from "../components/service-areas-conversion-band";

export const metadata: Metadata = {
  title: "Residential Electrician Service Areas | Copperline",
  description:
    "Discover residential electrician service areas with Copperline Electrical Services. Offering verified quality and support in Raleigh. Call us now.",
};

export default function ServiceAreasPage() {
  return (
    <>
      <ServiceAreasHero />
      <ServiceAreasCoverageGrid />
      <ServiceAreasServiceProcessRows />
      <ServiceAreasConversionBand />
    </>
  );
}
