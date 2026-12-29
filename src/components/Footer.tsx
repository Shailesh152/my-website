import React from "react";
import Link from "next/link";
import { siteContent } from "@/content/site";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-navy-950">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-base font-bold text-navy-900 dark:text-white"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-navy-900 text-xs font-bold text-white dark:bg-emerald-500 dark:text-navy-950">
                C
              </span>
              <span>{siteContent.brand.name}</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {siteContent.footer.description}
            </p>
            <p className="mt-3 text-xs font-medium text-slate-500 dark:text-slate-500">
              {siteContent.brand.location} • Serving {siteContent.brand.targetRegions}
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-wider text-slate-900 uppercase dark:text-slate-200">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              {siteContent.servicesOverview.items.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={service.href}
                    className="transition-colors hover:text-navy-900 dark:hover:text-white"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-wider text-slate-900 uppercase dark:text-slate-200">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <Link href="/solutions" className="transition-colors hover:text-navy-900 dark:hover:text-white">
                  Solutions
                </Link>
              </li>
              <li>
                <Link href="/about" className="transition-colors hover:text-navy-900 dark:hover:text-white">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="transition-colors hover:text-navy-900 dark:hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-wider text-slate-900 uppercase dark:text-slate-200">
              Get in Touch
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-600 dark:text-slate-400">
              <li>
                <a
                  href={`mailto:${siteContent.brand.email}`}
                  className="transition-colors hover:text-navy-900 dark:hover:text-white"
                >
                  {siteContent.brand.email}
                </a>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="font-medium text-emerald-600 transition-colors hover:text-emerald-500 dark:text-emerald-400"
                >
                  {siteContent.brand.primaryCta.label} →
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center dark:border-slate-800 dark:text-slate-400">
          <p>
            © {new Date().getFullYear()} {siteContent.brand.name}. All rights reserved.
          </p>
          <div className="flex gap-5">
            {siteContent.footer.legalLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="transition-colors hover:text-navy-900 dark:hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
