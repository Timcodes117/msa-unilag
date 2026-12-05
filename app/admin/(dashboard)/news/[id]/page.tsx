import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NotConnectedNotice } from "@/components/admin/admin-ui";
import { AnnouncementForm } from "@/components/admin/announcement-form";
import { EditorHeader } from "@/components/admin/editor-field";
import { getAdminAnnouncement } from "@/lib/data/admin";
import { isContentStoreWritable } from "@/lib/data/store";

export const metadata: Metadata = { title: "Edit announcement" };

export default async function EditAnnouncementPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const item = await getAdminAnnouncement(id);
  if (!item) notFound();

  return (
    <>
      <EditorHeader backHref="/admin/news" backLabel="News" title={item.title} status={item.status} />
      {isContentStoreWritable() ? <AnnouncementForm item={item} /> : <NotConnectedNotice />}
    </>
  );
}
