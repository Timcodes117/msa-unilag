import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AssociationForm } from "@/components/admin/association-form";
import { EditorHeader } from "@/components/admin/editor-field";
import { getAdminAssociation } from "@/lib/data/admin";

/** Admin pages read the sign-in cookie for every request, so navigating to one may wait for the server. */
export const instant = false;

export const metadata: Metadata = { title: "Edit association" };

export default async function EditAssociationPage({ params }: { params: Promise<{ id: string }> }) {
  const item = await getAdminAssociation((await params).id);
  if (!item) notFound();

  return (
    <>
      <EditorHeader backHref="/admin/associations" backLabel="Associations" title={item.name} />
      <AssociationForm item={item} />
    </>
  );
}
