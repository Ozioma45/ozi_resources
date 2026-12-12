import { guides, type Guide } from "@/data/guides";

/** Published guides: featured first, then newest first. */
export function publishedGuides(all: Guide[] = guides): Guide[] {
  return all
    .filter((g) => g.published)
    .sort((a, b) => Number(!!b.featured) - Number(!!a.featured) || b.datePublished.localeCompare(a.datePublished));
}

/** Guides with their own custom page set `path`. All others use /guides/<slug>. */
export const guideHref = (g: Guide) => g.path ?? `/guides/${g.slug}`;

export const getGuide = (id: string) => guides.find((g) => g.id === id);

/**
 * Picks recommendations from metadata only. Hand-picked relatedIds always win.
 * Otherwise a guide needs a shared category topic or two shared tags, so one
 * loose tag in common is not enough to be recommended.
 */
export function relatedGuides(id: string, limit = 3, all: Guide[] = guides): Guide[] {
  const current = all.find((g) => g.id === id);
  if (!current) return [];
  const topics = (g: Guide) => g.category.toLowerCase().split("/").map((t) => t.trim());
  const shared = (a: string[], b: string[]) => a.filter((x) => b.includes(x)).length;

  return publishedGuides(all)
    .filter((g) => g.id !== id)
    .map((g) => {
      const pick = current.relatedIds?.indexOf(g.id) ?? -1;
      const score =
        (pick >= 0 ? 100 - pick : 0) +
        shared(topics(current), topics(g)) * 3 +
        shared(current.tags, g.tags) * 2;
      return { g, score };
    })
    .filter((r) => r.score >= 3)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((r) => r.g);
}

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })
    .format(new Date(`${iso}T00:00:00Z`));
