import React from "react";
import Link from "next/link";
import { siteContent } from "@/content/site";

export function Footer() {
  return (
    <footer className="surface-footer border-t border-brand-secondary/30 text-brand-footer-text">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-base font-bold text-brand-footer-text focus-visible:outline-2 focus-visible:outline-brand-footer-link"
            >
              <span aria-hidden="true" className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-secondary text-xs text-brand-footer">
                S
              </span>
              {siteContent.brand.name}
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-brand-footer-text">
              {siteContent.footer.description}
            </p>
            {siteContent.mode === "demo" && (
              <p className="mt-3 text-xs font-semibold text-brand-footer-link">
                DEMO ONLY — {siteContent.brand.serviceArea}
              </p>
            )}
          </div>

          <div>
            <h2 className="text-sm font-semibold text-brand-footer-text">Services</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-brand-footer-link">
              {siteContent.services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={service.href}
                    className="transition-colors hover:text-brand-footer-text focus-visible:outline-2 focus-visible:outline-brand-footer-link"
                  >
                    {service.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-brand-footer-text">Company</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-brand-footer-link">
              <li><Link href="/about" className="transition-colors hover:text-brand-footer-text">About Us</Link></li>
              <li><Link href="/mis-workspace" className="transition-colors hover:text-brand-footer-text">MIS Workspace demo</Link></li>
              <li><Link href="/contact" className="transition-colors hover:text-brand-footer-text">Contact Us</Link></li>
              <li><Link href="/privacy-policy" className="transition-colors hover:text-brand-footer-text">Privacy Policy</Link></li>
              <li><Link href="/terms-and-conditions" className="transition-colors hover:text-brand-footer-text">Terms &amp; Conditions</Link></li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-brand-footer-text">Contact details</h2>
            <ul className="mt-4 space-y-2.5 text-sm text-brand-footer-link">
              <li>
                <span className="font-medium text-brand-footer-text">Email:</span>{" "}
                {siteContent.mode === "production" ? (
                  <a href={`mailto:${siteContent.brand.email}`} className="underline-offset-2 hover:underline">
                    {siteContent.brand.email}
                  </a>
                ) : (
                  <span>{siteContent.brand.email}</span>
                )}
              </li>
              <li>
                {siteContent.mode === "production" && siteContent.brand.phoneNumber ? (
                  <a href={`tel:${siteContent.brand.phoneNumber}`}>{siteContent.brand.phoneDisplay}</a>
                ) : siteContent.brand.phoneDisplay}
              </li>
              {siteContent.mode === "production" && siteContent.brand.whatsappNumber && (
                <li>
                  <a href={`https://wa.me/${siteContent.brand.whatsappNumber}`} target="_blank" rel="noopener noreferrer">
                    WhatsApp
                  </a>
                </li>
              )}
              <li>{siteContent.brand.location}</li>
            </ul>
            {siteContent.mode === "demo" && (
              <p className="mt-3 text-xs leading-relaxed text-brand-footer-link">
                Demo details are not real contact information and cannot be used to contact the business.
              </p>
            )}
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-brand-footer-link/25 pt-6 text-xs text-brand-footer-link sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteContent.brand.name}.
            {siteContent.mode === "demo" ? " DEMO SITE — not for production use." : " All rights reserved."}
          </p>
          <Link href="/contact" className="font-medium text-brand-footer-link transition-colors hover:text-brand-footer-text">
            {siteContent.mode === "demo" ? "Enquiry form demo" : "Contact us"}
          </Link>
        </div>
      </div>
    </footer>
  );
}
