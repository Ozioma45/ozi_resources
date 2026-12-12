import type { ReactNode } from "react";
import { CopyButton } from "../CopyButton";

/** Highlighted block. "insight" for key ideas, "warning" for limits, "action" for next steps. */
export function Callout({
  title,
  tone = "insight",
  children,
}: {
  title: string;
  tone?: "insight" | "warning" | "action";
  children: ReactNode;
}) {
  return (
    <div className="g-callout" data-tone={tone}>
      <p className="g-callout-title">{title}</p>
      <div>{children}</div>
    </div>
  );
}

/** A table on wide screens; labelled stacked rows on phones. The first cell names the row. */
export function DataTable({
  caption,
  columns,
  rows,
}: {
  caption: string;
  columns: string[];
  rows: ReactNode[][];
}) {
  return (
    <div className="g-table-wrap">
      <table className="g-table" role="table">
        <caption>{caption}</caption>
        <thead role="rowgroup">
          <tr role="row">
            {columns.map((c) => (
              <th key={c} scope="col" role="columnheader">
                {c}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup">
          {rows.map((row, r) => (
            <tr key={r} role="row">
              {row.map((cell, i) =>
                i === 0 ? (
                  <th key={i} scope="row" role="rowheader">
                    {cell}
                  </th>
                ) : (
                  <td key={i} role="cell">
                    <span className="g-cell-label" aria-hidden="true">
                      {columns[i]}
                    </span>
                    {cell}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** A copyable prompt or template. */
export function ExampleBlock({ label, text }: { label: string; text: string }) {
  return (
    <figure className="g-example">
      <figcaption>{label}</figcaption>
      <div className="example">
        <pre>{text}</pre>
        <CopyButton text={text} label="Copy" what={label} />
      </div>
    </figure>
  );
}

export function Steps({
  items,
}: {
  items: { title: string; text: ReactNode }[];
}) {
  return (
    <ol className="g-steps">
      {items.map((s) => (
        <li key={s.title}>
          <p>
            <strong>{s.title}</strong>
          </p>
          <div>{s.text}</div>
        </li>
      ))}
    </ol>
  );
}

export function Compare({
  before,
  after,
}: {
  before: { title: string; items: string[] };
  after: { title: string; items: string[] };
}) {
  return (
    <div className="g-compare">
      {[before, after].map((side, i) => (
        <div key={side.title} data-side={i === 0 ? "before" : "after"}>
          <h4>{side.title}</h4>
          <ul>
            {side.items.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

/** A simple left-to-right (top-to-bottom on phones) process diagram. */
export function Flow({
  label,
  steps,
}: {
  label: string;
  steps: { title: string; text: string }[];
}) {
  return (
    <figure
      className="g-flow"
      data-long={steps.length > 4 ? "true" : undefined}
    >
      <ol>
        {steps.map((s) => (
          <li key={s.title}>
            <strong>{s.title}</strong>
            <span>{s.text}</span>
          </li>
        ))}
      </ol>
      <figcaption>{label}</figcaption>
    </figure>
  );
}

/** Says who a passage is written for. */
export function Audience({ who }: { who: "owners" | "builders" | "both" }) {
  const text =
    who === "owners"
      ? "For business owners"
      : who === "builders"
        ? "For people learning to build"
        : "For everyone";
  return (
    <p className="g-aud" data-who={who}>
      {text}
    </p>
  );
}

/** Expandable question and answer. Uses the browser's own details element, so it works without scripts. */
export function Faq({ items }: { items: { q: string; a: ReactNode }[] }) {
  return (
    <div className="g-faq">
      {items.map((it) => (
        <details key={it.q}>
          <summary>{it.q}</summary>
          <div>{it.a}</div>
        </details>
      ))}
    </div>
  );
}

/** Small cards for tools or resources. `href` is optional. */
export function ToolCards({
  items,
}: {
  items: { name: string; tag: string; text: ReactNode; href?: string }[];
}) {
  return (
    <div className="g-tools">
      {items.map((t) => (
        <div key={t.name} className="g-tool">
          <p className="g-tools-tag">{t.tag}</p>
          <p className="g-tools-name">
            {t.href ? (
              <a href={t.href} target="_blank" rel="noreferrer">
                {t.name}
              </a>
            ) : (
              t.name
            )}
          </p>
          <div>{t.text}</div>
        </div>
      ))}
    </div>
  );
}

/** One business use case: problem, manual way, automation, benefit, and where people stay involved. */
export function UseCase({
  title,
  problem,
  manual,
  automation,
  benefit,
  human,
}: {
  title: string;
  problem: ReactNode;
  manual: ReactNode;
  automation: ReactNode;
  benefit: ReactNode;
  human: ReactNode;
}) {
  const rows: [string, ReactNode][] = [
    ["The problem", problem],
    ["How it’s done by hand", manual],
    ["The automation", automation],
    ["The benefit", benefit],
    ["Where people stay involved", human],
  ];
  return (
    <div className="g-usecase">
      <h3>{title}</h3>
      <dl>
        {rows.map(([k, v]) => (
          <div
            key={k}
            data-key={k === "Where people stay involved" ? "human" : undefined}
          >
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
