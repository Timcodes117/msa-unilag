import type { Metadata } from "next";
import Link from "next/link";
import { AdminSearch } from "@/components/admin/admin-search";
import { AdminPageHeader, AdminTable, NotConnectedNotice, rowLinkClass } from "@/components/admin/admin-ui";
import { deleteAssociation } from "@/app/admin/catalog-actions";
import { getAdminContent } from "@/lib/data/admin";
import { matchesQuery } from "@/lib/utils";
import { toAdminHref } from "@/lib/urls";

/** Admin pages read the sign-in cookie for every request, so navigating to one may wait for the server. */
export const instant = false;

export const metadata: Metadata = { title: "Associations" };

export default async function AdminAssociationsPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>;
}) {
  const [{ associations }, { q = "" }] = await Promise.all([getAdminContent(), searchParams]);
  const rows = associations.filter((row) => matchesQuery(q, row.name, row.summary, row.slug));

  return (
    <>
      <AdminPageHeader
        title="Associations"
        description="Departmental bodies. This is not a mini-site for each department."
        createLabel="Add association"
        createHref="/admin/associations/new"
      />
      <NotConnectedNotice />
      <AdminSearch placeholder="Search associations" />
      <AdminTable
        rows={rows}
        actions={(row) => ({
          editHref: toAdminHref(`/admin/associations/${row.id}`),
          deleteAction: deleteAssociation.bind(null, row.id),
          deleteLabel: "this association",
        })}
        columns={[
          {
            header: "Name",
            cell: (row) => (
              <Link href={toAdminHref(`/admin/associations/${row.id}`)} className={rowLinkClass}>
                {row.name}
              </Link>
            ),
          },
          { header: "Summary", cell: (row) => row.summary },
          { header: "Website", cell: (row) => row.website ?? "—" },
        ]}
      />
    </>
  );
}
