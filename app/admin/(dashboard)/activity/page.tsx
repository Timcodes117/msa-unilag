import type { Metadata } from "next";
import { AdminPageHeader, AdminTable, NotConnectedNotice } from "@/components/admin/admin-ui";
import { getAdminContent } from "@/lib/data/admin";
import { listActivity } from "@/lib/data/store";
import { formatDate } from "@/lib/utils";

/** Admin pages read the sign-in cookie for every request, so navigating to one may wait for the server. */
export const instant = false;

export const metadata: Metadata = { title: "Activity" };

export default async function AdminActivityPage() {
  await getAdminContent();
  const rows = await listActivity(80);

  return (
    <>
      <AdminPageHeader
        title="Activity"
        description="Recent dashboard saves and deletions. Empty until Atlas is connected."
      />
      <NotConnectedNotice />
      <AdminTable
        rows={rows}
        columns={[
          { header: "When", cell: (row) => formatDate(row.at) },
          { header: "Summary", cell: (row) => <span className="font-medium">{row.summary}</span> },
          { header: "Section", cell: (row) => row.entity },
          { header: "By", cell: (row) => row.by ?? "—" },
        ]}
      />
    </>
  );
}
