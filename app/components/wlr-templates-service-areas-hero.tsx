"use client";

import { Zap } from "lucide-react";

export default function WlrTemplatesServiceAreasHero() {
  return (
    <section
      data-analytics-section="hero"
      className="wlr-bg-grid w-full bg-[var(--color-background)] text-[var(--color-foreground)]"
    >
      <div className="mx-auto flex min-h-[85svh] w-full max-w-7xl items-center px-6 py-[clamp(40px,3.75vw,80px)] md:px-12">
        <div className="grid w-full grid-cols-1 items-center gap-8 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] lg:gap-12">
          {/* Copy column */}
          <div className="min-w-0">
            <p className="font-body text-sm font-semibold text-[var(--color-primary)]">
              Copperline Electrical Services
            </p>
            <h1 className="mt-3 font-heading font-bold text-[clamp(1.75rem,3.8vw,3.5rem)] leading-[1.06] tracking-tight text-[var(--color-foreground)]">
              Home Electrician in Raleigh
            </h1>
            <p className="mt-5 max-w-[46ch] font-body text-base leading-relaxed text-[var(--color-foreground)]/80">
              Licensed residential electrical work for homes in Raleigh, NC,
              from panel upgrades and EV chargers to lighting and
              troubleshooting.
            </p>
            <div className="mt-8">
              <button
                type="button"
                data-open-quote="Residential Electrical Estimate"
                data-quote-mode="quote"
                data-track-label="hero_request_estimate"
                className="inline-flex min-h-11 items-center justify-center rounded-[8px] bg-[var(--color-primary)] px-6 text-[19px] font-bold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-primary)] focus-visible:ring-offset-2"
              >
                Request an Estimate
              </button>
            </div>
          </div>

          {/* Decorative CSS circuit bento */}
          <div
            aria-hidden="true"
            className="grid min-w-0 grid-cols-1 gap-4 sm:grid-cols-2"
          >
            {/* Dominant circuit panel */}
            <div className="relative col-span-1 overflow-hidden rounded-[14px] border border-[var(--color-border)] bg-[var(--color-surface)] sm:col-span-2">
              <div
                className="absolute inset-0 opacity-[0.35]"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, #d5dde4 1px, transparent 1px), linear-gradient(to bottom, #d5dde4 1px, transparent 1px)",
                  backgroundSize: "32px 32px",
                }}
              />
              <svg
                viewBox="0 0 640 260"
                className="relative block h-auto w-full"
                role="presentation"
                focusable="false"
              >
                <path
                  d="M20 200 H180 V120 H320 V60 H470 V140 H620"
                  fill="none"
                  stroke="#0d79cb"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle cx="20" cy="200" r="5" fill="#0d79cb" />
                <circle cx="320" cy="60" r="5" fill="#0d79cb" />
                <circle cx="620" cy="140" r="5" fill="#0d79cb" />
                <rect
                  x="470"
                  y="120"
                  width="60"
                  height="40"
                  rx="8"
                  fill="none"
                  stroke="#0d79cb"
                  strokeWidth="2"
                />
                <path
                  d="M496 128 l-8 14 h10 l-8 14"
                  fill="none"
                  stroke="#0d79cb"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Terminal detail panel A */}
            <div className="relative overflow-hidden rounded-[14px] border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
              <div className="flex h-16 items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--color-primary)]/10">
                  <Zap className="h-5 w-5 text-[var(--color-primary)]" />
                </span>
                <div className="h-[2px] flex-1 rounded bg-[var(--color-primary)]/30" />
              </div>
              <div className="mt-4 space-y-2">
                <div className="h-2 w-3/4 rounded bg-[var(--color-border)]" />
                <div className="h-2 w-1/2 rounded bg-[var(--color-border)]" />
              </div>
            </div>

            {/* Terminal detail panel B */}
            <div className="relative overflow-hidden rounded-[14px] border border-[var(--color-border)] bg-[var(--color-surface)] p-5">
              <div className="grid grid-cols-3 gap-2">
                {[0, 1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className="flex h-10 items-center justify-center rounded-[6px] border border-[var(--color-border)]"
                  >
                    <span
                      className={
                        i % 3 === 1
                          ? "h-2 w-2 rounded-full bg-[var(--color-primary)]"
                          : "h-2 w-2 rounded-full bg-[var(--color-border)]"
                      }
                    />
                  </div>
                ))}
              </div>
              <div className="mt-4 h-2 w-2/3 rounded bg-[var(--color-border)]" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
