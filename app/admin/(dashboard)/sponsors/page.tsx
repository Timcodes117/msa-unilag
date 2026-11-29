import type { Metadata } from "next";
import { AdminPageHeader, AdminTable, NotConnectedNotice, StatusBadge } from "@/components/admin/admin-ui";
import { getAdminContent } from "@/lib/data/admin";

export const metadata: Metadata = { title: "Sponsors" };

export default async function AdminSponsorsPage() {
  const { sponsors } = await getAdminContent();

  return (
    <>
      <AdminPageHeader title="Sponsors" createLabel="Add sponsor" />
      <NotConnectedNotice />
      <AdminTable
        rows={sponsors}
        columns={[
          { header: "Name", cell: (row) => <span className="font-medium">{row.name}</span> },
          { header: "Tier", cell: (row) => row.tier ?? "—" },
          { header: "Website", cell: (row) => row.website ?? "—" },
          { header: "Status", cell: (row) => <StatusBadge status={row.status} /> },
        ]}
      />
    </>
  );
}
