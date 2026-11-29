import type { Metadata } from "next";
import { AdminPageHeader, AdminTable, NotConnectedNotice, StatusBadge } from "@/components/admin/admin-ui";
import { getAdminContent } from "@/lib/data/admin";

export const metadata: Metadata = { title: "Gallery" };

export default async function AdminGalleryPage() {
  const { galleryItems } = await getAdminContent();

  return (
    <>
      <AdminPageHeader
        title="Gallery"
        description="Items can be a direct upload or a Google Drive link."
        createLabel="Add photo"
      />
      <NotConnectedNotice />
      <AdminTable
        rows={galleryItems}
        columns={[
          { header: "Title", cell: (row) => <span className="font-medium">{row.title}</span> },
          { header: "Album", cell: (row) => row.album ?? "—" },
          {
            header: "Source",
            cell: (row) =>
              row.source?.type === "drive" ? "Google Drive" : row.source ? "Upload" : "Not set",
          },
          { header: "Status", cell: (row) => <StatusBadge status={row.status} /> },
        ]}
      />
    </>
  );
}
