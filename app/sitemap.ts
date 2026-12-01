import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/src/shared/config/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const origin = getSiteUrl();

  return [
    {
      url: origin.toString(),
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: new URL("/privacy", origin).toString(),
      changeFrequency: "yearly",
      priority: 0.3,
    },
  ];
}
