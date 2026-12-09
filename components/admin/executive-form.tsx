"use client";

import { useActionState } from "react";
import { deleteExecutive, saveExecutive, type ContentActionState } from "@/app/admin/catalog-actions";
import type { Executive } from "@/lib/types";
import { fieldClass, textareaClass } from "@/lib/utils";
import { DeleteContentButton } from "./delete-content-button";
import { EditorActions } from "./editor-actions";
import { EditorCard, Field } from "./editor-field";
import { ImageField } from "./image-field";

const initial: ContentActionState = { error: null };

export function ExecutiveForm({ item }: { item?: Executive }) {
  const [state, action, pending] = useActionState(saveExecutive, initial);

  return (
    <div className="space-y-6">
      <form action={action} className="space-y-6">
        {item ? <input type="hidden" name="id" value={item.id} /> : null}
        <EditorCard>
          <Field label="Name">
            <input name="name" required defaultValue={item?.name} className={fieldClass} />
          </Field>
          <Field label="Position">
            <input name="position" required defaultValue={item?.position} className={fieldClass} />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="List order" hint="Lower numbers appear first.">
              <input name="order" type="number" defaultValue={item?.order ?? 99} className={fieldClass} />
            </Field>
            <Field label="Department">
              <input name="department" defaultValue={item?.department} className={fieldClass} />
            </Field>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="Admission session" hint="e.g. 2022/2023">
              <input name="admissionSession" defaultValue={item?.admissionSession} pattern="\d{4}/\d{4}" className={fieldClass} />
            </Field>
            <Field label="Entry level">
              <input name="entryLevel" type="number" step={100} defaultValue={item?.entryLevel ?? 100} className={fieldClass} />
            </Field>
            <Field label="Level override" hint="Only if they repeat or defer.">
              <input name="levelOverride" type="number" step={100} defaultValue={item?.levelOverride} className={fieldClass} />
            </Field>
          </div>
          <Field label="Biography">
            <textarea name="bio" defaultValue={item?.bio} rows={8} className={textareaClass} />
          </Field>
        </EditorCard>
        <EditorCard>
          <ImageField purpose="leadership" defaultUrl={item?.photo} includeAlt={false} />
          <Field label="Photo crop" hint="Optional CSS position, e.g. 50% 18%.">
            <input name="photoPosition" defaultValue={item?.photoPosition} className={fieldClass} />
          </Field>
        </EditorCard>
        <EditorCard>
          <EditorActions pending={pending} simple error={state.error} />
        </EditorCard>
      </form>
      {item ? <DeleteContentButton action={deleteExecutive.bind(null, item.id)} label="this executive" /> : null}
    </div>
  );
}
