import type { MetadataRoute } from "next";

const SITE_URL = "https://tutor.ternafit.org";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/", "/en/admin", "/ti/admin", "/en/teacher", "/ti/teacher", "/en/settings", "/ti/settings"],
    },
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
