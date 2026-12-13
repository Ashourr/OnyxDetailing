import type { MetadataRoute } from "next";
import { BLOG_POSTS, SERVICES_LIST } from "@/data/site";
import { routing } from "../../i18n/routing";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL || "https://onyx-detailing-xi.vercel.app";

const LAST_MODIFIED = "2026-08-12";

const staticRoutes = [
  { path: "", changeFrequency: "weekly" as const, priority: 1 },
  { path: "/services", changeFrequency: "monthly" as const, priority: 0.9 },
  { path: "/pricing", changeFrequency: "monthly" as const, priority: 0.9 },
  { path: "/gallery", changeFrequency: "monthly" as const, priority: 0.8 },
  { path: "/about", changeFrequency: "monthly" as const, priority: 0.7 },
  { path: "/blog", changeFrequency: "weekly" as const, priority: 0.8 },
  { path: "/contact", changeFrequency: "monthly" as const, priority: 0.9 },
];

function buildAlternates(path: string) {
  return {
    languages: Object.fromEntries(
      routing.locales.map((locale) => [
        locale,
        `${SITE_URL}/${locale}${path}`,
      ]),
    ),
  };
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];

  for (const route of staticRoutes) {
    for (const locale of routing.locales) {
      entries.push({
        url: `${SITE_URL}/${locale}${route.path}`,
        lastModified: LAST_MODIFIED,
        changeFrequency: route.changeFrequency,
        priority: route.priority,
        alternates: buildAlternates(route.path),
      });
    }
  }

  for (const service of SERVICES_LIST) {
    const path = `/services/${service.slug}`;
    for (const locale of routing.locales) {
      entries.push({
        url: `${SITE_URL}/${locale}${path}`,
        lastModified: LAST_MODIFIED,
        changeFrequency: "monthly",
        priority: 0.8,
        alternates: buildAlternates(path),
      });
    }
  }

  for (const post of BLOG_POSTS) {
    const path = `/blog/${post.slug}`;
    for (const locale of routing.locales) {
      entries.push({
        url: `${SITE_URL}/${locale}${path}`,
        lastModified: post.date,
        changeFrequency: "monthly",
        priority: 0.7,
        alternates: buildAlternates(path),
      });
    }
  }

  return entries;
}
