"use client";

import { useActionState } from "react";
import { deleteAcademicResource, saveAcademicResource, type ContentActionState } from "@/app/admin/catalog-actions";
import { resourceLevelLabel, resourceLevels } from "@/lib/resources";
import type { AcademicResource } from "@/lib/types";
import { fieldClass, textareaClass } from "@/lib/utils";
import { toPublicHref } from "@/lib/urls";
import { DeleteContentButton } from "./delete-content-button";
import { EditorActions } from "./editor-actions";
import { EditorCard, Field } from "./editor-field";

const initial: ContentActionState = { error: null };

export function AcademicResourceForm({
  item,
  departments,
}: {
  item?: AcademicResource;
  departments: { slug: string; name: string; summary: string }[];
}) {
  const [state, action, pending] = useActionState(saveAcademicResource, initial);

  return (
    <div className="space-y-6">
      <form action={action} className="space-y-6">
        {item ? <input type="hidden" name="id" value={item.id} /> : null}
        <EditorCard>
          <Field label="Title" hint="What students will click, e.g. First Semester, Second Semester, or Other materials.">
            <input name="title" required defaultValue={item?.title} placeholder="First Semester" className={fieldClass} />
          </Field>
          <Field label="Department" hint="Whose students this is for. Choose “Whole faculty” for material every department can use.">
            <select name="association" defaultValue={item?.association ?? ""} className={fieldClass}>
              <option value="">Whole faculty</option>
              {departments.map((department) => (
                <option key={department.slug} value={department.slug}>
                  {department.name}: {department.summary.replace(/\.$/, "")}
                </option>
              ))}
            </select>
          </Field>
          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="Year" hint="“All years” for a folder that covers the whole department.">
              <select name="level" defaultValue={item?.level ?? 100} className={fieldClass}>
                {resourceLevels.map((level) => (
                  <option key={level} value={level}>
                    {resourceLevelLabel(level)}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Semester">
              <select name="semester" defaultValue={item?.semester ?? ""} className={fieldClass}>
                <option value="">Whole session</option>
                <option value="First">First</option>
                <option value="Second">Second</option>
              </select>
            </Field>
            <Field label="Order" hint="Lower numbers show first.">
              <input name="order" type="number" min={0} defaultValue={item?.order ?? 1} className={fieldClass} />
            </Field>
          </div>
          <Field
            label="Link"
            hint="Usually a Google Drive folder. Share it as “Anyone with the link: Viewer”, or students will be asked to request access."
          >
            <input name="url" type="url" defaultValue={item?.url} placeholder="https://drive.google.com/drive/folders/…" className={fieldClass} />
          </Field>
          <Field
            label="Note"
            hint="Optional. Shown under the title. With no link, the note is shown instead, e.g. that resources for this year are coming soon."
          >
            <textarea name="description" defaultValue={item?.description} rows={3} className={textareaClass} />
          </Field>
        </EditorCard>
        <EditorCard>
          <EditorActions
            pending={pending}
            status={item?.status}
            previewHref={toPublicHref("/past-questions#resources")}
            viewHref={toPublicHref("/past-questions#resources")}
            error={state.error}
          />
        </EditorCard>
      </form>
      {item ? <DeleteContentButton action={deleteAcademicResource.bind(null, item.id)} label="this resource" /> : null}
    </div>
  );
}
