"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { siteContent } from "@/content/site";
import { DURATION, EASE_BRAND } from "@/lib/motion";

const menuMotion = {
  initial: { opacity: 0, y: -8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
  transition: { duration: DURATION.menu, ease: EASE_BRAND },
};

export function Header() {
  const pathname = usePathname();
  const headerRef = useRef<HTMLElement>(null);
  const servicesButtonRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);

  const closeMenus = () => {
    setServicesOpen(false);
    setMobileOpen(false);
    setMobileServicesOpen(false);
  };

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(closeMenus, [pathname]);

  useEffect(() => {
    if (!servicesOpen && !mobileOpen) return;
    const onPointerDown = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) closeMenus();
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      (mobileOpen ? menuButtonRef : servicesButtonRef).current?.focus();
      closeMenus();
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [servicesOpen, mobileOpen]);

  const desktopLink = (item: { label: string; href: string }) => (
    <Link
      key={item.href}
      href={item.href}
      data-active={pathname === item.href}
      aria-current={pathname === item.href ? "page" : undefined}
      onClick={closeMenus}
      className="nav-link"
    >
      {item.label}
    </Link>
  );

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 border-b transition-[background-color,border-color,box-shadow] duration-300 ${
        scrolled || mobileOpen
          ? "border-brand-border bg-white/95 shadow-[0_6px_24px_rgb(32_43_70/0.07)] backdrop-blur-md"
          : "border-transparent bg-white"
      }`}
    >
      <div className="section-shell flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex shrink-0 items-center gap-2.5 text-base font-bold tracking-tight text-brand-text" onClick={closeMenus}>
          <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-primary text-sm font-bold text-white">
            S
          </span>
          <span className="font-heading">{siteContent.brand.name}</span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex" aria-label="Main navigation">
          {siteContent.navigation.slice(0, 2).map(desktopLink)}
          <div
            className="relative"
            onBlur={(event) => {
              if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setServicesOpen(false);
            }}
          >
            <button
              ref={servicesButtonRef}
              type="button"
              aria-expanded={servicesOpen}
              aria-controls="desktop-service-links"
              data-active={pathname.startsWith("/services")}
              onClick={() => setServicesOpen((open) => !open)}
              className="nav-link"
            >
              Services
              <ChevronDown aria-hidden="true" className={`h-4 w-4 transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`} />
            </button>
            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  {...menuMotion}
                  id="desktop-service-links"
                  className="absolute left-1/2 top-full -ml-36 w-72 rounded-2xl border border-brand-border bg-white p-2 shadow-raised"
                >
                  {siteContent.services.map((service) => (
                    <Link
                      key={service.slug}
                      href={service.href}
                      onClick={closeMenus}
                      aria-current={pathname === service.href ? "page" : undefined}
                      className="block rounded-xl px-4 py-3 text-sm font-semibold text-brand-text transition-colors hover:bg-brand-tint-blue hover:text-brand-primary aria-[current=page]:bg-brand-tint-blue aria-[current=page]:text-brand-primary"
                    >
                      {service.navLabel}
                    </Link>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          {desktopLink({ label: "Contact", href: "/contact" })}
        </nav>

        <Link href={siteContent.brand.primaryCta.href} className="btn btn-primary hidden shadow-none lg:inline-flex">
          {siteContent.brand.primaryCta.label}
          <ArrowRight aria-hidden="true" className="arrow" />
        </Link>

        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => {
            setMobileOpen((open) => !open);
            setMobileServicesOpen(false);
          }}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-brand-border text-brand-text lg:hidden"
        >
          {mobileOpen ? <X aria-hidden="true" className="h-5 w-5" /> : <Menu aria-hidden="true" className="h-5 w-5" />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            {...menuMotion}
            id="mobile-navigation"
            className="absolute inset-x-0 top-full max-h-[calc(100dvh-4rem)] overflow-y-auto border-y border-brand-border bg-white px-4 py-4 shadow-raised lg:hidden"
            aria-label="Mobile navigation"
          >
            <div className="flex flex-col gap-1">
              {siteContent.navigation
                .filter((item) => item.label !== "Services")
                .map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeMenus}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className="rounded-xl px-3 py-3 text-base font-semibold text-brand-text transition-colors hover:bg-brand-tint-blue aria-[current=page]:bg-brand-tint-blue aria-[current=page]:text-brand-primary"
                  >
                    {item.label}
                  </Link>
                ))}
              <button
                type="button"
                onClick={() => setMobileServicesOpen((open) => !open)}
                aria-expanded={mobileServicesOpen}
                aria-controls="mobile-service-links"
                className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-left text-base font-semibold text-brand-text transition-colors hover:bg-brand-tint-blue"
              >
                Services
                <ChevronDown aria-hidden="true" className={`h-5 w-5 text-brand-primary transition-transform duration-200 ${mobileServicesOpen ? "rotate-180" : ""}`} />
              </button>
              {mobileServicesOpen && (
                <div id="mobile-service-links" className="form-feedback ml-3 flex flex-col border-l-2 border-brand-tint-violet pl-2">
                  {siteContent.services.map((service) => (
                    <Link
                      key={service.slug}
                      href={service.href}
                      onClick={closeMenus}
                      aria-current={pathname === service.href ? "page" : undefined}
                      className="rounded-xl px-3 py-3 text-sm font-medium text-brand-text transition-colors hover:bg-brand-tint-blue aria-[current=page]:text-brand-primary"
                    >
                      {service.navLabel}
                    </Link>
                  ))}
                </div>
              )}
              <Link href={siteContent.brand.primaryCta.href} onClick={closeMenus} className="btn btn-lg btn-primary mt-3">
                {siteContent.brand.primaryCta.label}
                <ArrowRight aria-hidden="true" className="arrow" />
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
