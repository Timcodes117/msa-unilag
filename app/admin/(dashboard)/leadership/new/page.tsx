import type { Metadata } from "next";
import { EditorHeader } from "@/components/admin/editor-field";
import { ExecutiveForm } from "@/components/admin/executive-form";
import { requireAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "Add executive" };

export default async function NewExecutivePage() {
  await requireAdmin();
  return (
    <>
      <EditorHeader backHref="/admin/leadership" backLabel="Leadership" title="Add executive" />
      <ExecutiveForm />
    </>
  );
}
