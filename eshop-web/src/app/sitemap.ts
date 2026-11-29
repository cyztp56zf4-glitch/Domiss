import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { industries } from "@/data/industries";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: siteConfig.url, lastModified: now, changeFrequency: "monthly", priority: 1 },
    ...industries.map((i) => ({
      url: `${siteConfig.url}/obory/${i.slug}`,
      lastModified: now,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...["obchodni-podminky", "ochrana-osobnich-udaju", "cookies"].map((p) => ({
      url: `${siteConfig.url}/${p}`,
      lastModified: now,
      changeFrequency: "yearly" as const,
      priority: 0.2,
    })),
  ];
}
