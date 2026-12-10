import type { Metadata } from "next";
import Link from "next/link";
import { AdminSearch } from "@/components/admin/admin-search";
import { AdminPageHeader, AdminTable, NotConnectedNotice, rowLinkClass } from "@/components/admin/admin-ui";
import { currentLevel } from "@/lib/academic";
import { deleteExecutive } from "@/app/admin/catalog-actions";
import { getAdminContent } from "@/lib/data/admin";
import { matchesQuery } from "@/lib/utils";
import { toAdminHref } from "@/lib/urls";

/** Admin pages read the sign-in cookie for every request, so navigating to one may wait for the server. */
export const instant = false;

export const metadata: Metadata = { title: "Leadership" };

export default async function AdminLeadershipPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const [{ executives, settings }, { q = "" }] = await Promise.all([getAdminContent(), searchParams]);
  const rows = executives.filter((row) => matchesQuery(q, row.name, row.position, row.department));

  return (
    <>
      <AdminPageHeader
        title="Leadership"
        description="Levels are calculated from each executive's admission session and the current session in Settings."
        createLabel="Add executive"
        createHref="/admin/leadership/new"
      />
      <NotConnectedNotice />
      <AdminSearch placeholder="Search executives" />
      <AdminTable
        rows={rows}
        actions={(row) => ({
          editHref: toAdminHref(`/admin/leadership/${row.id}`),
          deleteAction: deleteExecutive.bind(null, row.id),
          deleteLabel: "this executive",
        })}
        columns={[
          { header: "Order", cell: (row) => row.order },
          {
            header: "Position",
            cell: (row) => (
              <Link href={toAdminHref(`/admin/leadership/${row.id}`)} className={rowLinkClass}>
                {row.position}
              </Link>
            ),
          },
          { header: "Name", cell: (row) => row.name },
          { header: "Admitted", cell: (row) => row.admissionSession ?? "—" },
          {
            header: "Current level",
            cell: (row) => {
              const level = currentLevel(row, settings.currentSession);
              return level ? `${level}${row.levelOverride ? " (override)" : ""}` : "—";
            },
          },
        ]}
      />
    </>
  );
}
