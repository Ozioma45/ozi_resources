# Resource Library

Guides that go with your videos. Next.js (App Router), TypeScript, Tailwind CSS v4.
No backend, database or CMS.

## Pages
| URL | What it is |
| --- | --- |
| `/` | Home page: intro, about, recent guides, follow / freelance cards |
| `/guides` | The library of all published guides |
| `/guides/answer-engine-optimization` | The AEO guide |
| `/guides/claude-code-commands` | The Claude Code Command Library (moved here from `/`) |

## Before you publish
Edit `data/profile.ts`: your name, photo (`public/ozioma.jpg`), email, portfolio link, topics and `social.url` (your Instagram/TikTok link; until it is set the handle shows as plain text).
On Vercel, share links, canonical URLs and the sitemap use your production domain automatically.
To force a custom domain, set `NEXT_PUBLIC_SITE_URL` (for example `https://example.com`).

## Run and deploy (Node 20.9 or newer)
    npm install
    npm run typecheck
    npm run build
    npm run dev          # http://localhost:3000

Commit the `package-lock.json` that `npm install` creates. Push to GitHub, then import at https://vercel.com/new.

## Adding a guide
**1. Create the content file** `content/guides/ai-tools.tsx`:

```tsx
import { Callout } from "@/components/guides/Blocks";
import type { GuideContent } from "@/content/types";

const content: GuideContent = {
  standfirst: "One or two sentences shown under the title.",
  sections: [
    {
      id: "start-here",          // unique; becomes the link #start-here
      nav: "Start here",         // short label for the contents list
      title: "Start here",
      body: (
        <>
          <p>Your text.</p>
          <Callout title="Key idea">Something to remember.</Callout>
        </>
      ),
    },
  ],
  // Optional: intro, sources, lastChecked
};

export default content;
```

**2. Add an entry** to the `guides` list in `data/guides.ts`:

```ts
{
  id: "ai-tools",
  slug: "ai-tools",
  title: "AI Tools Worth Knowing",
  shortTitle: "AI Tools",
  description: "What the guide helps the reader do.",
  category: "AI / Productivity",
  type: "Toolkit",              // Guide, Practical Guide, Command Library, Toolkit or Playbook
  datePublished: "2026-12-07",
  tags: ["ai-tools", "business"],
  relatedIds: ["answer-engine-optimization"],   // optional
  published: false,             // set to true when ready
  content: () => import("@/content/guides/ai-tools"),
},
```

**3. Set `published: true`**, run `npm run build`, then push.

The guide then gets its own page, a library card, page metadata, a sitemap entry and related-guide links.

Optional fields:
- `featured: true` lists the guide first. Otherwise the newest comes first.
- `cover`: `{ lines: ["..."] }` for a text cover, or `{ image: "/covers/x.png", alt: "..." }`.
  Put the file in `public/`.
- `ogImage`: a 1200x630 PNG in `public/og/`, shown when the link is shared. Without it, `default.png` is used.

Don't change a `slug` after sharing its link. A draft (`published: false`) has no page and appears nowhere.

**Related guides:** your `relatedIds` come first. Other guides qualify if they share a category topic
or at least two tags. Up to three are shown.

**A guide with a custom page** (like the command library): create the route under `app/`, and give its
entry a `path` instead of `content`. Add `<RelatedGuides id="your-id" />` and call `pageMetadata` in that page.

## Building blocks (`components/guides/`)
`Callout`, `DataTable`, `ExampleBlock`, `Steps`, `Compare` and `Flow` are in `Blocks.tsx`.
`Checklist` saves ticks in the reader's browser; give each one its own `storageKey`.
The contents list appears when a guide has more than three sections.

## Command library
Edit `data/commands.ts`. When you re-check commands, update `lastChecked` in `data/site.ts`.
Each command has its own link, for example `/#cmd-rewind`.
