import React from "react";
import Link from "next/link";
import { DynamicPostFeed } from "@/components/sections/DynamicPostFeed";
import { readCptView, type CptView } from "@/components/templates/cpt-data";
import { Zap, PlugZap, ShieldCheck, Lightbulb, SearchCheck, ArrowRight, MapPin, BadgeCheck } from "lucide-react";

export type ServiceAreaData = unknown;

type Section = CptView["sections"][number];

const FALLBACK_HERO_IMAGE =
  "https://images.unsplash.com/photo-1621905252507-b354f6dbue?w=1600&q=80";
const FALLBACK_CTA_IMAGE =
  "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1600&q=80";

const serviceIcons = [Zap, PlugZap, ShieldCheck, Lightbulb, SearchCheck];

export function ServiceAreaTemplate({ data }: { data: ServiceAreaData }) {
  const view: CptView = readCptView(data);

  const hero = view.hero;
  const cta = view.cta;
  const faqs = Array.isArray(view.faqs) ? view.faqs : [];
  const availableServices = Array.isArray(view.availableServices) ? view.availableServices : [];
  const relatedLinks = Array.isArray(view.relatedLinks) ? view.relatedLinks : [];
  const tags = Array.isArray(view.tags) ? view.tags : [];
  const sections = Array.isArray(view.sections) ? view.sections : [];

  const heroImage = view.featuredImageUrl ?? FALLBACK_HERO_IMAGE;
  const parentArea = view.parentArea;
  const parentService = view.parentService;

  return (
    <div className="flex-1 min-h-screen bg-[var(--background)] text-[var(--foreground)] flex flex-col">
      {/* ---------- 1. OPENING: wide cover photo with lower-third content card ---------- */}
      <section aria-labelledby="page-title" className="relative w-full">
        <div className="relative w-full min-h-[70svh] lg:min-h-[82svh] overflow-hidden">
          <img
            src={heroImage}
            alt={`Licensed residential electrician serving ${view.title}`}
            loading="eager"
            decoding="sync"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0f1b26]/30 via-transparent to-transparent"
          />
          {/* Lower-third solid card */}
          <div className="relative z-10 mt-auto flex min-h-[70svh] lg:min-h-[82svh] flex-col justify-end px-6 md:px-10 pb-10 md:pb-14">
            <div className="w-full max-w-3xl bg-[var(--surface)] border border-[var(--border)] rounded-2xl shadow-lg p-6 md:p-9">
              {parentArea ? (
                <p className="mb-3 inline-flex flex-wrap items-center gap-1.5 text-sm font-medium text-[var(--muted-foreground)]">
                  <MapPin aria-hidden="true" className="w-4 h-4 text-[var(--primary)]" />
                  <Link
                    href={parentArea.href}
                    className="text-[var(--foreground)] underline underline-offset-4"
                  >
                    {parentArea.label}
                  </Link>
                </p>
              ) : null}
              <p className="mb-2 inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-1 text-xs font-semibold uppercase tracking-wide text-[var(--muted-foreground)]">
                <BadgeCheck aria-hidden="true" className="w-4 h-4 text-[var(--primary)]" />
                {view.category}
              </p>
              <h1 id="page-title" className="font-space text-3xl md:text-5xl font-bold tracking-tight leading-tight">
                {hero?.headline || view.title}
              </h1>
              <p className="mt-4 text-base md:text-lg text-[var(--muted-foreground)] leading-relaxed">
                {hero?.subheadline}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  href={hero?.ctaLink || "/contact"}
                  data-open-quote={view.title}
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-6 py-3 text-[19px] font-bold text-[var(--primary-foreground)] hover:opacity-90 transition-opacity"
                >
                  {hero?.ctaText || "Request an Estimate"}
                  <ArrowRight aria-hidden="true" className="w-5 h-5" />
                </Link>
                {availableServices.length > 0 ? (
                  <Link
                    href={availableServices[0].href}
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface)] px-6 py-3 text-[19px] font-bold text-[var(--foreground)] hover:bg-[var(--surface-alt)] transition-colors"
                  >
                    {availableServices[0].label}
                  </Link>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- 2. OFFERINGS: bordered offering cards grid ---------- */}
      {availableServices.length > 0 ? (
        <section aria-label="Electrical services offered" className="w-full px-6 md:px-10 py-14 md:py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-space text-2xl md:text-3xl font-bold tracking-tight">
              Electrical Work Available in {view.title}
            </h2>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {availableServices.map((service: { label: string; href: string }, i: number) => {
                const Icon = serviceIcons[i % serviceIcons.length];
                return (
                  <li key={service.href}>
                    <Link
                      href={service.href}
                      className="group flex h-full flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors hover:border-[var(--primary)]"
                    >
                      <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[var(--surface-alt)] text-[var(--primary)]">
                        <Icon aria-hidden="true" className="w-5 h-5" />
                      </span>
                      <span className="mt-4">
                        <span className="block font-space text-lg font-semibold leading-snug">
                          {service.label}
                        </span>
                        <span className="mt-1 block text-sm leading-relaxed text-[var(--muted-foreground)]">
                          Licensed installation, repair, and code-compliant upgrades for homes.
                        </span>
                      </span>
                      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--foreground)]">
                        Service details
                        <ArrowRight
                          aria-hidden="true"
                          className="w-4 h-4 text-[var(--primary)] transition-transform group-hover:translate-x-1"
                        />
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      ) : null}

      {/* ---------- 3. DETAILS: long-form readable column ---------- */}
      {sections.length > 0 ? (
        <section aria-label="About our service area" className="w-full bg-[var(--surface-alt)] px-6 md:px-10 py-14 md:py-20">
          <div className="mx-auto max-w-3xl">
            {sections.map((section: Section, i: number) => {
              const paragraphs = Array.isArray(section.paragraphs) ? section.paragraphs : [];
              const bullets = Array.isArray(section.bullets) ? section.bullets : [];
              const stats = Array.isArray(section.stats) ? section.stats : [];
              const tableHeaders = section.table?.headers ?? [];
              const tableRows = section.table?.rows ?? [];
              const eyebrow = i === 0 && view.seo?.firstH2 ? view.seo.firstH2 : section.eyebrow;
              return (
                <article key={section.id || i} className="mb-12 last:mb-0">
                  {eyebrow ? (
                    <p className="mb-2 text-xs font-bold uppercase tracking-widest text-[var(--primary)]">
                      {eyebrow}
                    </p>
                  ) : null}
                  <h2 className="font-space text-2xl md:text-3xl font-bold tracking-tight text-[var(--foreground)]">
                    {section.heading}
                  </h2>
                  {paragraphs.map((paragraph: string, pIdx: number) => (
                    <p key={pIdx} className="mt-4 text-base leading-relaxed text-[var(--muted-foreground)]">
                      {paragraph}
                    </p>
                  ))}
                  {bullets.length > 0 ? (
                    <ul className="mt-5 space-y-2">
                      {bullets.map((bullet: string, bIdx: number) => (
                        <li key={bIdx} className="flex items-start gap-2 text-[var(--muted-foreground)]">
                          <Zap aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-[var(--primary)]" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}
                  {stats.length > 0 ? (
                    <dl className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3">
                      {stats.map((stat: { value: string; label: string }, sIdx: number) => (
                        <div
                          key={sIdx}
                          className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 text-center"
                        >
                          <dt className="sr-only">{stat.label}</dt>
                          <dd>
                            <span className="block font-space text-2xl font-bold text-[var(--primary)]">
                              {stat.value}
                            </span>
                            <span className="mt-1 block text-sm text-[var(--muted-foreground)]">
                              {stat.label}
                            </span>
                          </dd>
                        </div>
                      ))}
                    </dl>
                  ) : null}
                  {tableHeaders.length > 0 && tableRows.length > 0 ? (
                    <div className="mt-6 overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--surface)]">
                      <table className="w-full text-left text-sm">
                        <thead>
                          <tr className="border-b border-[var(--border)] bg-[var(--surface-alt)]">
                            {tableHeaders.map((header: string, hIdx: number) => (
                              <th
                                key={hIdx}
                                scope="col"
                                className="px-4 py-3 font-semibold text-[var(--foreground)]"
                              >
                                {header}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {tableRows.map((row: string[], rIdx: number) => (
                            <tr key={rIdx} className="border-b border-[var(--border)] last:border-0">
                              {row.map((cell: string, cIdx: number) => (
                                <td key={cIdx} className="px-4 py-3 text-[var(--muted-foreground)]">
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  ) : null}
                </article>
              );
            })}
          </div>
        </section>
      ) : null}

      {/* ---------- 4. QUESTIONS: grid of question/answer cards, answers always visible ---------- */}
      {faqs.length > 0 ? (
        <section aria-label="Frequently asked questions" className="w-full px-6 md:px-10 py-14 md:py-20">
          <div className="mx-auto max-w-6xl">
            <h2 className="font-space text-2xl md:text-3xl font-bold tracking-tight">
              Questions From {view.title} Homeowners
            </h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {faqs.map((faq: { question: string; answer: string }, fIdx: number) => (
                <div
                  key={fIdx}
                  className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6"
                >
                  <h3 className="font-space text-lg font-semibold leading-snug text-[var(--foreground)]">
                    {faq.question}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--muted-foreground)]">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* ---------- Related service areas ---------- */}
      <section aria-label="Related service areas" className="w-full bg-[var(--surface-alt)] px-6 md:px-10 py-14 md:py-20">
        <div className="mx-auto max-w-6xl">
          <DynamicPostFeed
            postTypeSlug="service-areas"
            contextual={{ currentSlug: view.slug, tags }}
            limit={3}
          />
        </div>
      </section>

      {/* Helpful local links */}
      {(relatedLinks.length > 0 || parentService) ? (
        <section aria-label="Helpful links" className="w-full px-6 md:px-10 pb-6">
          <div className="mx-auto max-w-6xl rounded-xl border border-[var(--border)] bg-[var(--surface)] p-6">
            <h2 className="font-space text-lg font-semibold">Helpful Links</h2>
            <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2 text-sm">
              {parentService ? (
                <li>
                  <Link
                    href={parentService.href}
                    className="font-medium text-[var(--foreground)] underline underline-offset-4 hover:text-[var(--primary)]"
                  >
                    {parentService.label}
                  </Link>
                </li>
              ) : null}
              {relatedLinks.map((link: { label: string; href: string }, lIdx: number) => (
                <li key={lIdx}>
                  <Link
                    href={link.href}
                    className="font-medium text-[var(--foreground)] underline underline-offset-4 hover:text-[var(--primary)]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      ) : null}

      {/* ---------- 5. NEXT STEP: photograph background with solid card ---------- */}
      {cta?.headline ? (
        <section aria-label="Get started" className="relative w-full mt-auto">
          <div className="relative overflow-hidden">
            <img
              src={FALLBACK_CTA_IMAGE}
              alt="Electrician performing a residential panel inspection"
              loading="eager"
              decoding="sync"
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[#0f1b26]/40"
            />
            <div className="relative z-10 flex justify-center px-6 md:px-10 py-16 md:py-24">
              <div className="w-full max-w-2xl rounded-2xl bg-[var(--surface)] border border-[var(--border)] p-8 md:p-12 text-center shadow-xl">
                <h2 className="font-space text-2xl md:text-4xl font-bold tracking-tight text-[var(--foreground)]">
                  {cta.headline}
                </h2>
                {cta.description ? (
                  <p className="mt-4 text-base md:text-lg leading-relaxed text-[var(--muted-foreground)]">
                    {cta.description}
                  </p>
                ) : null}
                <div className="mt-8 flex flex-wrap justify-center gap-3">
                  <Link
                    href={cta.buttonLink || "/contact"}
                    data-open-quote={view.title}
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-7 py-3.5 text-[19px] font-bold text-[var(--primary-foreground)] hover:opacity-90 transition-opacity"
                  >
                    {cta.buttonText || "Schedule Service"}
                    <ArrowRight aria-hidden="true" className="w-5 h-5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}

export default ServiceAreaTemplate;
