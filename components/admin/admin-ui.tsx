import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { Status } from "@/lib/types";

export function AdminPageHeader({
  title,
  description,
  createLabel,
}: {
  title: string;
  description?: string;
  createLabel?: string;
}) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
        {description && <p className="mt-2 max-w-xl text-sm text-muted-foreground">{description}</p>}
      </div>
      {createLabel && (
        <Button disabled title="Available once the database is connected">
          {createLabel}
        </Button>
      )}
    </div>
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
    <div className="overflow-x-auto rounded-[1.75rem] bg-white shadow-card">
      <table className="w-full text-left text-sm">
        <thead className="text-muted-foreground">
          <tr>
            {columns.map((column) => (
              <th key={column.header} className="px-5 py-4 font-medium">
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {rows.length ? (
            rows.map((row) => (
              <tr key={row.id}>
                {columns.map((column) => (
                  <td key={column.header} className="px-5 py-4">
                    {column.cell(row)}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length} className="px-5 py-10 text-center text-muted-foreground">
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
    <p className="mb-6 rounded-[1.25rem] border border-border bg-white px-5 py-3 text-sm text-ink/80">
      Showing placeholder data. Creating and editing will be enabled once the database is connected.
    </p>
  );
}
