import type { Metadata } from "next";
import { EditorHeader } from "@/components/admin/editor-field";
import { PastQuestionForm } from "@/components/admin/past-question-form";
import { requireAdmin } from "@/lib/auth";

/** Admin pages read the sign-in cookie for every request, so navigating to one may wait for the server. */
export const instant = false;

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
