"use client";

import { useActionState } from "react";
import { deleteAssociation, saveAssociation, type ContentActionState } from "@/app/admin/catalog-actions";
import { slugify } from "@/lib/slug";
import type { Association } from "@/lib/types";
import { fieldClass, textareaClass } from "@/lib/utils";
import { toPublicHref } from "@/lib/urls";
import { DeleteContentButton } from "./delete-content-button";
import { EditorActions } from "./editor-actions";
import { EditorCard, Field } from "./editor-field";
import { ImageField } from "./image-field";

const initial: ContentActionState = { error: null };

export function AssociationForm({ item }: { item?: Association }) {
  const [state, action, pending] = useActionState(saveAssociation, initial);

  return (
    <div className="space-y-6">
      <form action={action} className="space-y-6">
        {item ? <input type="hidden" name="id" value={item.id} /> : null}
        <EditorCard>
          <Field label="Name">
            <input name="name" required defaultValue={item?.name} className={fieldClass} />
          </Field>
          <Field label="URL slug">
            <input name="slug" defaultValue={item?.slug ?? slugify(item?.name ?? "")} className={fieldClass} />
          </Field>
          <Field label="Description">
            <textarea name="summary" required defaultValue={item?.summary} rows={4} className={textareaClass} />
          </Field>
          <Field label="Website" hint="Optional. Leave blank if they do not have a site.">
            <input name="website" defaultValue={item?.website} placeholder="https://" className={fieldClass} />
          </Field>
        </EditorCard>
        <EditorCard>
          <ImageField purpose="associations" defaultUrl={item?.photo} includeAlt={false} />
          <Field label="Photo crop">
            <input name="photoPosition" defaultValue={item?.photoPosition} className={fieldClass} />
          </Field>
        </EditorCard>
        <EditorCard>
          <EditorActions pending={pending} simple previewHref={toPublicHref("/associations")} error={state.error} />
        </EditorCard>
      </form>
      {item ? <DeleteContentButton action={deleteAssociation.bind(null, item.id)} label="this association" /> : null}
    </div>
  );
}
