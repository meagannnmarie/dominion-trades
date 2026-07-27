import type { MetadataRoute } from "next";

const siteUrl = "https://dominiontrades.com"; // TODO: update to final production domain

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: siteUrl,
      lastModified: new Date(),
      changeFrequency: "weekly",
      priority: 1,
    },
  ];
}
