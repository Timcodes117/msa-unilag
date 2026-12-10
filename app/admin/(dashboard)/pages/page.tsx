import type { Metadata } from "next";
import Link from "next/link";
import { AdminPageHeader, AdminTable, NotConnectedNotice, rowLinkClass } from "@/components/admin/admin-ui";
import { Badge } from "@/components/ui/badge";
import { getAdminContent } from "@/lib/data/admin";
import { formatDate } from "@/lib/utils";
import { toAdminHref } from "@/lib/urls";

/** Admin pages read the sign-in cookie for every request, so navigating to one may wait for the server. */
export const instant = false;

export const metadata: Metadata = { title: "Pages" };

export default async function AdminInfoPagesPage() {
  const { infoPages } = await getAdminContent();

  return (
    <>
      <AdminPageHeader title="Information pages" description="About MSA and the Constitution." />
      <NotConnectedNotice />
      <AdminTable
        rows={infoPages.map((page) => ({ ...page, id: page.slug }))}
        actions={(row) => ({ editHref: toAdminHref(`/admin/pages/${row.slug}`) })}
        columns={[
          {
            header: "Page",
            cell: (row) => (
              <Link href={toAdminHref(`/admin/pages/${row.slug}`)} className={rowLinkClass}>
                {row.title}
              </Link>
            ),
          },
          { header: "Path", cell: (row) => `/${row.slug}` },
          {
            header: "Content",
            cell: (row) =>
              row.body || row.documentUrl ? (
                <Badge tone="success">Supplied</Badge>
              ) : (
                <Badge tone="warning">Awaiting content</Badge>
              ),
          },
          { header: "Updated", cell: (row) => formatDate(row.updatedAt) },
        ]}
      />
    </>
  );
}
