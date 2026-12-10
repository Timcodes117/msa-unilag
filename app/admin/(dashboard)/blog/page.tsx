import type { Metadata } from "next";
import Link from "next/link";
import { AdminSearch } from "@/components/admin/admin-search";
import { AdminPageHeader, AdminTable, NotConnectedNotice, StatusBadge, rowLinkClass } from "@/components/admin/admin-ui";
import { deleteBlogPost } from "@/app/admin/content-actions";
import { getAdminContent } from "@/lib/data/admin";
import { formatDate, matchesQuery } from "@/lib/utils";
import { toAdminHref } from "@/lib/urls";

/** Admin pages read the sign-in cookie for every request, so navigating to one may wait for the server. */
export const instant = false;

export const metadata: Metadata = { title: "Blog" };

export default async function AdminBlogPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const [{ blogPosts }, { q = "" }] = await Promise.all([getAdminContent(), searchParams]);
  const rows = blogPosts.filter((row) => matchesQuery(q, row.title, row.author, row.excerpt));

  return (
    <>
      <AdminPageHeader title="Blog" createLabel="New post" createHref="/admin/blog/new" />
      <NotConnectedNotice />
      <AdminSearch placeholder="Search posts" />
      <AdminTable
        rows={rows}
        actions={(row) => ({
          editHref: toAdminHref(`/admin/blog/${row.id}`),
          deleteAction: deleteBlogPost.bind(null, row.id),
          deleteLabel: "this post",
        })}
        columns={[
          {
            header: "Title",
            cell: (row) => (
              <Link href={toAdminHref(`/admin/blog/${row.id}`)} className={rowLinkClass}>
                {row.title}
              </Link>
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
