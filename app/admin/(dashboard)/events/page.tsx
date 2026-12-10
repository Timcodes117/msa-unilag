import type { Metadata } from "next";
import Link from "next/link";
import { AdminSearch } from "@/components/admin/admin-search";
import { AdminPageHeader, AdminTable, NotConnectedNotice, StatusBadge, rowLinkClass } from "@/components/admin/admin-ui";
import { deleteEvent } from "@/app/admin/content-actions";
import { getAdminContent } from "@/lib/data/admin";
import { formatEventDate, matchesQuery } from "@/lib/utils";
import { toAdminHref } from "@/lib/urls";

/** Admin pages read the sign-in cookie for every request, so navigating to one may wait for the server. */
export const instant = false;

export const metadata: Metadata = { title: "Events" };

export default async function AdminEventsPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const [{ events }, { q = "" }] = await Promise.all([getAdminContent(), searchParams]);
  const rows = events.filter((row) => matchesQuery(q, row.title, row.location, row.summary));

  return (
    <>
      <AdminPageHeader title="Events" createLabel="New event" createHref="/admin/events/new" />
      <NotConnectedNotice />
      <AdminSearch placeholder="Search events" />
      <AdminTable
        rows={rows}
        actions={(row) => ({
          editHref: toAdminHref(`/admin/events/${row.id}`),
          deleteAction: deleteEvent.bind(null, row.id),
          deleteLabel: "this event",
        })}
        columns={[
          {
            header: "Title",
            cell: (row) => (
              <Link href={toAdminHref(`/admin/events/${row.id}`)} className={rowLinkClass}>
                {row.title}
              </Link>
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
