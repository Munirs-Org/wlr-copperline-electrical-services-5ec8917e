import type { Metadata } from "next";

import WlrTemplatesServiceAreasHero from "../../components/wlr-templates-service-areas-hero";
import WlrTemplatesServiceAreasServiceOverview from "../../components/wlr-templates-service-areas-service-overview";
import WlrTemplatesServiceAreasLocalFaq from "../../components/wlr-templates-service-areas-local-faq";
import WlrTemplatesServiceAreasEstimateCta from "../../components/wlr-templates-service-areas-estimate-cta";

export const metadata: Metadata = {
  robots: { index: false, follow: false },
  title: "Wlr Templates/Service Areas by Copperline - Center",
  description:
    "Discover wlr templates/service areas with Copperline Electrical Services. Delivering dependable quality and verified care in Raleigh. Call us now.",
};

export default function WlrTemplatesServiceAreasPage() {
  return (
    <>
      <WlrTemplatesServiceAreasHero />
      <WlrTemplatesServiceAreasServiceOverview />
      <WlrTemplatesServiceAreasLocalFaq />
      <WlrTemplatesServiceAreasEstimateCta />
    </>
  );
}