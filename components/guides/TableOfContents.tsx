"use client";

import { useEffect, useRef, useState } from "react";

type Item = { id: string; nav: string };

/** Sticky sidebar on wide screens; a "where am I" bar on phones. */
export function TableOfContents({ items }: { items: Item[] }) {
  const [active, setActive] = useState(-1);
  const menu = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = 150;
      let current = -1;
      items.forEach((item, i) => {
        const el = document.getElementById(item.id);
        if (el && el.getBoundingClientRect().top <= line) current = i;
      });
      setActive(current);
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [items]);

  const list = (
    <ol>
      {items.map((item, i) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            aria-current={i === active ? "location" : undefined}
            onClick={() => { if (menu.current) menu.current.open = false; }}
          >
            <span aria-hidden="true">{i + 1}</span>
            {item.nav}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      <nav className="g-toc" aria-label="On this page">
        <p>On this page</p>
        {list}
      </nav>
      <details
        ref={menu}
        className="g-toc-mobile"
        onKeyDown={(e) => {
          if (e.key !== "Escape" || !menu.current?.open) return;
          menu.current.open = false;
          menu.current.querySelector("summary")?.focus();
        }}
      >
        <summary>
          <span>{active < 0 ? "On this page" : `${active + 1} of ${items.length}: ${items[active].nav}`}</span>
          <b>Contents</b>
        </summary>
        <nav aria-label="On this page">{list}</nav>
      </details>
    </>
  );
}
