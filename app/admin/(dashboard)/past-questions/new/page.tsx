import type { Metadata } from "next";
import { EditorHeader } from "@/components/admin/editor-field";
import { PastQuestionForm } from "@/components/admin/past-question-form";
import { requireAdmin } from "@/lib/auth";

export const metadata: Metadata = { title: "Add past question" };

export default async function NewPastQuestionPage() {
  await requireAdmin();
  return (
    <>
      <EditorHeader backHref="/admin/past-questions" backLabel="Past questions" title="Add past question" status="draft" />
      <PastQuestionForm />
    </>
  );
}
