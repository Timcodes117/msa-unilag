import type { Metadata } from "next";
import { EditorHeader } from "@/components/admin/editor-field";
import { SponsorForm } from "@/components/admin/sponsor-form";
import { requireAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "Add sponsor" };

export default async function NewSponsorPage() {
  await requireAdmin();
  return (
    <>
      <EditorHeader backHref="/admin/sponsors" backLabel="Sponsors" title="Add sponsor" status="draft" />
      <SponsorForm />
    </>
  );
}
