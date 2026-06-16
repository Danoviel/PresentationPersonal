// Parte 5: robots.txt para posicionamiento SEO
import type { MetadataRoute } from "next";
import { personalInfo } from "@/lib/data";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = personalInfo.siteUrl;

  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
