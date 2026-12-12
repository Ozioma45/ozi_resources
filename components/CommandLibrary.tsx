"use client";

import { useCallback, useEffect, useState } from "react";
import { categories, commands } from "@/data/commands";
import { filterCommands, type Filter } from "@/lib/filter";
import { CommandCard } from "./CommandCard";

const filters: Filter[] = ["All", ...categories];
const numbered = commands.map((command, i) => ({ command, number: i + 1 }));

export function CommandLibrary() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<Filter>("All");
  const [open, setOpen] = useState<Set<string>>(new Set());
  const [target, setTarget] = useState<{ slug: string } | null>(null);

  const matches = new Set(filterCommands(commands, query, filter).map((c) => c.slug));
  const visible = numbered.filter((n) => matches.has(n.command.slug));
  const allOpen = visible.length > 0 && visible.every((n) => open.has(n.command.slug));

  const reset = () => { setQuery(""); setFilter("All"); };

  /** Open a command and scroll to it, clearing any filter that would hide it. */
  const jump = useCallback((slug: string) => {
    if (!commands.some((c) => c.slug === slug)) return;
    setQuery("");
    setFilter("All");
    setOpen((prev) => new Set(prev).add(slug));
    setTarget({ slug });
  }, []);

  // Runs after React has rendered the card, so the scroll target exists.
  useEffect(() => {
    if (!target) return;
    const el = document.getElementById(`cmd-${target.slug}`);
    el?.scrollIntoView({ block: "start" });
    el?.querySelector<HTMLButtonElement>(".toggle")?.focus({ preventScroll: true });
  }, [target]);

  // Handles links anywhere on the page, plus shared URLs such as /#cmd-plan.
  useEffect(() => {
    const fromHash = (hash: string) => { if (hash.startsWith("#cmd-")) jump(hash.slice(5)); };
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element).closest?.('a[href^="#cmd-"]');
      if (!link) return;
      e.preventDefault();
      const hash = link.getAttribute("href")!;
      try { history.pushState(null, "", hash); } catch {}
      fromHash(hash);
    };
    const onPop = () => fromHash(window.location.hash);
    onPop();
    document.addEventListener("click", onClick);
    window.addEventListener("popstate", onPop);
    window.addEventListener("hashchange", onPop);
    return () => {
      document.removeEventListener("click", onClick);
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("hashchange", onPop);
    };
  }, [jump]);

  const toggle = (slug: string) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (!next.delete(slug)) next.add(slug);
      return next;
    });

  const toggleAll = () =>
    setOpen((prev) => {
      const next = new Set(prev);
      visible.forEach((n) => (allOpen ? next.delete(n.command.slug) : next.add(n.command.slug)));
      return next;
    });

  const groups = [
    { heading: "The five from the video", items: visible.filter((n) => n.command.featured) },
    { heading: "Ten more worth knowing", items: visible.filter((n) => !n.command.featured) },
  ].filter((g) => g.items.length > 0);

  return (
    <>
      <nav aria-label="Jump to a command" className="index">
        <ol>
          {numbered.map(({ command: c, number }) => (
            <li key={c.slug} data-featured={c.featured ? "true" : undefined}>
              <a href={`#cmd-${c.slug}`}>
                <span aria-hidden="true">{String(number).padStart(2, "0")}</span>
                <code>{c.name}</code>
              </a>
            </li>
          ))}
        </ol>
        <p><i aria-hidden="true" /> Featured in the video</p>
      </nav>

      <div className="toolbar">
        <div className="search">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <circle cx="7" cy="7" r="5" stroke="currentColor" strokeWidth="1.5" />
            <path d="m11 11 3.5 3.5" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          <label htmlFor="search" className="sr-only">Search commands</label>
          <input
            id="search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Escape") setQuery(""); }}
            placeholder="Search: undo, bugs, context…"
            autoComplete="off"
            autoCapitalize="off"
            spellCheck={false}
            enterKeyHint="search"
          />
          {query && (
            <button type="button" onClick={() => { setQuery(""); document.getElementById("search")?.focus(); }}>
              Clear<span className="sr-only"> search</span>
            </button>
          )}
        </div>
        <div className="filters" role="group" aria-label="Filter by category">
          {filters.map((f) => (
            <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>{f}</button>
          ))}
        </div>
      </div>

      <div className="results-bar">
        <p role="status">
          {visible.length === commands.length ? `All ${commands.length} commands` : `${visible.length} of ${commands.length} commands`}
        </p>
        {visible.length > 0 && (
          <button type="button" onClick={toggleAll}>{allOpen ? "Collapse all" : "Expand all"}</button>
        )}
      </div>

      {groups.map((g) => (
        <section key={g.heading} className="group" aria-label={g.heading}>
          <p className="group-heading" aria-hidden="true">{g.heading}</p>
          <div className="list">
            {g.items.map(({ command, number }) => (
              <CommandCard
                key={command.slug}
                command={command}
                number={number}
                open={open.has(command.slug)}
                onToggle={() => toggle(command.slug)}
              />
            ))}
          </div>
        </section>
      ))}

      {visible.length === 0 && (
        <div className="empty">
          <h3>No commands match {query.trim() ? `“${query.trim()}”` : "this filter"}</h3>
          <p>
            {filter !== "All" && `You're searching only in ${filter}. `}
            Try a task word such as “undo”, “review” or “memory”.
          </p>
          <div>
            {filter !== "All" && query.trim() && (
              <button type="button" onClick={() => setFilter("All")}>Search all categories</button>
            )}
            <button type="button" onClick={() => { reset(); document.getElementById("search")?.focus(); }}>
              Show all commands
            </button>
          </div>
        </div>
      )}
    </>
  );
}
