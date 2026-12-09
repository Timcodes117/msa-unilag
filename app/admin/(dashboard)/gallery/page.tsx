import type { Metadata } from "next";
import Link from "next/link";
import { AdminSearch } from "@/components/admin/admin-search";
import { AdminPageHeader, AdminTable, NotConnectedNotice, StatusBadge } from "@/components/admin/admin-ui";
import { getAdminContent } from "@/lib/data/admin";
import { matchesQuery } from "@/lib/utils";
import { toAdminHref } from "@/lib/urls";

export const metadata: Metadata = { title: "Gallery" };

export default async function AdminGalleryPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const [{ galleryItems }, { q = "" }] = await Promise.all([getAdminContent(), searchParams]);
  const rows = galleryItems.filter((row) => matchesQuery(q, row.title, row.album, row.kind));

  return (
    <>
      <AdminPageHeader
        title="Gallery"
        description="Images or videos. Direct upload, a file URL, or a Google Drive link."
        createLabel="Add item"
        createHref="/admin/gallery/new"
      />
      <NotConnectedNotice />
      <AdminSearch placeholder="Search gallery" />
      <AdminTable
        rows={rows}
        columns={[
          {
            header: "Title",
            cell: (row) => (
              <Link href={toAdminHref(`/admin/gallery/${row.id}`)} className="font-medium text-slate-900 hover:underline">
                {row.title}
              </Link>
            ),
          },
          { header: "Album", cell: (row) => row.album ?? "—" },
          { header: "Media", cell: (row) => (row.kind === "video" ? "Video" : "Image") },
          {
            header: "Source",
            cell: (row) => (row.source?.type === "drive" ? "Google Drive" : row.source ? "Upload" : "Not set"),
          },
          { header: "Status", cell: (row) => <StatusBadge status={row.status} /> },
        ]}
      />
    </>
  );
}
