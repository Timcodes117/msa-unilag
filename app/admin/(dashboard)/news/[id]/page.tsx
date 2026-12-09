import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AnnouncementForm } from "@/components/admin/announcement-form";
import { EditorHeader } from "@/components/admin/editor-field";
import { getAdminAnnouncement } from "@/lib/data/admin";

/** Admin pages read the sign-in cookie for every request, so navigating to one may wait for the server. */
export const instant = false;

export const metadata: Metadata = { title: "Edit announcement" };

export default async function EditAnnouncementPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await getAdminAnnouncement(id);
  if (!item) notFound();

  return (
    <>
      <EditorHeader backHref="/admin/news" backLabel="News" title={item.title} status={item.status} />
      <AnnouncementForm item={item} />
    </>
  );
}
