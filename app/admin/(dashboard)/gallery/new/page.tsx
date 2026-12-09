import type { Metadata } from "next";
import { EditorHeader } from "@/components/admin/editor-field";
import { AlbumDetailsForm } from "@/components/admin/gallery/album-details-form";
import { AlbumSteps } from "@/components/admin/gallery/album-steps";
import { requireAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "New album" };

export default async function NewAlbumPage() {
  await requireAdmin();
  return (
    <>
      <EditorHeader backHref="/admin/gallery" backLabel="All albums" title="New album" />
      <AlbumSteps done={[false, false, false]} />
      <AlbumDetailsForm />
    </>
  );
}
