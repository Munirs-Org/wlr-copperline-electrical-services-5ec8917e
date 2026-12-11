import type { Metadata } from "next";
import ElectricalServicesHero from "../components/electrical-services-hero";
import ElectricalServicesServiceCatalog from "../components/electrical-services-service-catalog";
import ElectricalServicesServiceAreaBand from "../components/electrical-services-service-area-band";
import ElectricalServicesRequestChecklist from "../components/electrical-services-request-checklist";
import ElectricalServicesPhotoCta from "../components/electrical-services-photo-cta";

export const metadata: Metadata = {
  title: "Residential Electrical Services Raleigh NC — Guide",
  description:
    "Discover residential electrical services raleigh nc with Copperline Electrical Services. Offering verified quality and support in Raleigh. Call today.",
};

export default function ElectricalServicesPage() {
  return (
    <>
      <ElectricalServicesHero />
      <ElectricalServicesServiceCatalog />
      <ElectricalServicesServiceAreaBand />
      <ElectricalServicesRequestChecklist />
      <ElectricalServicesPhotoCta />
    </>
  );
}
