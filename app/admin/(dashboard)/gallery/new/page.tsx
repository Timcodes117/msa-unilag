import type { Metadata } from "next";
import { EditorHeader } from "@/components/admin/editor-field";
import { AlbumDetailsForm } from "@/components/admin/gallery/album-details-form";
import { AlbumSteps } from "@/components/admin/gallery/album-steps";
import { requireAdmin } from "@/lib/auth";

/** Admin pages read the sign-in cookie for every request, so navigating to one may wait for the server. */
export const instant = false;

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
