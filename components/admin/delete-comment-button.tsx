"use client";

import { useState, useTransition } from "react";

export function DeleteCommentButton({ action, note }: { action: () => Promise<void>; note?: string }) {
  const [confirming, setConfirming] = useState(false);
  const [pending, startTransition] = useTransition();

  if (!confirming) {
    return (
      <button
        type="button"
        onClick={() => setConfirming(true)}
        className="text-sm font-medium text-red-700 hover:underline"
      >
        Delete
      </button>
    );
  }

  return (
    <span className="inline-flex flex-wrap items-center gap-3 text-sm">
      {note ? <span className="w-full text-xs text-red-800">{note}</span> : null}
      <button
        type="button"
        disabled={pending}
        onClick={() => startTransition(() => action())}
        className="font-semibold text-red-700 hover:underline disabled:opacity-60"
      >
        {pending ? "Deleting…" : "Confirm"}
      </button>
      <button
        type="button"
        disabled={pending}
        onClick={() => setConfirming(false)}
        className="text-slate-500 hover:underline"
      >
        Cancel
      </button>
    </span>
  );
}
