import type { MetadataRoute } from "next";
import { siteData, sitePosts } from "@/lib/site/data";
import { SITE } from "@/lib/site/facts";

export const dynamic = "force-dynamic";

const PAGES = ["", "/about", "/method", "/programmes", "/the-human-os", "/private-mentorship", "/workshops", "/for-organisations", "/proof", "/journal", "/pattern-check", "/apply", "/contact", "/press", "/privacy", "/terms"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { g } = await siteData().catch(() => ({ g: null }));
  const { posts } = await sitePosts(g?.userId).catch(() => ({ posts: [] }));
  return [
    ...PAGES.map((p) => ({ url: `${SITE.url}${p}`, changeFrequency: "monthly" as const, priority: p === "" ? 1 : 0.7 })),
    ...posts.map((p) => ({ url: `${SITE.url}/journal/${p.slug}`, lastModified: p.date })),
  ];
}
