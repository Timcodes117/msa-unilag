import type { Metadata } from "next";
import Link from "next/link";
import { AdminPageHeader, AdminTable, NotConnectedNotice, StatusBadge } from "@/components/admin/admin-ui";
import { getAdminContent } from "@/lib/data/admin";
import { isContentStoreWritable } from "@/lib/data/store";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = { title: "News" };

export default async function AdminNewsPage() {
  const { announcements } = await getAdminContent();
  const writable = isContentStoreWritable();

  return (
    <>
      <AdminPageHeader
        title="News & Announcements"
        createLabel="New announcement"
        createHref={writable ? "/admin/news/new" : undefined}
      />
      <NotConnectedNotice />
      <AdminTable
        rows={announcements}
        columns={[
          {
            header: "Title",
            cell: (row) =>
              writable ? (
                <Link href={`/admin/news/${row.id}`} className="font-medium text-slate-900 hover:underline">
                  {row.title}
                </Link>
              ) : (
                <span className="font-medium">{row.title}</span>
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
