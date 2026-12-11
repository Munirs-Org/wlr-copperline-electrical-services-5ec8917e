import type { Metadata } from "next";
import AboutHero from "../components/about-hero";
import AboutStoryAndServices from "../components/about-story-and-services";
import AboutLicensedWorkBand from "../components/about-licensed-work-band";
import AboutCommunityList from "../components/about-community-list";
import AboutCta from "../components/about-cta";

export const metadata: Metadata = {
  title: "About Copperline Electrical Services by Copperline",
  description:
    "Discover about copperline electrical services with Copperline Electrical Services. Offering verified quality and support in Raleigh. Call us now.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <AboutStoryAndServices />
      <AboutLicensedWorkBand />
      <AboutCommunityList />
      <AboutCta />
    </>
  );
}
