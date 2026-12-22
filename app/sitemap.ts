import type { MetadataRoute } from "next";
import { SITE } from "./lib/constants";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: SITE.url,
      lastModified: new Date(SITE.lastModified),
      changeFrequency: "monthly",
      priority: 1,
    },
  ];
}
