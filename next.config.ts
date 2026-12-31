import type { NextConfig } from "next";
import { siteContent } from "./src/content/site";

const siteMode = process.env.SITE_MODE ?? "demo";

if (siteMode !== "demo" && siteMode !== "production") {
  throw new Error('SITE_MODE must be either "demo" or "production".');
}

if (siteMode === "production") {
  const requiredEnvironment = [
    "NEXT_PUBLIC_SITE_URL",
    "RESEND_API_KEY",
    "CONTACT_TO_EMAIL",
    "CONTACT_FROM_EMAIL",
    "UPSTASH_REDIS_REST_URL",
    "UPSTASH_REDIS_REST_TOKEN",
    "RATE_LIMIT_HASH_SECRET",
  ];
  const missingEnvironment = requiredEnvironment.filter((name) => !process.env[name]?.trim());
  if (missingEnvironment.length > 0) {
    throw new Error(`Production configuration is missing: ${missingEnvironment.join(", ")}.`);
  }

  if (siteContent.mode !== "production" || siteContent.demoTestimonials.length > 0) {
    throw new Error("Production build blocked: demo site content or demo testimonials remain.");
  }

  const { demoTestimonials, ...publishedContent } = siteContent;
  if (demoTestimonials.length > 0 || /\b(DEMO|PLACEHOLDER)\b|\[[^\]]+\]|@shaniq\.example/i.test(JSON.stringify(publishedContent))) {
    throw new Error("Production build blocked: replace all demo and placeholder business information first.");
  }

  const productionUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "");
  if (productionUrl.protocol !== "https:") {
    throw new Error("Production NEXT_PUBLIC_SITE_URL must use HTTPS.");
  }

  if (!siteContent.brand.phoneNumber || !siteContent.brand.whatsappNumber) {
    throw new Error("Production build blocked: confirm the official phone and WhatsApp numbers first.");
  }
}

const nextConfig: NextConfig = {
  reactStrictMode: true,
};

export default nextConfig;
