import type { GuideContent } from "@/content/types";

/**
 * THE RESOURCE REGISTRY. Every guide on the site is listed here.
 * The library, guide pages, related guides, sitemap and page metadata all read from it.
 * See "Adding a guide" in README.md.
 */
export type Guide = {
  /** Permanent identifier, used by relatedIds. */
  id: string;
  /** The URL: /guides/<slug>. Don't change it after you've shared the link. */
  slug: string;
  title: string;
  /** Short name for breadcrumbs. */
  shortTitle: string;
  description: string;
  /** Separate several topics with " / ". */
  category: string;
  type:
    | "Guide"
    | "Practical Guide"
    | "Command Library"
    | "Toolkit"
    | "Playbook";
  /** YYYY-MM-DD */
  datePublished: string;
  tags: string[];
  relatedIds?: string[];
  featured?: boolean;
  /** false = draft: no page, not listed, not recommended, not in the sitemap. */
  published: boolean;
  /** Optional card visual: a few short lines of text, or an image in /public. */
  cover?: { lines: string[] } | { image: string; alt: string };
  /** Optional 1200x630 image in /public, used when the link is shared. */
  ogImage?: string;
} &
  /** Most guides: a content file rendered by the shared guide template. */
  (| { content: () => Promise<{ default: GuideContent }>; path?: never }
    /** A guide that already has its own custom page. */
    | { path: string; content?: never }
  );

export const guides: Guide[] = [
  {
    id: "claude-code-commands",
    slug: "claude-code-commands",
    title: "Claude Code Command Library",
    shortTitle: "Claude Code Commands",
    description:
      "A practical collection of useful Claude Code commands, what they do, and how to use them in your everyday development workflow.",
    category: "AI / Developer Tools",
    type: "Command Library",
    datePublished: "2026-11-29",
    tags: ["claude-code", "ai-tools", "development", "workflow"],
    relatedIds: ["answer-engine-optimization"],
    published: true,
    cover: { lines: ["/memory", "/agents", "/plan"] },
    ogImage: "/og/claude-code-commands.png",
    // Keeps its original address so links you've already shared still work.
    path: "/guides/claude-code-commands",
  },
  {
    id: "answer-engine-optimization",
    slug: "answer-engine-optimization",
    title: "The AEO Guide\u00a0— Answer Engine Optimization",
    shortTitle: "AEO",
    description:
      "Learn how Answer Engine Optimization works, how businesses can improve their visibility in AI-generated answers, and how to start implementing AEO for businesses or your own brand.",
    category: "AI / Marketing",
    type: "Practical Guide",
    datePublished: "2026-11-30",
    tags: ["aeo", "seo", "ai-tools", "business", "content"],
    relatedIds: ["claude-code-commands"],
    published: true,
    cover: { lines: ["“Who can build a website", "for my small business?”"] },
    ogImage: "/og/answer-engine-optimization.png",
    content: () => import("@/content/guides/answer-engine-optimization"),
  },
  {
    id: "ai-automation",
    slug: "ai-automation",
    title: "AI Automation: The Complete Beginner\u2019s Guide",
    shortTitle: "AI Automation",
    description:
      "Understand AI automation, explore real-world business use cases, discover the tools behind it, and learn how to start building systems that solve real problems.",
    category: "AI / Automation",
    type: "Practical Guide",
    datePublished: "2026-12-12",
    tags: ["ai-automation", "automation", "n8n", "business", "workflows"],
    relatedIds: ["answer-engine-optimization", "claude-code-commands"],
    featured: true,
    published: true,
    cover: { lines: ["Message in.", "AI sorts it.", "Team notified."] },
    ogImage: "/og/ai-automation.png",
    content: () => import("@/content/guides/ai-automation"),
  },
];
