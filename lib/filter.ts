import type { Category, Command } from "@/data/commands";

export type Filter = "All" | Category;

function haystack(c: Command) {
  return [
    c.name, c.syntax, ...(c.aliases ?? []), c.category, c.title, c.summary,
    ...c.what, ...c.when, c.example.scenario, c.example.input, c.example.result,
    c.tip, c.note?.text ?? "", ...c.keywords,
  ].join(" ").toLowerCase();
}

/**
 * Every word must match somewhere. A query starting with "/" is treated as a
 * command lookup, so "/plan" doesn't return every card that mentions it.
 */
export function filterCommands(list: Command[], query: string, filter: Filter) {
  const q = query.trim().toLowerCase();
  const inCategory = list.filter((c) => filter === "All" || c.category === filter);
  if (!q) return inCategory;
  if (q.startsWith("/") && !q.includes(" ")) {
    return inCategory.filter((c) => [c.name, ...(c.aliases ?? [])].some((n) => n.startsWith(q)));
  }
  const words = q.split(/\s+/);
  return inCategory.filter((c) => {
    const text = haystack(c);
    return words.every((w) => text.includes(w));
  });
}
