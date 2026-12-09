import type { Metadata } from "next";
import { AssociationForm } from "@/components/admin/association-form";
import { EditorHeader } from "@/components/admin/editor-field";
import { requireAdmin } from "@/lib/auth";

/** Admin pages read the sign-in cookie for every request, so navigating to one may wait for the server. */
export const instant = false;

export const metadata: Metadata = { title: "Add association" };

export default async function NewAssociationPage() {
  await requireAdmin();
  return (
    <>
      <EditorHeader backHref="/admin/associations" backLabel="Associations" title="Add association" />
      <AssociationForm />
    </>
  );
}
