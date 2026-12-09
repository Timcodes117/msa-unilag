"use client";

import { Suspense } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useTransition } from "react";
import { fieldClass } from "@/lib/utils";

export function AdminSearch({ placeholder }: { placeholder: string }) {
  return (
    <Suspense fallback={<div className="h-[5.5rem] rounded-[28px] bg-white" />}>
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
    <div className="rounded-[28px] bg-white px-6 py-4 shadow-[0_8px_40px_-12px_rgba(15,23,42,0.08)]">
      <label className="block space-y-1.5 text-sm">
        <span className="font-medium text-slate-900">Search</span>
        <input
          defaultValue={params.get("q") ?? ""}
          placeholder={placeholder}
          className={fieldClass}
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
      {pending ? <p className="mt-2 text-xs text-slate-500">Filtering…</p> : null}
    </div>
  );
}
