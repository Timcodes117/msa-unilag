import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EditorHeader } from "@/components/admin/editor-field";
import { PastQuestionForm } from "@/components/admin/past-question-form";
import { getAdminPastQuestion } from "@/lib/data/admin";

/** Admin pages read the sign-in cookie for every request, so navigating to one may wait for the server. */
export const instant = false;

export const metadata: Metadata = { title: "Edit past question" };

export default async function EditPastQuestionPage({ params }: { params: Promise<{ id: string }> }) {
  const item = await getAdminPastQuestion((await params).id);
  if (!item) notFound();

  return (
    <>
      <EditorHeader
        backHref="/admin/past-questions"
        backLabel="Past questions"
        title={item.courseCode}
        status={item.status}
      />
      <PastQuestionForm item={item} />
    </>
  );
}
