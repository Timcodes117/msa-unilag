import type { Metadata } from "next";
import { AdminPageHeader, AdminTable, NotConnectedNotice, StatusBadge } from "@/components/admin/admin-ui";
import { getAdminContent } from "@/lib/data/admin";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = { title: "News" };

export default async function AdminNewsPage() {
  const { announcements } = await getAdminContent();

  return (
    <>
      <AdminPageHeader title="News & Announcements" createLabel="New announcement" />
      <NotConnectedNotice />
      <AdminTable
        rows={announcements}
        columns={[
          { header: "Title", cell: (row) => <span className="font-medium">{row.title}</span> },
          { header: "Date", cell: (row) => formatDate(row.publishedAt) },
          { header: "Pinned", cell: (row) => (row.pinned ? "Yes" : "") },
          { header: "Status", cell: (row) => <StatusBadge status={row.status} /> },
        ]}
      />
    </>
  );
}
