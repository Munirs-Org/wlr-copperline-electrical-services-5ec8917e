import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function BlogCta() {
  return (
    <section
      data-analytics-section="blog-cta"
      className="wlr-bg-editorial-rules relative w-full overflow-hidden py-[clamp(40px,3.75vw,80px)]"
      aria-labelledby="blog-cta-heading"
    >
      {/* Dark backdrop + circuit decoration on an aria-hidden sibling behind the content */}
      <div aria-hidden="true" className="absolute inset-0 bg-[#0f1b26]">
        {/* subtle decorative blue circuit trace */}
        <svg
          className="pointer-events-none absolute inset-0 h-full w-full opacity-30"
          viewBox="0 0 1200 400"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M-20 320 H240 L300 260 H520 L580 320 H900 L960 260 H1220"
            stroke="#0d79cb"
            strokeWidth="2"
          />
          <circle cx="240" cy="320" r="5" fill="#0d79cb" />
          <circle cx="580" cy="320" r="5" fill="#0d79cb" />
          <circle cx="960" cy="260" r="5" fill="#0d79cb" />
          <path d="M-20 80 H180 L240 140 H460" stroke="#0d79cb" strokeWidth="2" />
          <circle cx="460" cy="140" r="5" fill="#0d79cb" />
        </svg>
      </div>

      <div className="relative mx-auto max-w-7xl px-6 md:px-12">
        <div className="grid grid-cols-1 gap-0 md:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] md:items-stretch">
          {/* Opaque light copy panel — shown first on mobile */}
          <div className="rounded-xl bg-white p-8 md:p-12">
            <h2
              id="blog-cta-heading"
              className="font-space-grotesk text-[clamp(1.75rem,3vw,2.75rem)] font-bold leading-tight text-[#0f1b26]"
            >
              Have a Project in Mind?
            </h2>
            <p className="mt-4 font-dm-sans text-base font-normal leading-relaxed text-[#0f1b26]">
              Tell us what you need for your Triangle-area home.
            </p>
            <div className="mt-8">
              <button
                type="button"
                data-open-quote
                data-track-label="blog_cta_request_estimate"
                data-track-action="open_quote"
                className="inline-flex items-center gap-2 rounded-lg bg-[#0d79cb] px-6 py-3 text-[19px] font-bold text-white transition-opacity hover:opacity-90 focus-visible:ring-2 focus-visible:ring-[#0d79cb] focus-visible:ring-offset-2 focus-visible:ring-offset-white"
              >
                Request an Estimate
                <ArrowRight className="h-5 w-5" aria-hidden="true" />
              </button>
              <p className="mt-4 text-sm text-[#0f1b26]">
                Prefer full details?{" "}
                <Link
                  href="/contact"
                  data-track-label="blog_cta_contact"
                  className="font-medium text-[#0f1b26] underline underline-offset-4 hover:text-[#0d79cb]"
                >
                  Contact Copperline Electrical Services
                </Link>
              </p>
            </div>
          </div>

          {/* Separate photo frame */}
          <div className="min-h-[240px] overflow-hidden rounded-xl md:ml-6 md:min-h-0">
            <img
              src="/assets/blog-cta-panel-work.webp"
              alt="Electrician completing a residential panel installation"
              loading="eager"
              decoding="sync"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
