import type { Metadata } from "next";
import HomeHero from "./components/home-hero";
import HomeServiceCardGrid from "./components/home-service-card-grid";
import HomeCredibilityBand from "./components/home-credibility-band";
import HomeNumberedProcess from "./components/home-numbered-process";
import HomeServiceAreaBand from "./components/home-service-area-band";
import HomeEstimateFaq from "./components/home-estimate-faq";
import HomePhotoCta from "./components/home-photo-cta";

export const metadata: Metadata = {
  title: "Residential Electrician In Raleigh | Copperline HQ",
  description:
    "Discover residential electrician in raleigh with Copperline Electrical Services. Offering verified quality and support in Raleigh. Call us now.",
};

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <HomeServiceCardGrid />
      <HomeCredibilityBand />
      <HomeNumberedProcess />
      <HomeServiceAreaBand />
      <HomeEstimateFaq />
      <HomePhotoCta />
    </>
  );
}
