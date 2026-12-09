import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Button, ButtonLink } from "@/components/ui/button";
import type { Status } from "@/lib/types";
import { toAdminHref } from "@/lib/urls";

export function AdminPageHeader({
  title,
  description,
  createLabel,
  createHref,
}: {
  title: string;
  description?: string;
  createLabel?: string;
  createHref?: string;
}) {
  return (
    <header className="flex flex-wrap items-start justify-between gap-4 rounded-[28px] bg-white px-6 py-5 shadow-[0_8px_40px_-12px_rgba(15,23,42,0.08)]">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">{title}</h1>
        {description && <p className="mt-1 text-sm text-slate-500">{description}</p>}
      </div>
      {createLabel &&
        (createHref ? (
          <ButtonLink href={toAdminHref(createHref)} className="rounded-full bg-slate-900 text-white">
            {createLabel}
          </ButtonLink>
        ) : (
          <Button disabled title="Available once the database is connected" className="rounded-full bg-slate-900 text-white">
            {createLabel}
          </Button>
        ))}
    </header>
  );
}

export function StatusBadge({ status }: { status: Status }) {
  return status === "published" ? (
    <Badge tone="success">Published</Badge>
  ) : (
    <Badge tone="warning">Draft</Badge>
  );
}

export type Column<T> = { header: string; cell: (row: T) => ReactNode };

export function AdminTable<T extends { id: string }>({
  rows,
  columns,
}: {
  rows: T[];
  columns: Column<T>[];
}) {
  return (
    <div className="overflow-hidden rounded-[28px] bg-white shadow-[0_8px_40px_-12px_rgba(15,23,42,0.08)]">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-slate-100 bg-slate-50/50 text-xs font-semibold uppercase tracking-wide text-slate-400">
            {columns.map((column) => (
              <th key={column.header} className="px-6 py-4">
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-50">
          {rows.length ? (
            rows.map((row) => (
              <tr key={row.id}>
                {columns.map((column) => (
                  <td key={column.header} className="px-6 py-4 text-slate-700">
                    {column.cell(row)}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length} className="px-6 py-10 text-center text-slate-500">
                Nothing here yet.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export function NotConnectedNotice() {
  return (
    <p className="rounded-[28px] bg-white px-6 py-4 text-sm text-slate-600 shadow-[0_8px_40px_-12px_rgba(15,23,42,0.08)]">
      {process.env.MONGODB_URI?.trim()
        ? process.env.R2_PUBLIC_BASE_URL?.trim()
          ? "Database and file storage are connected. Uploads go to Cloudflare R2."
          : "Database is connected. Set R2_PUBLIC_BASE_URL so uploads go to the faculty R2 bucket."
        : "Database is not connected. Set MONGODB_URI to save changes. Until then the site shows the built-in launch content."}
    </p>
  );
}
