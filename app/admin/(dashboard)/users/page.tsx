import type { Metadata } from "next";
import Link from "next/link";
import { AdminSearch } from "@/components/admin/admin-search";
import { AdminPageHeader, AdminTable, NotConnectedNotice } from "@/components/admin/admin-ui";
import { Badge } from "@/components/ui/badge";
import { getAdminContent } from "@/lib/data/admin";
import { matchesQuery } from "@/lib/utils";
import { toAdminHref } from "@/lib/urls";

/** Admin pages read the sign-in cookie for every request, so navigating to one may wait for the server. */
export const instant = false;

export const metadata: Metadata = { title: "Administrators" };

const roleLabel = {
  super: "Super Admin",
  content: "Content Admin",
  academic: "Academic Admin",
};

export default async function AdminUsersPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const [{ accounts }, { q = "" }] = await Promise.all([getAdminContent(), searchParams]);
  const rows = accounts.filter((row) => matchesQuery(q, row.name, row.email, row.role));

  return (
    <>
      <AdminPageHeader
        title="Administrators"
        description="Roles are stored here. Sign-in still uses the shared password until accounts are connected."
        createLabel="Add administrator"
        createHref="/admin/users/new"
      />
      <NotConnectedNotice />
      <AdminSearch placeholder="Search administrators" />
      <AdminTable
        rows={rows}
        columns={[
          {
            header: "Name",
            cell: (row) => (
              <Link href={toAdminHref(`/admin/users/${row.id}`)} className="font-medium text-slate-900 hover:underline">
                {row.name}
              </Link>
            ),
          },
          { header: "Email", cell: (row) => row.email },
          { header: "Role", cell: (row) => roleLabel[row.role] },
          {
            header: "Status",
            cell: (row) =>
              row.status === "active" ? <Badge tone="success">Active</Badge> : <Badge tone="warning">Deactivated</Badge>,
          },
        ]}
      />
    </>
  );
}
