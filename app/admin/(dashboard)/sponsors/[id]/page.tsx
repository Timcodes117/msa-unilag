import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EditorHeader } from "@/components/admin/editor-field";
import { SponsorForm } from "@/components/admin/sponsor-form";
import { getAdminSponsor } from "@/lib/data/admin";

export const metadata: Metadata = { title: "Edit sponsor" };

export default async function EditSponsorPage({ params }: { params: Promise<{ id: string }> }) {
  const item = await getAdminSponsor((await params).id);
  if (!item) notFound();

  return (
    <>
      <EditorHeader backHref="/admin/sponsors" backLabel="Sponsors" title={item.name} status={item.status} />
      <SponsorForm item={item} />
    </>
  );
}
