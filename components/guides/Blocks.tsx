import type { ReactNode } from "react";
import { CopyButton } from "../CopyButton";

/** Highlighted block. "insight" for key ideas, "warning" for limits, "action" for next steps. */
export function Callout({ title, tone = "insight", children }: { title: string; tone?: "insight" | "warning" | "action"; children: ReactNode }) {
  return (
    <div className="g-callout" data-tone={tone}>
      <p className="g-callout-title">{title}</p>
      <div>{children}</div>
    </div>
  );
}

/** A table on wide screens; labelled stacked rows on phones. The first cell names the row. */
export function DataTable({ caption, columns, rows }: { caption: string; columns: string[]; rows: ReactNode[][] }) {
  return (
    <div className="g-table-wrap">
      <table className="g-table" role="table">
        <caption>{caption}</caption>
        <thead role="rowgroup">
          <tr role="row">{columns.map((c) => <th key={c} scope="col" role="columnheader">{c}</th>)}</tr>
        </thead>
        <tbody role="rowgroup">
          {rows.map((row, r) => (
            <tr key={r} role="row">
              {row.map((cell, i) =>
                i === 0 ? (
                  <th key={i} scope="row" role="rowheader">{cell}</th>
                ) : (
                  <td key={i} role="cell"><span className="g-cell-label" aria-hidden="true">{columns[i]}</span>{cell}</td>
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

export function Steps({ items }: { items: { title: string; text: ReactNode }[] }) {
  return (
    <ol className="g-steps">
      {items.map((s) => (
        <li key={s.title}>
          <p><strong>{s.title}</strong></p>
          <div>{s.text}</div>
        </li>
      ))}
    </ol>
  );
}

export function Compare({ before, after }: { before: { title: string; items: string[] }; after: { title: string; items: string[] } }) {
  return (
    <div className="g-compare">
      {[before, after].map((side, i) => (
        <div key={side.title} data-side={i === 0 ? "before" : "after"}>
          <h4>{side.title}</h4>
          <ul>{side.items.map((x) => <li key={x}>{x}</li>)}</ul>
        </div>
      ))}
    </div>
  );
}

/** A simple left-to-right (top-to-bottom on phones) process diagram. */
export function Flow({ label, steps }: { label: string; steps: { title: string; text: string }[] }) {
  return (
    <figure className="g-flow">
      <ol>{steps.map((s) => <li key={s.title}><strong>{s.title}</strong><span>{s.text}</span></li>)}</ol>
      <figcaption>{label}</figcaption>
    </figure>
  );
}
