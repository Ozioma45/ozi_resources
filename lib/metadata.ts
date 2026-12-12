import type { Metadata } from "next";
import { site } from "@/data/site";

type Input = {
  title: string;
  description: string;
  /** Path on this site, e.g. /guides/my-guide */
  path: string;
  image?: string;
  published?: string;
};

/** Title, description, canonical URL and share tags for one page. */
export function pageMetadata({ title, description, path, image = "/og/default.png", published }: Input): Metadata {
  const images = [{ url: image, width: 1200, height: 630, alt: title }];
  const shared = { title, description, url: path, siteName: site.libraryName, images };
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: published ? { ...shared, type: "article", publishedTime: published } : { ...shared, type: "website" },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}
