"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Loader2 } from "lucide-react";
import { submitLeadForm } from "@/lib/analytics/lead-form";

const panelFacts = [
  "Licensed residential electrical work",
  "Panel upgrades and EV charger installation",
  "Lighting, surge protection, and troubleshooting",
];

const cities = ["Raleigh, NC", "Cary, NC", "Apex, NC", "Wake Forest, NC"];

export default function ContactForm() {
  const [pending, setPending] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const prefill =
      params.get("item") ||
      params.get("service") ||
      params.get("model") ||
      params.get("order") ||
      params.get("subject");
    const messageField = document.getElementById(
      "contact-message"
    ) as HTMLTextAreaElement | null;
    if (prefill && messageField && !messageField.value) {
      messageField.value = `I'm interested in: ${prefill}`;
    }
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setPending(true);
    setError(false);
    try {
      const outcome = await submitLeadForm(e.currentTarget);
      if (outcome === "success" || outcome === "spam") {
        setSuccess(true);
      } else if (outcome === "error") {
        setError(true);
      } else {
        nameRef.current?.focus();
      }
    } catch {
      setError(true);
    } finally {
      setPending(false);
    }
  }

  const fieldClass =
    "w-full rounded-md border border-[#d5dde4] bg-white px-4 py-3 text-base text-[#0f1b26] placeholder:text-[#5b6b7a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0d79cb] focus-visible:ring-offset-2";

  return (
    <section
      id="contact-form"
      data-analytics-section="contact-form"
      aria-labelledby="contact-form-heading"
      className="w-full bg-[#f5f7f9] py-[clamp(40px,3.75vw,80px)]"
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <h2
          id="contact-form-heading"
          className="font-space-grotesk text-[clamp(1.5rem,3vw,2.5rem)] font-bold leading-tight text-[#0f1b26]"
        >
          Contact Copperline Electrical Services Directly
        </h2>
        <p className="mt-3 max-w-2xl font-dm-sans text-base leading-relaxed text-[#0f1b26]">
          Share your city and a short description of the work you need.
        </p>

        <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,3fr)_minmax(0,2fr)] lg:gap-12">
          {/* Form column */}
          <div className="min-w-0 rounded-xl border border-[#d5dde4] bg-white p-6 md:p-8">
            {success ? (
              <div
                role="status"
                aria-live="polite"
                className="rounded-lg border border-[#d5dde4] bg-[#ebeff3] p-6"
              >
                <p className="font-space-grotesk text-lg font-bold text-[#0f1b26]">
                  Request received
                </p>
                <p className="mt-2 font-dm-sans text-base text-[#0f1b26]">
                  Thank you for reaching out. We will review your request and
                  follow up about your electrical work.
                </p>
              </div>
            ) : (
              <form
                id="contact-inquiry-form"
                aria-label="Contact Copperline Electrical Services"
                data-attribute="contact"
                data-wlr-lead-handled
                noValidate
                aria-busy={pending}
                onSubmit={handleSubmit}
                className="relative grid grid-cols-1 gap-5"
              >
                <input
                  type="text"
                  name="_honey"
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="absolute h-0 w-0 opacity-0 pointer-events-none"
                />
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block font-dm-sans text-sm font-medium text-[#0f1b26]"
                    >
                      Name
                    </label>
                    <input
                      ref={nameRef}
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      placeholder="Your name"
                      className={fieldClass}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block font-dm-sans text-sm font-medium text-[#0f1b26]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      placeholder="you@example.com"
                      className={fieldClass}
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="contact-city"
                    className="mb-1.5 block font-dm-sans text-sm font-medium text-[#0f1b26]"
                  >
                    City
                  </label>
                  <select
                    id="contact-city"
                    name="city"
                    defaultValue=""
                    className={fieldClass}
                  >
                    <option value="" disabled>
                      Select your city
                    </option>
                    {cities.map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-dm-sans text-sm font-medium text-[#0f1b26]"
                  >
                    What do you need?
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    required
                    placeholder="Describe the electrical work, the room or panel involved, and anything else that helps."
                    className={`${fieldClass} resize-y`}
                  />
                </div>
                {error && (
                  <p
                    role="alert"
                    className="rounded-md border border-[#d5dde4] bg-[#ebeff3] px-4 py-3 font-dm-sans text-sm text-[#0f1b26]"
                  >
                    Something went wrong sending your request. Please try again
                    in a moment.
                  </p>
                )}
                <div>
                  <button
                    type="submit"
                    disabled={pending}
                    data-track-label="contact_form_submit"
                    className="inline-flex w-full items-center justify-center rounded-lg bg-[var(--primary)] px-6 py-3 font-dm-sans text-[19px] font-bold text-[var(--primary-foreground)] transition-opacity hover:opacity-90 disabled:opacity-60 sm:w-auto"
                  >
                    {pending ? (
                      <>
                        <Loader2
                          aria-hidden="true"
                          className="mr-2 h-5 w-5 animate-spin"
                        />
                        Sending
                      </>
                    ) : (
                      "Send Request"
                    )}
                  </button>
                </div>
                <p aria-live="polite" className="sr-only">
                  {pending ? "Sending your request" : ""}
                </p>
              </form>
            )}
          </div>

          {/* Credibility panel */}
          <aside className="min-w-0 rounded-xl border border-[#d5dde4] bg-[#ebeff3] p-6 md:p-8">
            <h3 className="font-space-grotesk text-xl font-bold leading-snug text-[#0f1b26]">
              What we handle for homeowners
            </h3>
            <ul className="mt-6 space-y-4">
              {panelFacts.map((fact) => (
                <li key={fact} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0d79cb]">
                    <Check
                      aria-hidden="true"
                      className="h-4 w-4 text-white"
                      strokeWidth={3}
                    />
                  </span>
                  <span className="font-dm-sans text-base leading-relaxed text-[#0f1b26]">
                    {fact}
                  </span>
                </li>
              ))}
            </ul>
            <p className="mt-8 border-t border-[#d5dde4] pt-6 font-dm-sans text-sm leading-relaxed text-[#0f1b26]">
              Serving homeowners across Raleigh, Cary, Apex, and Wake Forest.
              Prefer browsing first? Explore our{" "}
              <a
                href="/electrical-services"
                className="font-medium text-[#0f1b26] underline underline-offset-4 hover:text-[#0d79cb]"
              >
                residential electrical services
              </a>
              .
            </p>
          </aside>
        </div>
      </div>
    </section>
  );
}
