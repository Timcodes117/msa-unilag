import type { Metadata } from "next";
import { AdminPageHeader, AdminTable, NotConnectedNotice } from "@/components/admin/admin-ui";
import { currentLevel } from "@/lib/academic";
import { getAdminContent } from "@/lib/data/admin";

export const metadata: Metadata = { title: "Leadership" };

export default async function AdminLeadershipPage() {
  const { executives, settings } = await getAdminContent();

  return (
    <>
      <AdminPageHeader
        title="Leadership"
        description="Levels are calculated from each executive's admission session and the current session in Settings. Use a level override for students who repeat or defer."
        createLabel="Add executive"
      />
      <NotConnectedNotice />
      <AdminTable
        rows={executives}
        columns={[
          { header: "Order", cell: (row) => row.order },
          { header: "Position", cell: (row) => <span className="font-medium">{row.position}</span> },
          { header: "Name", cell: (row) => row.name },
          { header: "Admitted", cell: (row) => row.admissionSession ?? "—" },
          {
            header: "Current level",
            cell: (row) => {
              const level = currentLevel(row, settings.currentSession);
              return level ? `${level}${row.levelOverride ? " (override)" : ""}` : "—";
            },
          },
        ]}
      />
    </>
  );
}
