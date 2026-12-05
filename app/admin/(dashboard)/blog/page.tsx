import type { Metadata } from "next";
import Link from "next/link";
import { AdminPageHeader, AdminTable, NotConnectedNotice, StatusBadge } from "@/components/admin/admin-ui";
import { getAdminContent } from "@/lib/data/admin";
import { isContentStoreWritable } from "@/lib/data/store";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = { title: "Blog" };

export default async function AdminBlogPage() {
  const { blogPosts } = await getAdminContent();
  const writable = isContentStoreWritable();

  return (
    <>
      <AdminPageHeader title="Blog" createLabel="New post" createHref={writable ? "/admin/blog/new" : undefined} />
      <NotConnectedNotice />
      <AdminTable
        rows={blogPosts}
        columns={[
          {
            header: "Title",
            cell: (row) =>
              writable ? (
                <Link href={`/admin/blog/${row.id}`} className="font-medium text-slate-900 hover:underline">
                  {row.title}
                </Link>
              ) : (
                <span className="font-medium">{row.title}</span>
              ),
          },
          { header: "Author", cell: (row) => row.author },
          { header: "Date", cell: (row) => formatDate(row.publishedAt) },
          { header: "Status", cell: (row) => <StatusBadge status={row.status} /> },
        ]}
      />
    </>
  );
}
