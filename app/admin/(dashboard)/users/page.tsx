import type { Metadata } from "next";
import Link from "next/link";
import { AdminSearch } from "@/components/admin/admin-search";
import { AdminPageHeader, AdminTable, NotConnectedNotice, rowLinkClass } from "@/components/admin/admin-ui";
import { Badge } from "@/components/ui/badge";
import { deleteAdminAccount } from "@/app/admin/catalog-actions";
import { getAdminContent } from "@/lib/data/admin";
import { requireAdmin } from "@/lib/auth";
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
  const session = await requireAdmin();
  if (session.role !== "super") {
    return (
      <>
        <AdminPageHeader title="Administrators" description="Only super admins can add, change or remove administrators." />
        <p className="rounded-xl border border-slate-200 bg-white px-5 py-4 text-sm text-slate-600">
          You are signed in as {session.name}. Ask a super admin if your role or email needs changing.
        </p>
      </>
    );
  }
  const [{ accounts }, { q = "" }] = await Promise.all([getAdminContent(), searchParams]);
  const rows = accounts.filter((row) => matchesQuery(q, row.name, row.email, row.role));

  return (
    <>
      <AdminPageHeader
        title="Administrators"
        description="Each active administrator signs in with a one-time code sent to their email. Deactivating an account signs it out at once. Only super admins can manage this list."
        createLabel="Add administrator"
        createHref="/admin/users/new"
      />
      <NotConnectedNotice />
      <AdminSearch placeholder="Search administrators" />
      <AdminTable
        rows={rows}
        actions={(row) => ({
          editHref: toAdminHref(`/admin/users/${row.id}`),
          deleteAction: session.kind === "account" && session.accountId === row.id ? undefined : deleteAdminAccount.bind(null, row.id),
          deleteLabel: "this administrator",
        })}
        columns={[
          {
            header: "Name",
            cell: (row) => (
              <Link href={toAdminHref(`/admin/users/${row.id}`)} className={rowLinkClass}>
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
