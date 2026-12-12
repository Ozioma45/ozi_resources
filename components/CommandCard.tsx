import type { Command } from "@/data/commands";
import { CopyButton } from "./CopyButton";

type Props = { command: Command; number: number; open: boolean; onToggle: () => void };

export function CommandCard({ command: c, number, open, onToggle }: Props) {
  const panelId = `panel-${c.slug}`;
  return (
    <article id={`cmd-${c.slug}`} className="card" data-open={open} aria-labelledby={`name-${c.slug}`}>
      {/* The whole header toggles for mouse and touch; the button covers keyboard and screen readers. */}
      <div className="card-head" onClick={() => { if (!window.getSelection()?.toString()) onToggle(); }}>
        <span className="card-num" aria-hidden="true">{String(number).padStart(2, "0")}</span>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <h3 id={`name-${c.slug}`} className="card-name">{c.name}</h3>
            <span className="tag">{c.category}</span>
            {c.featured && <span className="featured">Featured</span>}
          </div>
          <p className="card-title">{c.title}</p>
          <p className="card-summary">{c.summary}</p>
        </div>
        <button
          type="button"
          className="toggle"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={(e) => { e.stopPropagation(); onToggle(); }}
        >
          <span>{open ? "Close" : "Learn more"}</span>
          <span className="sr-only"> about {c.name}</span>
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true">
            <path d="M1.5 6h9" stroke="currentColor" strokeWidth="1.6" />
            {!open && <path d="M6 1.5v9" stroke="currentColor" strokeWidth="1.6" />}
          </svg>
        </button>
      </div>

      <div id={panelId} className="panel" hidden={!open}>
        <div className="syntax">
          <div className="min-w-0">
            <code>{c.syntax}</code>
            {c.aliases && <p>Also works: {c.aliases.join(", ")}</p>}
          </div>
          <CopyButton text={c.name} label="Copy command" what={c.name} />
        </div>

        <section className="row">
          <h4>What it does</h4>
          <div>{c.what.map((p) => <p key={p}>{p}</p>)}</div>
        </section>
        <section className="row">
          <h4>When to use it</h4>
          <ul>{c.when.map((w) => <li key={w}>{w}</li>)}</ul>
        </section>
        <section className="row">
          <h4>Example</h4>
          <div>
            <p>{c.example.scenario}</p>
            <div className="example">
              <pre><code>{c.example.input}</code></pre>
              <CopyButton
                text={c.example.input}
                label="Copy example"
                what={`example for ${c.name}`}
              />
            </div>
            <p className="muted">{c.example.result}</p>
          </div>
        </section>
        <section className="row">
          <h4>Tip</h4>
          <div><p>{c.tip}</p></div>
        </section>
        {c.note && (
          <aside className="note">
            <strong>{c.note.label}.</strong> {c.note.text}
          </aside>
        )}
        <p className="docs">
          <a href={c.docs} target="_blank" rel="noreferrer">
            Official documentation<span className="sr-only"> for {c.name} (opens in a new tab)</span>
          </a>
        </p>
      </div>
    </article>
  );
}
