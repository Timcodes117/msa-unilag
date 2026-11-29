import type { Metadata } from "next";
import { AdminPageHeader, AdminTable, NotConnectedNotice } from "@/components/admin/admin-ui";
import { Badge } from "@/components/ui/badge";
import { getAdminContent } from "@/lib/data/admin";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = { title: "Pages" };

export default async function AdminInfoPagesPage() {
  const { infoPages } = await getAdminContent();

  return (
    <>
      <AdminPageHeader title="Information pages" description="About MSA and the Constitution." />
      <NotConnectedNotice />
      <AdminTable
        rows={infoPages.map((page) => ({ ...page, id: page.slug }))}
        columns={[
          { header: "Page", cell: (row) => <span className="font-medium">{row.title}</span> },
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
