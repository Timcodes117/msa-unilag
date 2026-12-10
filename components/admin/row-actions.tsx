"use client";

import Link from "next/link";
import { unstable_rethrow } from "next/navigation";
import { useState, useTransition } from "react";

export type RowActionsProps = {
  editHref?: string;
  /** A bound Server Action that deletes this row. Leave out where a row can't be deleted. */
  deleteAction?: () => Promise<void>;
  /** e.g. "this announcement" */
  deleteLabel?: string;
};

const button =
  "inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors disabled:opacity-60";

function Icon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d={d} />
    </svg>
  );
}

/** Edit and Delete for one table row. Delete asks once more before it acts. */
export function RowActions({
  editHref,
  deleteAction,
  deleteLabel = "this item",
  align = "end",
}: RowActionsProps & { align?: "start" | "end" }) {
  const justify = align === "start" ? "justify-start" : "justify-end";
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  if (confirming && deleteAction) {
    return (
      <div className={`flex flex-wrap items-center ${justify} gap-2`} role="group" aria-label={`Delete ${deleteLabel}?`}>
        <span className="text-xs font-medium text-red-800">Delete {deleteLabel}?</span>
        <button
          type="button"
          disabled={pending}
          onClick={() =>
            startTransition(async () => {
              try {
                setError(null);
                await deleteAction();
              } catch (caught) {
                // The redirect back to the list after a successful delete is not an error.
                unstable_rethrow(caught);
                setError("Couldn’t delete it. Open it and try again.");
                setConfirming(false);
              }
            })
          }
          className={`${button} border-red-700 bg-red-700 text-white hover:bg-red-800`}
        >
          {pending ? "Deleting…" : "Yes, delete"}
        </button>
        <button
          type="button"
          disabled={pending}
          onClick={() => setConfirming(false)}
          className={`${button} border-slate-200 bg-white text-slate-700 hover:bg-slate-50`}
        >
          Cancel
        </button>
      </div>
    );
  }

  return (
    <div className={`flex flex-col gap-1 ${align === "start" ? "items-start" : "items-end"}`}>
      <div className={`flex items-center ${justify} gap-2`}>
        {editHref ? (
          <Link href={editHref} className={`${button} border-blue-200 bg-blue-50 text-blue-800 hover:bg-blue-100`}>
            <Icon d="M4 20h4L19 9l-4-4L4 16v4zM14 6l4 4" />
            Edit
          </Link>
        ) : null}
        {deleteAction ? (
          <button
            type="button"
            onClick={() => setConfirming(true)}
            className={`${button} border-red-200 bg-white text-red-700 hover:bg-red-50`}
          >
            <Icon d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />
            Delete
          </button>
        ) : null}
      </div>
      {error ? <p className="text-xs text-red-700">{error}</p> : null}
    </div>
  );
}
