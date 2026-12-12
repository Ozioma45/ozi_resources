import { profile } from "./profile";

/** Site-wide names. Your own details live in profile.ts. */
export const site = {
  /** Name of the whole resource library. */
  libraryName: "Ozi Resources",
  libraryDescription:
    "A collection of practical guides, tools, resources, and workflows I've put together to help you learn, work smarter, and make better use of technology.",
  title: "Claude Code Command Library",
  description:
    "A curated guide to the commands that make working with Claude Code easier, more efficient, and more intentional.",
  creator: profile.name,
  social: profile.social,
  lastChecked: "29 November 2026",
};

/**
 * The public address, used for canonical links, share images and the sitemap.
 * On Vercel this is detected automatically. Set NEXT_PUBLIC_SITE_URL to use a custom domain.
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");
