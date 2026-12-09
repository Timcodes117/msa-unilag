import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EditorHeader } from "@/components/admin/editor-field";
import { GalleryForm } from "@/components/admin/gallery-form";
import { getAdminGalleryItem } from "@/lib/data/admin";

export const metadata: Metadata = { title: "Edit gallery item" };

export default async function EditGalleryPage({ params }: { params: Promise<{ id: string }> }) {
  const item = await getAdminGalleryItem((await params).id);
  if (!item) notFound();

  return (
    <>
      <EditorHeader backHref="/admin/gallery" backLabel="Gallery" title={item.title} status={item.status} />
      <GalleryForm item={item} />
    </>
  );
}
