import type { Metadata } from "next";
import { AdminPageHeader, AdminTable, NotConnectedNotice, StatusBadge } from "@/components/admin/admin-ui";
import { getAdminContent } from "@/lib/data/admin";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = { title: "Blog" };

export default async function AdminBlogPage() {
  const { blogPosts } = await getAdminContent();

  return (
    <>
      <AdminPageHeader title="Blog" createLabel="New post" />
      <NotConnectedNotice />
      <AdminTable
        rows={blogPosts}
        columns={[
          { header: "Title", cell: (row) => <span className="font-medium">{row.title}</span> },
          { header: "Author", cell: (row) => row.author },
          { header: "Date", cell: (row) => formatDate(row.publishedAt) },
          { header: "Status", cell: (row) => <StatusBadge status={row.status} /> },
        ]}
      />
    </>
  );
}
