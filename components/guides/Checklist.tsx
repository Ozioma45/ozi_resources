"use client";

import { useEffect, useState } from "react";

export type ChecklistGroup = {
  title: string;
  items: { id: string; text: string }[];
};

/** Ticks are saved in the reader's own browser. Nothing is sent anywhere. */
export function Checklist({
  storageKey,
  groups,
  progressLabel = "Audit progress",
  note = "Your ticks stay in this browser only. Reset before auditing a different business.",
}: {
  storageKey: string;
  groups: ChecklistGroup[];
  progressLabel?: string;
  note?: string;
}) {
  const [done, setDone] = useState<Set<string>>(new Set());
  const [confirming, setConfirming] = useState(false);
  const ids = groups.flatMap((g) => g.items.map((i) => i.id));

  // Read after mount so the server and first browser render match.
  useEffect(() => {
    try {
      const saved: unknown = JSON.parse(
        localStorage.getItem(storageKey) ?? "[]",
      );
      if (Array.isArray(saved))
        setDone(
          new Set(saved.filter((x): x is string => typeof x === "string")),
        );
    } catch {}
  }, [storageKey]);

  const save = (next: Set<string>) => {
    setDone(next);
    try {
      localStorage.setItem(storageKey, JSON.stringify([...next]));
    } catch {}
  };
  const count = ids.filter((id) => done.has(id)).length;

  return (
    <div className="g-checklist">
      <div className="g-progress">
        <p role="status">
          <strong>
            {count} of {ids.length}
          </strong>{" "}
          checked
        </p>
        <progress value={count} max={ids.length} aria-label={progressLabel} />
        {/* Two taps to clear. Built into the page because some in-app browsers block pop-ups. */}
        <button
          type="button"
          disabled={count === 0}
          onBlur={() => setConfirming(false)}
          onClick={(e) => {
            if (!confirming) {
              e.currentTarget.focus();
              setConfirming(true);
              return;
            }
            save(new Set());
            setConfirming(false);
          }}
        >
          {confirming ? "Clear all?" : "Reset"}
        </button>
      </div>
      {groups.map((g) => (
        <fieldset key={g.title}>
          <legend>
            {g.title}{" "}
            <span>
              {g.items.filter((i) => done.has(i.id)).length}/{g.items.length}
            </span>
          </legend>
          {g.items.map((item) => (
            <label key={item.id}>
              <input
                type="checkbox"
                checked={done.has(item.id)}
                onChange={() => {
                  const next = new Set(done);
                  if (!next.delete(item.id)) next.add(item.id);
                  save(next);
                }}
              />
              <span>{item.text}</span>
            </label>
          ))}
        </fieldset>
      ))}
      <p className="g-small">{note}</p>
    </div>
  );
}
