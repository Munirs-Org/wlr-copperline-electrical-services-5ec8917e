import { Zap, PlugZap, MapPin } from "lucide-react";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";

const cells = [
  {
    icon: Zap,
    title: "Licensed residential electrical work",
    body: "Panel upgrades, repairs, and safety work performed to code for homes across the Triangle.",
  },
  {
    icon: PlugZap,
    title: "Panel upgrades, EV charging, and home electrical repairs",
    body: "Practical guides on the projects homeowners ask about most, written in plain language.",
  },
  {
    icon: MapPin,
    title: "Serving Raleigh, Cary, Apex, and Wake Forest",
    body: "Local insight for homeowners in Raleigh, NC, Cary, NC, Apex, NC, and Wake Forest, NC.",
  },
];

export default function BlogProof() {
  return (
    <section
      id="residential-service-proof"
      aria-labelledby="blog-proof-heading"
      className="w-full bg-[#ebeff3] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <h2 id="blog-proof-heading" className="sr-only">
          Residential Electrician Blog
        </h2>

        <div className="grid grid-cols-1 gap-0 rounded-xl border border-[#d5dde4] bg-white md:grid-cols-[1fr_1fr_1.4fr]">
          {cells.map((cell, i) => {
            const Icon = cell.icon;
            return (
              <div
                key={cell.title}
                className={
                  "flex flex-col gap-3 px-6 py-8 md:px-8" +
                  (i > 0 ? " border-t border-[#d5dde4] md:border-t-0 md:border-l" : "")
                }
              >
                <span aria-hidden="true" className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#0d79cb]/10 text-[#0d79cb]">
                  <Icon className="h-5 w-5" strokeWidth={1.75} />
                </span>
                <p className="font-dm-sans text-base font-medium leading-relaxed text-[#0f1b26]">
                  {cell.title}
                </p>
                <p className="font-dm-sans text-sm leading-relaxed text-[#0f1b26]/70">
                  {cell.body}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-10">
          <DynamicPostFeed postTypeSlug="blog" limit={24} />
        </div>
      </div>
    </section>
  );
}
