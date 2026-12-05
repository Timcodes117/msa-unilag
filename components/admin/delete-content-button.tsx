"use client";

import { useState, useTransition } from "react";
import { Button } from "@/components/ui/button";

export function DeleteContentButton({
  action,
  label,
}: {
  action: () => Promise<void>;
  label: string;
}) {
  const [open, setOpen] = useState(false);
  const [pending, startTransition] = useTransition();

  return (
    <div className="rounded-[28px] bg-white p-6 shadow-[0_8px_40px_-12px_rgba(15,23,42,0.08)]">
      <p className="text-sm font-medium text-slate-900">Delete</p>
      <p className="mt-1 text-sm text-slate-500">This removes {label} from the dashboard and the public site.</p>
      {open ? (
        <div className="mt-4 rounded-2xl bg-red-50 px-4 py-4">
          <p className="text-sm font-medium text-red-900">Delete {label}? This cannot be undone.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button
              type="button"
              disabled={pending}
              onClick={() => startTransition(() => action())}
              className="bg-red-700 text-white hover:bg-red-800"
            >
              {pending ? "Deleting…" : "Yes, delete"}
            </Button>
            <Button type="button" variant="secondary" disabled={pending} onClick={() => setOpen(false)}>
              Cancel
            </Button>
          </div>
        </div>
      ) : (
        <Button type="button" variant="secondary" className="mt-4" onClick={() => setOpen(true)}>
          Delete
        </Button>
      )}
    </div>
  );
}
