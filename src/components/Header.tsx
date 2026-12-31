"use client";

import React, { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Menu, X } from "lucide-react";
import { siteContent } from "@/content/site";

export function Header() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const closeMobileMenu = () => {
    setMobileOpen(false);
    setMobileServicesOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-brand-secondary/30 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-base font-bold tracking-tight text-brand-primary"
          onClick={closeMobileMenu}
        >
          <span
            aria-hidden="true"
            className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-primary text-xs font-bold text-brand-cta-text"
          >
            S
          </span>
          <span className="font-[family-name:var(--font-manrope)]">{siteContent.brand.name}</span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
          {siteContent.navigation.slice(0, 2).map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`relative py-6 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-primary ${
                pathname === item.href ? "text-brand-primary" : "text-brand-secondary-text hover:text-brand-primary"
              }`}
            >
              {item.label}
              {pathname === item.href && <span className="absolute inset-x-0 bottom-0 h-0.5 bg-brand-primary" />}
            </Link>
          ))}
          <details className="group relative">
            <summary className={`cursor-pointer list-none py-6 text-sm font-semibold transition-colors ${
              pathname.startsWith("/services") ? "text-brand-primary" : "text-brand-secondary-text hover:text-brand-primary"
            }`}>
              Services
            </summary>
            <div className="absolute left-0 top-full z-50 w-80 rounded-2xl border border-brand-secondary/35 bg-white p-2 shadow-[0_24px_70px_rgba(74,38,53,0.16)]">
              {siteContent.services.map((service) => (
                <Link
                  key={service.slug}
                  href={service.href}
                  className="block rounded-xl px-4 py-3 text-sm font-semibold text-brand-text transition-colors hover:bg-brand-background hover:text-brand-primary"
                >
                  {service.navLabel}
                </Link>
              ))}
            </div>
          </details>
          <Link
            href="/contact"
            className={`relative py-6 text-sm font-semibold transition-colors ${
              pathname === "/contact" ? "text-brand-primary" : "text-brand-secondary-text hover:text-brand-primary"
            }`}
          >
            Contact
            {pathname === "/contact" && <span className="absolute inset-x-0 bottom-0 h-0.5 bg-brand-primary" />}
          </Link>
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href={siteContent.brand.primaryCta.href}
            className="inline-flex items-center gap-1.5 rounded-lg bg-brand-header-cta px-4 py-2.5 text-sm font-semibold text-brand-cta-text transition-colors hover:bg-brand-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
          >
            {siteContent.brand.primaryCta.label}
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={() => {
              setMobileOpen((open) => !open);
              setMobileServicesOpen(false);
            }}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-brand-secondary/40 text-brand-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-primary"
          >
            {mobileOpen ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-navigation"
          className="border-t border-brand-secondary/30 bg-white px-4 py-4 md:hidden"
          aria-label="Mobile navigation"
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-1">
            {siteContent.navigation
              .filter((item) => item.label !== "Services")
              .map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMobileMenu}
                  className="rounded-lg px-3 py-2.5 text-sm font-semibold text-brand-text transition-colors hover:bg-brand-background hover:text-brand-primary"
                >
                  {item.label}
                </Link>
              ))}
            <button
              type="button"
              onClick={() => setMobileServicesOpen((open) => !open)}
              aria-expanded={mobileServicesOpen}
              aria-controls="mobile-service-links"
              className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-semibold text-brand-text transition-colors hover:bg-brand-background hover:text-brand-primary"
            >
              Services
              <span aria-hidden="true">{mobileServicesOpen ? "−" : "+"}</span>
            </button>
            {mobileServicesOpen && (
              <div id="mobile-service-links" className="ml-3 flex flex-col border-l border-brand-secondary/30 pl-2">
                {siteContent.services.map((service) => (
                  <Link
                    key={service.slug}
                    href={service.href}
                    onClick={closeMobileMenu}
                    className="rounded-lg px-3 py-2.5 text-sm text-brand-secondary-text transition-colors hover:bg-brand-background hover:text-brand-primary"
                  >
                    {service.navLabel}
                  </Link>
                ))}
              </div>
            )}
            <Link
              href={siteContent.brand.primaryCta.href}
              onClick={closeMobileMenu}
              className="button-premium mt-3 inline-flex items-center justify-center gap-2 rounded-lg bg-brand-primary px-4 py-3 text-sm font-bold text-brand-cta-text hover:bg-brand-hover"
            >
              {siteContent.brand.primaryCta.label}
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
