import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { AcademicResourceForm } from "@/components/admin/academic-resource-form";
import { EditorHeader } from "@/components/admin/editor-field";
import { getAdminAcademicResource, getAdminContent } from "@/lib/data/admin";
import { resourceLevelLabel } from "@/lib/resources";

/** Admin pages read the sign-in cookie for every request, so navigating to one may wait for the server. */
export const instant = false;

export const metadata: Metadata = { title: "Edit resource" };

export default async function EditAcademicResourcePage({ params }: { params: Promise<{ id: string }> }) {
  const [item, { associations }] = await Promise.all([getAdminAcademicResource((await params).id), getAdminContent()]);
  if (!item) notFound();

  return (
    <>
      <EditorHeader
        backHref="/admin/resources"
        backLabel="Academic Resources"
        title={`${associations.find((a) => a.slug === item.association)?.name ?? "Faculty"} · ${resourceLevelLabel(item.level).split(" · ")[0]}: ${item.title}`}
        status={item.status}
      />
      <AcademicResourceForm item={item} departments={associations} />
    </>
  );
}
