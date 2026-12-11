/**
 * site-config — the per-site content boundary (spec §3.2, Q9): chrome
 * components are generic STRUCTURE owned by the registry; everything a
 * visitor reads (nav links, logo, CTA, footer columns, contact) lives HERE.
 * Edit this file for site-wide content changes. Placeholder structure is
 * honest by design (D-017) — fill it with real site content, never fake data.
 */
const REGISTRY_SYNC_ITEMS = [
  "wlr-theme",
  "use-analytics",
  "bind-analytics",
  "button",
  "card",
  "hero-block",
  "wlr-header",
  "wlr-nav",
  "wlr-footer",
  "wlr-themed-footer",
] as const;
import type { WlrFooterProps } from "./components/chrome/wlr-footer";
import type { WlrHeaderProps } from "./components/chrome/wlr-header";

export interface SiteConfig {
  header: WlrHeaderProps;
  footer: WlrFooterProps & { footerVariants?: string[] };
}

export const siteConfig: SiteConfig = {
  header: {
    siteName: "Copperline Electrical Services",
    logoImageSrc: "/assets/brand/logo.png",
    nav: { links: [{"label":"Home","href":"/"},{"label":"Blog","href":"/blog"},{"label":"Service Areas","href":"/service-areas"},{"label":"About","href":"/about"},{"label":"Electrical Services","href":"/electrical-services"},{"label":"Contact","href":"/contact"}] },
    cta: {"label":"Request a Free Estimate","href":"/contact","action":"open_modal","target":"popup-get-a-quote","variant":"pill"},
    headerBackground: "#f5f7f9",
    navAlignment: "center",
  },
  footer: {
    siteName: "Copperline Electrical Services",
    columns: [{"title":"Service Areas","links":[{"label":"All Service Areas","href":"/service-areas"},{"label":"Raleigh, NC","href":"/contact?area=raleigh"},{"label":"Cary, NC","href":"/contact?area=cary"},{"label":"Apex, NC","href":"/contact?area=apex"},{"label":"Wake Forest, NC","href":"/contact?area=wake-forest"},{"label":"Electrical Services","href":"/electrical-services"}]},{"title":"Company","links":[{"label":"Home","href":"/"},{"label":"About","href":"/about"},{"label":"Blog","href":"/blog"},{"label":"Contact","href":"/contact"}]}],
    footerVariants: [],
    backgroundColor: "#ffffff",
    logoImageSrc: "/assets/brand/logo.png",
    tagline: "Licensed residential electrical work: panel upgrades, EV charger installation, whole-home surge protection, lighting and ceiling fan installs, and troubleshooting for homes across the Triangle. Based…",
    contact: {"serviceAreas":["Raleigh, NC","Cary, NC","Apex, NC","Wake Forest, NC"]},
    legal: "© 2026 Copperline Electrical Services. All rights reserved.",
  },
};
