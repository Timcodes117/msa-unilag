import type { Metadata } from "next";
import { AdminPageHeader, AdminTable, NotConnectedNotice, StatusBadge } from "@/components/admin/admin-ui";
import { getAdminContent } from "@/lib/data/admin";
import { formatEventDate } from "@/lib/utils";

export const metadata: Metadata = { title: "Events" };

export default async function AdminEventsPage() {
  const { events } = await getAdminContent();

  return (
    <>
      <AdminPageHeader title="Events" createLabel="New event" />
      <NotConnectedNotice />
      <AdminTable
        rows={events}
        columns={[
          { header: "Title", cell: (row) => <span className="font-medium">{row.title}</span> },
          { header: "Date", cell: (row) => formatEventDate(row.startsAt) },
          { header: "Location", cell: (row) => row.location ?? "TBA" },
          { header: "Status", cell: (row) => <StatusBadge status={row.status} /> },
        ]}
      />
    </>
  );
}
