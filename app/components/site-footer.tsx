import Link from "next/link";
import { siteConfig } from "../../site-config";

const areas = [
  { label: "Raleigh, NC", slug: "raleigh" },
  { label: "Cary, NC", slug: "cary" },
  { label: "Apex, NC", slug: "apex" },
  { label: "Wake Forest, NC", slug: "wake-forest" },
];

const columns = [
  { title: "Service Areas", links: [
    { label: "All Service Areas", href: "/service-areas" },
    ...areas.map(({ label, slug }) => ({ label, href: `/contact?area=${slug}`, slug })),
    { label: "Electrical Services", href: "/electrical-services" },
  ] },
  { title: "Company", links: [
    { label: "Home", href: "/" },
    { label: "About", href: "/about" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ] },
];

const linkClass = "underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--color-primary)]";

type FooterProps = { theme?: string; variant?: string; className?: string };

export default function SiteFooter({ className = "" }: FooterProps = {}) {
  const { contact, legal } = siteConfig.footer;
  const serviceAreas = contact?.serviceAreas;
  const coverage = Array.isArray(serviceAreas) ? serviceAreas.join(" · ") : serviceAreas;
  const copyright = typeof legal === "string" && legal.startsWith("©")
    ? legal
    : "© 2026 Copperline Electrical Services. All rights reserved.";

  return (
    <footer className={`border-t border-[var(--color-border)] bg-[var(--color-surface)] text-[var(--color-foreground)] ${className}`}>
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-16">
        <div className="grid gap-8 py-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:gap-12">
          <div className="text-[color-mix(in_srgb,var(--color-foreground)_82%,var(--color-surface))]">
            <Link href="/" data-track-label="logo" aria-label="Copperline Electrical Services" className={`inline-flex max-w-full ${linkClass}`}>
              <img src="/assets/brand/logo.png" alt="Copperline Electrical Services" loading="eager" decoding="sync" className="h-11 sm:h-14 w-auto max-w-[240px] sm:max-w-[320px] object-contain" />
              <span className="sr-only">Copperline Electrical Services</span>
            </Link>
            {siteConfig.footer.tagline ? <p className="mt-4 max-w-xs text-sm leading-relaxed">{siteConfig.footer.tagline}</p> : null}
            {(contact?.phone || contact?.email || contact?.address || contact?.hours || coverage) && (
              <div className="mt-4 max-w-xs space-y-1.5 break-words text-sm leading-relaxed">
                {contact?.phone && <p><a href={`tel:${contact.phone.replace(/[^\d+]/g, "")}`} data-track-label="phone_call" className={linkClass}>{contact.phone}</a></p>}
                {contact?.email && <p><a href={`mailto:${contact.email}`} className={linkClass}>{contact.email}</a></p>}
                {contact?.address && <address className="whitespace-pre-line not-italic">{contact.address}</address>}
                {contact?.hours && <p className="whitespace-pre-line">{contact.hours}</p>}
                {coverage && <p>Serving {coverage}</p>}
              </div>
            )}
          </div>
          <nav aria-label="Footer" className="grid gap-8 border-[var(--color-border)] md:grid-cols-2 md:border-l md:pl-10">
            {columns.map(({ title, links }) => (
              <div key={title}>
                <p className="font-semibold [font-family:var(--font-display)]">{title}</p>
                <ul className="mt-3 space-y-2.5 text-sm">
                  {links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href} className={linkClass} data-track-action={"slug" in link ? "service_area_click" : undefined} data-track-label={"slug" in link ? `area_${link.slug}` : undefined}>{link.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>
        <div className="border-t border-[var(--color-border)] py-5 text-sm text-[color-mix(in_srgb,var(--color-foreground)_82%,var(--color-surface))]">
          <p>{copyright}</p>
        </div>
      </div>
    </footer>
  );
}
