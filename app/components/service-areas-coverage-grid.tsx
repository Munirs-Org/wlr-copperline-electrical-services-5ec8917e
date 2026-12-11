import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";

export default function ServiceAreasCoverageGrid() {
  return (
    <section
      id="coverage"
      aria-labelledby="coverage-heading"
      data-analytics-section="service-areas-coverage-grid"
      className="bg-background py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="max-w-2xl">
          <p className="font-body text-sm font-medium text-[#0d79cb]">
            Coverage
          </p>
          <h2
            id="coverage-heading"
            className="font-heading mt-2 text-balance text-3xl font-bold tracking-tight text-[#0f1b26] md:text-4xl"
          >
            Residential Electrician Service Areas Overview
          </h2>
          <p className="font-body mt-3 text-base font-normal leading-relaxed text-[#0f1b26]">
            Find your city and contact us to confirm coverage for your address.
          </p>
        </div>
        <div className="mt-8">
          <DynamicPostFeed postTypeSlug="service-areas" limit={24} />
        </div>
      </div>
    </section>
  );
}
