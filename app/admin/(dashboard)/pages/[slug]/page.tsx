import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EditorHeader } from "@/components/admin/editor-field";
import { InfoPageForm } from "@/components/admin/info-page-form";
import { getAdminInfoPage } from "@/lib/data/admin";

/** Admin pages read the sign-in cookie for every request, so navigating to one may wait for the server. */
export const instant = false;

export const metadata: Metadata = { title: "Edit page" };

export default async function EditInfoPage({ params }: { params: Promise<{ slug: string }> }) {
  const item = await getAdminInfoPage((await params).slug);
  if (!item) notFound();

  return (
    <>
      <EditorHeader backHref="/admin/pages" backLabel="Pages" title={item.title} />
      <InfoPageForm item={item} />
    </>
  );
}
