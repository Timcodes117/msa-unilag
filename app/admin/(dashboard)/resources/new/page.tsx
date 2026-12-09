import type { Metadata } from "next";
import { AcademicResourceForm } from "@/components/admin/academic-resource-form";
import { EditorHeader } from "@/components/admin/editor-field";
import { requireAdmin } from "@/lib/auth";

/** Admin pages read the sign-in cookie for every request, so navigating to one may wait for the server. */
export const instant = false;

export const metadata: Metadata = { title: "Add resource" };

export default async function NewAcademicResourcePage() {
  await requireAdmin();
  return (
    <>
      <EditorHeader backHref="/admin/resources" backLabel="Academic Resources" title="Add resource" status="draft" />
      <AcademicResourceForm />
    </>
  );
}
