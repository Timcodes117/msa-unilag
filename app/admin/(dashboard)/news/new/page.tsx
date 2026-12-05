import type { Metadata } from "next";
import { NotConnectedNotice } from "@/components/admin/admin-ui";
import { AnnouncementForm } from "@/components/admin/announcement-form";
import { EditorHeader } from "@/components/admin/editor-field";
import { isContentStoreWritable } from "@/lib/data/store";

export const metadata: Metadata = { title: "New announcement" };

export default function NewAnnouncementPage() {
  if (!isContentStoreWritable()) {
    return (
      <>
        <EditorHeader backHref="/admin/news" backLabel="News" title="New announcement" />
        <NotConnectedNotice />
      </>
    );
  }

  return (
    <>
      <EditorHeader backHref="/admin/news" backLabel="News" title="New announcement" status="draft" />
      <AnnouncementForm />
    </>
  );
}
