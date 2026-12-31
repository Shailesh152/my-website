import type { MetadataRoute } from "next";
import { siteContent } from "@/content/site";
import { getSiteUrl } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    { path: "/", priority: 1 },
    { path: "/about", priority: 0.6 },
    { path: "/mis-workspace", priority: 0.7 },
    { path: "/contact", priority: 0.7 },
    { path: "/privacy-policy", priority: 0.2 },
    { path: "/terms-and-conditions", priority: 0.2 },
    ...siteContent.services.map((service) => ({ path: service.href, priority: 0.8 })),
  ];
  const siteUrl = getSiteUrl();

  return pages.map(({ path, priority }) => ({
    url: new URL(path, siteUrl).toString(),
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority,
  }));
}
