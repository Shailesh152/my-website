import type { MetadataRoute } from "next";
import { siteContent } from "@/content/site";
import { getSiteUrl } from "@/lib/site-url";

export default function robots(): MetadataRoute.Robots {
  const demo = siteContent.mode === "demo";
  const siteUrl = getSiteUrl();
  return {
    rules: {
      userAgent: "*",
      allow: demo ? undefined : "/",
      disallow: demo ? "/" : "/api/",
    },
    sitemap: new URL("/sitemap.xml", siteUrl).toString(),
  };
}
