import type { Metadata } from "next";
import Link from "next/link";
import { AdminSearch } from "@/components/admin/admin-search";
import { AdminPageHeader, AdminTable, NotConnectedNotice, StatusBadge, rowLinkClass } from "@/components/admin/admin-ui";
import { deleteSponsor } from "@/app/admin/catalog-actions";
import { getAdminContent } from "@/lib/data/admin";
import { matchesQuery } from "@/lib/utils";
import { toAdminHref } from "@/lib/urls";

/** Admin pages read the sign-in cookie for every request, so navigating to one may wait for the server. */
export const instant = false;

export const metadata: Metadata = { title: "Sponsors" };

export default async function AdminSponsorsPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const [{ sponsors }, { q = "" }] = await Promise.all([getAdminContent(), searchParams]);
  const rows = sponsors.filter((row) => matchesQuery(q, row.name, row.tier, row.description));

  return (
    <>
      <AdminPageHeader title="Sponsors" createLabel="Add sponsor" createHref="/admin/sponsors/new" />
      <NotConnectedNotice />
      <AdminSearch placeholder="Search sponsors" />
      <AdminTable
        rows={rows}
        actions={(row) => ({
          editHref: toAdminHref(`/admin/sponsors/${row.id}`),
          deleteAction: deleteSponsor.bind(null, row.id),
          deleteLabel: "this sponsor",
        })}
        columns={[
          {
            header: "Name",
            cell: (row) => (
              <Link href={toAdminHref(`/admin/sponsors/${row.id}`)} className={rowLinkClass}>
                {row.name}
              </Link>
            ),
          },
          { header: "Tier", cell: (row) => row.tier ?? "—" },
          { header: "Website", cell: (row) => row.website ?? "—" },
          { header: "Status", cell: (row) => <StatusBadge status={row.status} /> },
        ]}
      />
    </>
  );
}
