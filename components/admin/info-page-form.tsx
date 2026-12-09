"use client";

import { useActionState } from "react";
import { saveInfoPage, type ContentActionState } from "@/app/admin/catalog-actions";
import type { InfoPage } from "@/lib/types";
import { fieldClass, textareaClass } from "@/lib/utils";
import { toPublicHref } from "@/lib/urls";
import { EditorActions } from "./editor-actions";
import { EditorCard, Field } from "./editor-field";
import { FileUrlField } from "./file-url-field";

const initial: ContentActionState = { error: null };

export function InfoPageForm({ item }: { item: InfoPage }) {
  const [state, action, pending] = useActionState(saveInfoPage, initial);

  return (
    <form action={action} className="space-y-6">
      <input type="hidden" name="slug" value={item.slug} />
      <EditorCard>
        <Field label="Title">
          <input name="title" required defaultValue={item.title} className={fieldClass} />
        </Field>
        <Field label="Body" hint="Use a blank line between paragraphs.">
          <textarea name="body" defaultValue={item.body ?? ""} rows={14} className={`${textareaClass} min-h-[18rem]`} />
        </Field>
        {item.slug === "constitution" ? (
          <FileUrlField
            name="documentUrl"
            label="Constitution PDF"
            defaultUrl={item.documentUrl ?? ""}
            purpose="constitution"
            accept="application/pdf,.pdf"
            hint="Upload the PDF to the faculty R2 bucket, or keep /constitution.pdf."
          />
        ) : null}
      </EditorCard>
      <EditorCard>
        <EditorActions
          pending={pending}
          simple
          previewHref={toPublicHref(`/${item.slug}`)}
          error={state.error}
        />
      </EditorCard>
    </form>
  );
}
