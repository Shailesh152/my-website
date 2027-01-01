import React from "react";
import Link from "next/link";
import { siteContent } from "@/content/site";

export function Footer() {
  return (
    <footer className="[&_:focus-visible]:outline-white bg-brand-text text-white">
      <div className="section-shell pb-8 pt-14 sm:pt-16">
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] lg:gap-x-12">
          <div className="col-span-2 lg:col-span-1">
            <Link
              href="/"
              className="-mt-3 inline-flex min-h-11 items-center gap-2.5 font-heading text-base font-bold tracking-tight text-white"
            >
              <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-primary font-sans text-sm text-white">
                S
              </span>
              {siteContent.brand.name}
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-brand-footer-link">
              {siteContent.footer.description}
            </p>
            {siteContent.mode === "demo" && (
              <p className="mt-3 text-xs font-semibold text-brand-footer-link">
                DEMO ONLY — {siteContent.brand.serviceArea}
              </p>
            )}
          </div>

          <div>
            <h2 className="text-sm font-bold text-white">Services</h2>
            <ul className="mt-2 text-sm text-brand-footer-link lg:mt-3">
              {siteContent.services.map((service) => (
                <li key={service.slug}>
                  <Link
                    href={service.href}
                    className="inline-flex min-h-11 items-center underline-offset-4 transition-colors lg:min-h-9 hover:text-white hover:underline"
                  >
                    {service.navLabel}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-bold text-white">Company</h2>
            <ul className="mt-2 text-sm text-brand-footer-link lg:mt-3">
              <li><Link href="/about" className="inline-flex min-h-11 items-center underline-offset-4 transition-colors lg:min-h-9 hover:text-white hover:underline">About Us</Link></li>
              <li><Link href="/mis-workspace" className="inline-flex min-h-11 items-center underline-offset-4 transition-colors lg:min-h-9 hover:text-white hover:underline">MIS Workspace demo</Link></li>
              <li><Link href="/contact" className="inline-flex min-h-11 items-center underline-offset-4 transition-colors lg:min-h-9 hover:text-white hover:underline">Contact Us</Link></li>
              <li><Link href="/privacy-policy" className="inline-flex min-h-11 items-center underline-offset-4 transition-colors lg:min-h-9 hover:text-white hover:underline">Privacy Policy</Link></li>
              <li><Link href="/terms-and-conditions" className="inline-flex min-h-11 items-center underline-offset-4 transition-colors lg:min-h-9 hover:text-white hover:underline">Terms &amp; Conditions</Link></li>
            </ul>
          </div>

          <div className="col-span-2 lg:col-span-1">
            <h2 className="text-sm font-bold text-white">Contact details</h2>
            <ul className="mt-4 space-y-2.5 text-sm leading-6 text-brand-footer-link">
              <li>
                <span className="font-medium text-white">Email:</span>{" "}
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

        <div className="mt-12 flex flex-col gap-1 border-t border-white/15 pt-5 text-xs text-brand-footer-link sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {siteContent.brand.name}.
            {siteContent.mode === "demo" ? " DEMO SITE — not for production use." : " All rights reserved."}
          </p>
          <Link href="/contact" className="inline-flex min-h-11 items-center font-medium text-brand-footer-link underline-offset-4 transition-colors hover:text-white hover:underline">
            {siteContent.mode === "demo" ? "Enquiry form demo" : "Contact us"}
          </Link>
        </div>
      </div>
    </footer>
  );
}
