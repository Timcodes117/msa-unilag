import type { Metadata } from "next";
import Link from "next/link";
import { AdminPageHeader, AdminTable, NotConnectedNotice, StatusBadge } from "@/components/admin/admin-ui";
import { getAdminContent } from "@/lib/data/admin";
import { isContentStoreWritable } from "@/lib/data/store";
import { formatEventDate } from "@/lib/utils";

export const metadata: Metadata = { title: "Events" };

export default async function AdminEventsPage() {
  const { events } = await getAdminContent();
  const writable = isContentStoreWritable();

  return (
    <>
      <AdminPageHeader title="Events" createLabel="New event" createHref={writable ? "/admin/events/new" : undefined} />
      <NotConnectedNotice />
      <AdminTable
        rows={events}
        columns={[
          {
            header: "Title",
            cell: (row) =>
              writable ? (
                <Link href={`/admin/events/${row.id}`} className="font-medium text-slate-900 hover:underline">
                  {row.title}
                </Link>
              ) : (
                <span className="font-medium">{row.title}</span>
              ),
          },
          { header: "Date", cell: (row) => formatEventDate(row.startsAt) },
          { header: "Location", cell: (row) => row.location ?? "TBA" },
          { header: "Status", cell: (row) => <StatusBadge status={row.status} /> },
        ]}
      />
    </>
  );
}
