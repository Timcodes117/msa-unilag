"use client";

import { Suspense } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";

export function AdminSearch({ placeholder }: { placeholder: string }) {
  return (
    <Suspense fallback={<div className="h-10" />}>
      <AdminSearchField placeholder={placeholder} />
    </Suspense>
  );
}

function AdminSearchField({ placeholder }: { placeholder: string }) {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const [pending, startTransition] = useTransition();

  return (
    <div className="flex items-center gap-3">
      <label className="relative block w-full max-w-sm text-sm">
        <span className="sr-only">Search</span>
        <svg viewBox="0 0 24 24" className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-400" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
          <circle cx="11" cy="11" r="6.5" />
          <path d="m16 16 4 4" strokeLinecap="round" />
        </svg>
        <input
          type="search"
          defaultValue={params.get("q") ?? ""}
          placeholder={placeholder}
          className="h-10 w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:border-slate-900"
          onChange={(event) => {
            const value = event.target.value.trim();
            const next = new URLSearchParams(params.toString());
            if (value) next.set("q", value);
            else next.delete("q");
            const query = next.toString();
            startTransition(() => router.replace(query ? `${pathname}?${query}` : pathname));
          }}
        />
      </label>
      {pending ? <p className="text-xs text-slate-500">Filtering…</p> : null}
    </div>
  );
}
