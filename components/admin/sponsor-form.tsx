"use client";

import { useActionState } from "react";
import { deleteSponsor, saveSponsor, type ContentActionState } from "@/app/admin/catalog-actions";
import type { Sponsor } from "@/lib/types";
import { fieldClass, textareaClass } from "@/lib/utils";
import { toPublicHref } from "@/lib/urls";
import { DeleteContentButton } from "./delete-content-button";
import { EditorActions } from "./editor-actions";
import { EditorCard, Field } from "./editor-field";
import { ImageField } from "./image-field";

const initial: ContentActionState = { error: null };

export function SponsorForm({ item }: { item?: Sponsor }) {
  const [state, action, pending] = useActionState(saveSponsor, initial);

  return (
    <div className="space-y-6">
      <form action={action} className="space-y-6">
        {item ? <input type="hidden" name="id" value={item.id} /> : null}
        <EditorCard>
          <Field label="Name">
            <input name="name" required defaultValue={item?.name} className={fieldClass} />
          </Field>
          <Field label="Tier" hint="Partner, Gold, etc.">
            <input name="tier" defaultValue={item?.tier} className={fieldClass} />
          </Field>
          <Field label="Description">
            <textarea name="description" defaultValue={item?.description} rows={5} className={textareaClass} />
          </Field>
          <Field label="Website">
            <input name="website" defaultValue={item?.website} placeholder="https://" className={fieldClass} />
          </Field>
        </EditorCard>
        <EditorCard>
          <ImageField purpose="sponsors" defaultUrl={item?.logo} includeAlt={false} />
        </EditorCard>
        <EditorCard>
          <EditorActions
            pending={pending}
            status={item?.status}
            previewHref={toPublicHref("/sponsors")}
            viewHref={toPublicHref("/sponsors")}
            error={state.error}
          />
        </EditorCard>
      </form>
      {item ? <DeleteContentButton action={deleteSponsor.bind(null, item.id)} label="this sponsor" /> : null}
    </div>
  );
}
