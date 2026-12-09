import type { Metadata } from "next";
import { AnnouncementForm } from "@/components/admin/announcement-form";
import { EditorHeader } from "@/components/admin/editor-field";
import { requireAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "New announcement" };

export default async function NewAnnouncementPage() {
  await requireAdmin();
  return (
    <>
      <EditorHeader backHref="/admin/news" backLabel="News" title="New announcement" status="draft" />
      <AnnouncementForm />
    </>
  );
}
