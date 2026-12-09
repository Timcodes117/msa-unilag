import type { ReactNode } from "react";
import Link from "next/link";
import { toAdminHref } from "@/lib/urls";

export function EditorCard({ children }: { children: ReactNode }) {
  return (
    <div className="space-y-5 rounded-[28px] bg-white p-6 shadow-[0_8px_40px_-12px_rgba(15,23,42,0.08)]">
      {children}
    </div>
  );
}

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="block space-y-1.5 text-sm">
      <span className="font-medium text-slate-900">{label}</span>
      {children}
      {hint ? <span className="block text-xs text-slate-500">{hint}</span> : null}
    </label>
  );
}

export function EditorHeader({
  backHref,
  backLabel,
  title,
  status,
}: {
  backHref: string;
  backLabel: string;
  title: string;
  status?: "draft" | "published";
}) {
  return (
    <header className="rounded-[28px] bg-white px-6 py-5 shadow-[0_8px_40px_-12px_rgba(15,23,42,0.08)]">
      <Link href={toAdminHref(backHref)} className="text-xs font-medium text-slate-500 hover:text-slate-900">
        ← {backLabel}
      </Link>
      <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">{title}</h1>
        {status ? (
          <span
            className={`rounded-full px-3 py-1 text-xs font-medium ${
              status === "published" ? "bg-emerald-50 text-emerald-800" : "bg-amber-50 text-amber-800"
            }`}
          >
            {status === "published" ? "Published" : "Draft"}
          </span>
        ) : null}
      </div>
    </header>
  );
}
