import type { MetadataRoute } from "next";
import { SITE } from "@/lib/site/facts";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: ["/admin", "/reviewer", "/web/", "/login", "/signup", "/api/", "/invoice/", "/portal", "/learn", "/checkout/", "/enrol", "/confirmation", "/unsubscribe"] }],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
