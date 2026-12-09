"use client";

import { useActionState } from "react";
import { deleteEvent, saveEvent, type ContentActionState } from "@/app/admin/content-actions";
import { toDatetimeLocal } from "@/lib/datetime";
import type { MsaEvent } from "@/lib/types";
import { fieldClass, textareaClass } from "@/lib/utils";
import { DeleteContentButton } from "./delete-content-button";
import { EditorActions } from "./editor-actions";
import { EditorCard, Field } from "./editor-field";
import { ImageField } from "./image-field";
import { toAdminHref, toPublicHref } from "@/lib/urls";
import { TitleSlugFields } from "./slug-field";

const initial: ContentActionState = { error: null };

export function EventForm({ item }: { item?: MsaEvent }) {
  const [state, action, pending] = useActionState(saveEvent, initial);

  return (
    <div className="space-y-6">
      <form action={action} className="space-y-6">
        {item ? <input type="hidden" name="id" value={item.id} /> : null}
        <EditorCard>
          <TitleSlugFields defaultTitle={item?.title} defaultSlug={item?.slug} lockSlug={item?.status === "published"} />
          <Field label="Summary">
            <textarea name="summary" defaultValue={item?.summary} rows={3} className={textareaClass} />
          </Field>
          <Field label="Body" hint="Use a blank line between paragraphs. Leave the date empty if it is still to be announced.">
            <textarea name="body" defaultValue={item?.body} rows={12} className={`${textareaClass} min-h-[18rem]`} />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Starts">
              <input
                type="datetime-local"
                name="startsAt"
                defaultValue={toDatetimeLocal(item?.startsAt)}
                className={fieldClass}
              />
            </Field>
            <Field label="Ends">
              <input
                type="datetime-local"
                name="endsAt"
                defaultValue={toDatetimeLocal(item?.endsAt)}
                className={fieldClass}
              />
            </Field>
          </div>
          <Field label="Location">
            <input name="location" defaultValue={item?.location} placeholder="Optional" className={fieldClass} />
          </Field>
        </EditorCard>
        <EditorCard>
          <ImageField purpose="events" defaultUrl={item?.image?.src} defaultAlt={item?.image?.alt} />
        </EditorCard>
        <EditorCard>
          <EditorActions
            pending={pending}
            status={item?.status}
            previewHref={item ? toAdminHref(`/admin/events/${item.id}/preview`) : undefined}
            viewHref={item ? toPublicHref(`/events/${item.slug}`) : undefined}
            error={state.error}
          />
        </EditorCard>
      </form>
      {item ? <DeleteContentButton action={deleteEvent.bind(null, item.id)} label="this event" /> : null}
    </div>
  );
}
