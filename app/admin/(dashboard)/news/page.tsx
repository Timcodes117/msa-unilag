import type { Metadata } from "next";
import Link from "next/link";
import { AdminSearch } from "@/components/admin/admin-search";
import { AdminPageHeader, AdminTable, NotConnectedNotice, StatusBadge } from "@/components/admin/admin-ui";
import { getAdminContent } from "@/lib/data/admin";
import { formatDate, matchesQuery } from "@/lib/utils";
import { toAdminHref } from "@/lib/urls";

/** Admin pages read the sign-in cookie for every request, so navigating to one may wait for the server. */
export const instant = false;

export const metadata: Metadata = { title: "News" };

export default async function AdminNewsPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const [{ announcements }, { q = "" }] = await Promise.all([getAdminContent(), searchParams]);
  const rows = announcements.filter((row) => matchesQuery(q, row.title, row.summary, row.slug));

  return (
    <>
      <AdminPageHeader
        title="News & Announcements"
        createLabel="New announcement"
        createHref="/admin/news/new"
      />
      <NotConnectedNotice />
      <AdminSearch placeholder="Search notices" />
      <AdminTable
        rows={rows}
        columns={[
          {
            header: "Title",
            cell: (row) => (
              <Link href={toAdminHref(`/admin/news/${row.id}`)} className="font-medium text-slate-900 hover:underline">
                {row.title}
              </Link>
            ),
          },
          { header: "Date", cell: (row) => formatDate(row.publishedAt) },
          { header: "Pinned", cell: (row) => (row.pinned ? "Yes" : "") },
          { header: "Status", cell: (row) => <StatusBadge status={row.status} /> },
        ]}
      />
    </>
  );
}
