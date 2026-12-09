import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EditorHeader } from "@/components/admin/editor-field";
import { ExecutiveForm } from "@/components/admin/executive-form";
import { getAdminExecutive } from "@/lib/data/admin";

export const metadata: Metadata = { title: "Edit executive" };

export default async function EditExecutivePage({ params }: { params: Promise<{ id: string }> }) {
  const item = await getAdminExecutive((await params).id);
  if (!item) notFound();

  return (
    <>
      <EditorHeader backHref="/admin/leadership" backLabel="Leadership" title={item.name} />
      <ExecutiveForm item={item} />
    </>
  );
}
