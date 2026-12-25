import type { MetadataRoute } from "next";

const SITE_URL = "https://zenithai.ca";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        // Never /_next/: it holds the CSS and JavaScript Google needs to see the page.
        disallow: ["/api/"],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
