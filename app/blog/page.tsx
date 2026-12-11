import type { Metadata } from "next";
import BlogHero from "../components/blog-hero";
import BlogProof from "../components/blog-proof";
import BlogGuideIndexWithChecklist from "../components/blog-guide-index-with-checklist";
import BlogCta from "../components/blog-cta";

export const metadata: Metadata = {
  title: "Residential Electrician Blog by Copperline - Guide",
  description:
    "Discover residential electrician blog with Copperline Electrical Services. Delivering dependable quality and verified care in Raleigh. Call us now.",
};

export default function BlogPage() {
  return (
    <>
      <BlogHero />
      <BlogProof />
      <BlogGuideIndexWithChecklist />
      <BlogCta />
    </>
  );
}
