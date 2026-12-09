import type { Metadata } from "next";
import { EditorHeader } from "@/components/admin/editor-field";
import { GalleryForm } from "@/components/admin/gallery-form";
import { requireAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "Add gallery item" };

export default async function NewGalleryPage() {
  await requireAdmin();
  return (
    <>
      <EditorHeader backHref="/admin/gallery" backLabel="Gallery" title="Add gallery item" status="draft" />
      <GalleryForm />
    </>
  );
}
