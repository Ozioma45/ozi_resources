import type { MetadataRoute } from "next";
import { siteUrl } from "@/data/site";
import { guideHref, publishedGuides } from "@/lib/guides";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: siteUrl },
    { url: `${siteUrl}/guides` },
    ...publishedGuides().map((g) => ({ url: new URL(guideHref(g), siteUrl).toString() })),
  ];
}
