import type { Metadata } from "next";
import { AnnouncementForm } from "@/components/admin/announcement-form";
import { EditorHeader } from "@/components/admin/editor-field";
import { requireAdmin } from "@/lib/auth";

/** Admin pages read the sign-in cookie for every request, so navigating to one may wait for the server. */
export const instant = false;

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
