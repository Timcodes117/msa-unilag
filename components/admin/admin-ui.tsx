import Link from "next/link";
import type { ReactNode } from "react";
import { Badge } from "@/components/ui/badge";
import { Button, ButtonLink } from "@/components/ui/button";
import { getSetupStatus, missingSettings, type SetupArea } from "@/lib/setup-status";
import type { Status } from "@/lib/types";
import { toAdminHref } from "@/lib/urls";
import { RowActions, type RowActionsProps } from "./row-actions";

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
    <header className="flex flex-wrap items-end justify-between gap-4 border-b border-slate-200 pb-5">
      <div>
        <h1 className="text-2xl font-semibold tracking-tight text-slate-900">{title}</h1>
        {description && <p className="mt-1 text-sm text-slate-500">{description}</p>}
      </div>
      {createLabel &&
        (createHref ? (
          <ButtonLink href={toAdminHref(createHref)} className="rounded-lg bg-slate-900 text-white">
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

/** Style for the link that opens a row: highlighted and underlined, so it reads as clickable. */
export const rowLinkClass =
  "-mx-1.5 rounded-md bg-blue-50/80 px-1.5 py-0.5 font-medium text-blue-800 underline decoration-blue-300 decoration-2 underline-offset-4 transition-colors hover:bg-blue-100 hover:decoration-blue-700 focus-visible:outline-2 focus-visible:outline-blue-600";

export function AdminTable<T extends { id: string }>({
  rows,
  columns,
  actions,
}: {
  rows: T[];
  columns: Column<T>[];
  /** Edit and Delete buttons at the end of each row. */
  actions?: (row: T) => RowActionsProps;
}) {
  const span = columns.length + (actions ? 1 : 0);
  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-slate-200 bg-slate-50 text-xs font-medium text-slate-500">
            {columns.map((column) => (
              <th key={column.header} className="px-6 py-4">
                {column.header}
              </th>
            ))}
            {actions ? (
              <th className="hidden px-6 py-4 text-right md:table-cell">
                <span className="sr-only">Actions</span>
              </th>
            ) : null}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {rows.length ? (
            rows.map((row) => (
              <tr key={row.id} className="transition-colors hover:bg-slate-50/80">
                {columns.map((column, index) => (
                  <td key={column.header} className="px-6 py-4 text-slate-700">
                    {column.cell(row)}
                    {/* On phones the buttons sit under the title, where they can be reached without scrolling sideways. */}
                    {actions && index === 0 ? (
                      <div className="mt-3 md:hidden">
                        <RowActions {...actions(row)} align="start" />
                      </div>
                    ) : null}
                  </td>
                ))}
                {actions ? (
                  <td className="hidden whitespace-nowrap px-6 py-3 text-right md:table-cell">
                    <RowActions {...actions(row)} />
                  </td>
                ) : null}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={span} className="px-6 py-10 text-center text-slate-500">
                Nothing here yet.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

/** Whether each part of the site is ready, for the overview panel and the warning banner. */
export function siteSetup() {
  const areas = getSetupStatus();
  const ready = (id: SetupArea["id"]) => areas.find((item) => item.id === id)?.ready ?? false;
  return {
    database: ready("database"),
    signIn: ready("sign-in"),
    emailSignIn: ready("email"),
    uploads: ready("uploads"),
    missing: missingSettings(areas),
  };
}

/** Shown only when something is missing, so a working site carries no banner. Names what is missing. */
export function NotConnectedNotice() {
  const { database, uploads, missing } = siteSetup();
  if (!missing.length) return null;
  const summary = !database
    ? "The database is not connected, so changes can’t be saved yet."
    : !uploads
      ? "Photo and file uploads are not set up yet; pasting a link still works."
      : "Email sign-in codes are not set up yet; the shared password still works.";
  return (
    <div role="status" className="rounded-xl border border-amber-200 bg-amber-50 px-5 py-3 text-sm text-amber-900">
      <p>
        {summary} Missing or wrong in the hosting settings:{" "}
        {missing.map((name, index) => (
          <span key={name}>
            {index ? ", " : null}
            <code className="rounded bg-amber-100 px-1 py-0.5 font-mono text-[12px]">{name}</code>
          </span>
        ))}
        .{" "}
        <Link href={toAdminHref("/admin/setup")} className="font-medium underline underline-offset-2">
          See what each one is and where to get it →
        </Link>
      </p>
    </div>
  );
}

/** Label and value rows separated by hairlines, for a side panel. */
export function DetailList({ title, rows, children }: { title?: string; rows: { label: string; value: ReactNode }[]; children?: ReactNode }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white">
      {title ? <h2 className="border-b border-slate-200 px-5 py-3.5 text-sm font-semibold text-slate-900">{title}</h2> : null}
      <dl className="divide-y divide-slate-100 px-5">
        {rows.map((row) => (
          <div key={row.label} className="flex items-center justify-between gap-4 py-3 text-sm">
            <dt className="text-slate-500">{row.label}</dt>
            <dd className="min-w-0 truncate text-right font-medium text-slate-900">{row.value}</dd>
          </div>
        ))}
      </dl>
      {children ? <div className="border-t border-slate-200 px-5 py-4">{children}</div> : null}
    </section>
  );
}
