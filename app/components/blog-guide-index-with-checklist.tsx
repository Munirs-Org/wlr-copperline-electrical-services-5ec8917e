"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Check } from "lucide-react";

const guides = [
  {
    badge: "Planning",
    title: "Residential Planning in Raleigh",
    summary:
      "How to sequence panel work, lighting, and EV charging so one visit covers more of the list.",
    href: "/blog/residential-planning-in-raleigh",
  },
  {
    badge: "Choosing",
    title: "How to Choose Residential Services",
    summary:
      "What to ask a licensed electrician before scheduling work in your home.",
    href: "/blog/how-to-choose-residential-services",
  },
  {
    badge: "Budgeting",
    title: "Residential Cost Breakdown",
    summary:
      "The factors that shape an estimate, from panel capacity to access and materials.",
    href: "/blog/residential-cost-breakdown",
  },
  {
    badge: "Preparation",
    title: "How to Prepare for Residential",
    summary:
      "Simple steps before the appointment that keep the visit quick and tidy.",
    href: "/blog/how-to-prepare-for-residential",
  },
  {
    badge: "Warning Signs",
    title: "5 Signs You Need Residential",
    summary:
      "Flickering lights, warm outlets, and other signals worth a licensed look.",
    href: "/blog/5-signs-you-need-residential",
  },
];

const checklist = [
  "Describe what happened.",
  "Note where it happens.",
  "Name the appliance or circuit, if known.",
  "Share your preferred timing.",
  "Mention any access restrictions.",
];

export default function BlogGuideIndexWithChecklist() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section
      id="blog-guide-index-with-checklist"
      aria-labelledby="blog-overview-heading"
      className="w-full bg-[#f5f7f9] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <h2
          id="blog-overview-heading"
          className="font-space-grotesk text-[clamp(1.75rem,3vw,2.75rem)] font-bold leading-tight text-[#0f1b26]"
        >
          Residential Electrician Blog Overview
        </h2>
        <div className="mt-3 h-1 w-16 rounded-full bg-[#0d79cb]" aria-hidden="true" />
        <p className="mt-4 max-w-[65ch] font-dm-sans text-base font-normal leading-relaxed text-[#0f1b26]">
          Short guides on planning upgrades and describing electrical problems
          to a licensed electrician.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] lg:items-start lg:gap-10">
          {/* Guides for Homeowners */}
          <div>
            <h3 className="font-dm-sans text-sm font-medium text-[#0f1b26]">
              Guides for Homeowners
            </h3>
            <div className="mt-4 flex flex-col">
              {guides.map((guide, i) => {
                const isOpen = open === i;
                return (
                  <div
                    key={guide.href}
                    className="overflow-hidden rounded-xl border border-[#d5dde4] bg-white"
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`guide-panel-${i}`}
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="flex w-full items-start justify-between gap-4 px-5 py-4 text-left focus-visible:ring-2 focus-visible:ring-[#0d79cb] focus-visible:outline-none"
                    >
                      <span className="min-w-0">
                        <span className="mb-1.5 inline-flex max-w-full truncate rounded-md border border-[#d5dde4] bg-[#ebeff3] px-2 py-0.5 font-dm-sans text-xs font-medium text-[#0f1b26]">
                          {guide.badge}
                        </span>
                        <span className="block font-space-grotesk text-lg font-bold leading-snug text-[#0f1b26] line-clamp-2 text-balance">
                          {guide.title}
                        </span>
                      </span>
                      <ChevronDown
                        aria-hidden="true"
                        className={`mt-1 h-5 w-5 shrink-0 text-[#0d79cb] transition-transform duration-200 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <div
                        id={`guide-panel-${i}`}
                        className="border-t border-[#d5dde4] px-5 py-4"
                      >
                        <p className="font-dm-sans text-base font-normal leading-relaxed text-[#0f1b26]">
                          {guide.summary}
                        </p>
                        <Link
                          href={guide.href}
                          className="relative z-10 mt-3 inline-block font-dm-sans text-sm font-medium text-[#0f1b26] underline underline-offset-4 hover:text-[#0d79cb] focus-visible:ring-2 focus-visible:ring-[#0d79cb] focus-visible:outline-none"
                        >
                          Read the guide
                        </Link>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Estimate checklist + portrait photo */}
          <div className="grid grid-cols-1 gap-6">
            <div className="rounded-xl border border-[#d5dde4] bg-white p-6">
              <h3 className="font-space-grotesk text-xl font-bold leading-snug text-[#0f1b26]">
                What to include in your request
              </h3>
              <ul className="mt-4 space-y-3">
                {checklist.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 font-dm-sans text-base font-normal leading-relaxed text-[#0f1b26]"
                  >
                    <Check
                      aria-hidden="true"
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#0d79cb]"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/contact"
                className="relative z-10 mt-5 inline-block font-dm-sans text-sm font-medium text-[#0f1b26] underline underline-offset-4 hover:text-[#0d79cb] focus-visible:ring-2 focus-visible:ring-[#0d79cb] focus-visible:outline-none"
              >
                Request an estimate
              </Link>
            </div>

            <div className="aspect-[3/4] w-full overflow-hidden rounded-xl border border-[#d5dde4]">
              <img
                src="/images/blog-checklist-portrait.jpg"
                alt="Licensed electrician reviewing an estimate checklist with a homeowner"
                loading="eager"
                decoding="sync"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
