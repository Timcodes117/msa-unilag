"use client";

import { useState } from "react";
import { fieldClass } from "@/lib/utils";

type LinkRow = { label: string; href: string };

export function LinksField({
  defaultLinks = [],
  heading = "Links",
  emptyHint = "Optional. Instagram, TikTok or a partner page.",
  addLabel = "Add link",
  labelName = "linkLabel",
  hrefName = "linkHref",
}: {
  /** Rows saved before may be null in the database. */
  defaultLinks?: LinkRow[] | null;
  heading?: string;
  emptyHint?: string;
  addLabel?: string;
  labelName?: string;
  hrefName?: string;
}) {
  const [rows, setRows] = useState<LinkRow[]>(defaultLinks ?? []);

  function update(index: number, key: keyof LinkRow, value: string) {
    setRows((current) => current.map((row, i) => (i === index ? { ...row, [key]: value } : row)));
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-slate-900">{heading}</p>
        <button
          type="button"
          onClick={() => setRows((current) => [...current, { label: "", href: "" }])}
          className="text-xs font-medium text-slate-600 hover:text-slate-900"
        >
          {addLabel}
        </button>
      </div>
      {rows.length === 0 ? (
        <p className="text-xs text-slate-500">{emptyHint}</p>
      ) : (
        <ul className="space-y-3">
          {rows.map((row, index) => (
            <li key={index} className="grid gap-2 sm:grid-cols-[1fr_2fr_auto]">
              <input
                name={labelName}
                value={row.label}
                onChange={(event) => update(index, "label", event.target.value)}
                placeholder="Label"
                className={fieldClass}
              />
              <input
                name={hrefName}
                value={row.href}
                onChange={(event) => update(index, "href", event.target.value)}
                placeholder="https://"
                className={fieldClass}
              />
              <button
                type="button"
                onClick={() => setRows((current) => current.filter((_, i) => i !== index))}
                className="h-11 rounded-2xl px-3 text-xs font-medium text-slate-500 hover:bg-slate-50 hover:text-slate-900"
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
