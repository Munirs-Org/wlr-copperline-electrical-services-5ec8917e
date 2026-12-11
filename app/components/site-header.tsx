"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { siteConfig } from "../../site-config";

const links = [
  ["Home", "/"], ["About", "/about"], ["Contact", "/contact"],
  ["Electrical Services", "/electrical-services"], ["Service Areas", "/service-areas"], ["Blog", "/blog"],
] as const;
const ctaLabel = "Request a Free Estimate";
const focus = "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--primary)]";

export default function SiteHeader({ className = "" }: { theme?: string; variant?: string; className?: string } = {}) {
  const pathname = usePathname();
  const [openFor, setOpenFor] = useState<string | null>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const open = openFor !== null && openFor === pathname;

  return (
    <header className={`sticky top-0 z-50 isolate [transform:translateZ(0)] border-b border-[var(--color-border)] bg-[var(--color-background)] text-[var(--color-foreground)] [font-family:var(--font-body)] ${className}`} onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        setOpenFor(null);
        toggle.current?.focus();
      }
    }}>
      <div className="relative mx-auto flex h-20 max-w-[1440px] items-center justify-between gap-4 px-6 lg:px-10 xl:px-16">
        <Link href="/" data-track-label="logo" aria-label="Copperline Electrical Services" onClick={() => setOpenFor(null)} className={`shrink-0 ${focus}`}>
          <img src={siteConfig.header.logoImageSrc || "/assets/brand/logo.png"} alt="Copperline Electrical Services" loading="eager" decoding="sync" className="h-11 sm:h-14 w-auto max-w-[240px] sm:max-w-[320px] object-contain" />
          <span className="sr-only">Copperline Electrical Services</span>
        </Link>
        <nav id="primary-navigation" aria-label="Primary navigation" className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full min-w-0 flex-col items-stretch justify-center gap-x-5 gap-y-1.5 border-b border-[var(--color-border)] bg-[var(--color-background)] px-6 py-4 lg:static lg:flex lg:flex-row lg:flex-wrap lg:items-center lg:border-0 lg:bg-transparent lg:p-0`}>
          {links.map(([label, href]) => {
            const current = pathname === href;
            return <Link key={href} href={href} aria-current={current ? "page" : undefined} onClick={() => setOpenFor(null)} className={`whitespace-nowrap py-2 text-sm font-medium underline-offset-8 hover:underline ${focus} ${current ? "underline decoration-2 decoration-[var(--primary)]" : ""}`}>{label}</Link>;
          })}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <button type="button" data-track-label="header_request_free_estimate" className={`${open ? "absolute right-6 top-[calc(100%+1rem)] hidden sm:inline-flex lg:static" : "hidden"} lg:inline-flex min-h-11 items-center rounded-full bg-[var(--primary)] text-[var(--primary-foreground)] shrink-0 whitespace-nowrap px-4 text-sm font-semibold hover:opacity-90 ${focus}`} onClick={() => {
            setOpenFor(null);
            window.dispatchEvent(new CustomEvent("wlr:open-quote", { detail: { mode: "quote", ctaLabel } }));
          }}>{ctaLabel}</button>
          <button ref={toggle} type="button" aria-label={open ? "Close menu" : "Open menu"} aria-controls="primary-navigation" aria-expanded={open} className={`inline-flex size-11 items-center justify-center lg:hidden ${focus}`} onClick={() => setOpenFor(open ? null : pathname)}>
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>
    </header>
  );
}
