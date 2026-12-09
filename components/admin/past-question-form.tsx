"use client";

import { useActionState } from "react";
import { deletePastQuestion, savePastQuestion, type ContentActionState } from "@/app/admin/catalog-actions";
import type { PastQuestion } from "@/lib/types";
import { fieldClass } from "@/lib/utils";
import { toPublicHref } from "@/lib/urls";
import { DeleteContentButton } from "./delete-content-button";
import { EditorActions } from "./editor-actions";
import { EditorCard, Field } from "./editor-field";
import { FileUrlField } from "./file-url-field";

const initial: ContentActionState = { error: null };

export function PastQuestionForm({ item }: { item?: PastQuestion }) {
  const [state, action, pending] = useActionState(savePastQuestion, initial);

  return (
    <div className="space-y-6">
      <form action={action} className="space-y-6">
        {item ? <input type="hidden" name="id" value={item.id} /> : null}
        <EditorCard>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Course code">
              <input name="courseCode" required defaultValue={item?.courseCode} placeholder="ACC 101" className={fieldClass} />
            </Field>
            <Field label="Level">
              <input name="level" type="number" step={100} defaultValue={item?.level ?? 100} className={fieldClass} />
            </Field>
          </div>
          <Field label="Course title">
            <input name="courseTitle" required defaultValue={item?.courseTitle} className={fieldClass} />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Examination session">
              <input name="session" required defaultValue={item?.session} placeholder="2024/2025" className={fieldClass} />
            </Field>
            <Field label="Semester">
              <select name="semester" defaultValue={item?.semester ?? "First"} className={fieldClass}>
                <option value="First">First</option>
                <option value="Second">Second</option>
              </select>
            </Field>
          </div>
          <Field label="Access" hint="Keep public unless MSA has confirmed a restriction.">
            <select name="access" defaultValue={item?.access ?? "public"} className={fieldClass}>
              <option value="public">Public</option>
              <option value="restricted">Restricted</option>
            </select>
          </Field>
          <FileUrlField
            defaultUrl={item?.fileUrl ?? ""}
            label="Google Drive link"
            allowUpload={false}
            placeholder="https://drive.google.com/…"
            hint="Paste a share link anyone can open. Past questions are not uploaded to R2."
          />
        </EditorCard>
        <EditorCard>
          <EditorActions
            pending={pending}
            status={item?.status}
            previewHref={toPublicHref("/past-questions")}
            viewHref={toPublicHref("/past-questions")}
            error={state.error}
          />
        </EditorCard>
      </form>
      {item ? (
        <DeleteContentButton action={deletePastQuestion.bind(null, item.id)} label="this past question" />
      ) : null}
    </div>
  );
}
