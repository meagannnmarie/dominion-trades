import type { MetadataRoute } from "next";

const siteUrl = "https://dominiontrades.com"; // TODO: update to final production domain

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
