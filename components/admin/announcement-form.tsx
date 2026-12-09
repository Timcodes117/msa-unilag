"use client";

import { useActionState } from "react";
import { deleteAnnouncement, saveAnnouncement, type ContentActionState } from "@/app/admin/content-actions";
import { toDatetimeLocal } from "@/lib/datetime";
import type { Announcement } from "@/lib/types";
import { fieldClass, textareaClass } from "@/lib/utils";
import { DeleteContentButton } from "./delete-content-button";
import { EditorActions } from "./editor-actions";
import { EditorCard, Field } from "./editor-field";
import { ImageField } from "./image-field";
import { LinksField } from "./links-field";
import { toAdminHref, toPublicHref } from "@/lib/urls";
import { TitleSlugFields } from "./slug-field";

const initial: ContentActionState = { error: null };

export function AnnouncementForm({ item }: { item?: Announcement }) {
  const [state, action, pending] = useActionState(saveAnnouncement, initial);

  return (
    <div className="space-y-6">
      <form action={action} className="space-y-6">
        {item ? <input type="hidden" name="id" value={item.id} /> : null}
        <EditorCard>
          <TitleSlugFields defaultTitle={item?.title} defaultSlug={item?.slug} lockSlug={item?.status === "published"} />
          <Field label="Summary">
            <textarea name="summary" defaultValue={item?.summary} rows={3} className={textareaClass} />
          </Field>
          <Field label="Body" hint="Use a blank line between paragraphs.">
            <textarea name="body" defaultValue={item?.body} rows={12} className={`${textareaClass} min-h-[18rem]`} />
          </Field>
          <Field label="Published date">
            <input
              type="datetime-local"
              name="publishedAt"
              defaultValue={toDatetimeLocal(item?.publishedAt)}
              className={fieldClass}
            />
          </Field>
          <label className="flex items-center gap-3 text-sm text-slate-700">
            <input
              type="checkbox"
              name="pinned"
              defaultChecked={item?.pinned}
              className="size-4 rounded border-slate-300"
            />
            Pin this announcement
          </label>
        </EditorCard>
        <EditorCard>
          <ImageField purpose="news" defaultUrl={item?.image?.src} defaultAlt={item?.image?.alt} />
          <LinksField defaultLinks={item?.links} />
        </EditorCard>
        <EditorCard>
          <EditorActions
            pending={pending}
            status={item?.status}
            previewHref={item ? toAdminHref(`/admin/news/${item.id}/preview`) : undefined}
            viewHref={item ? toPublicHref(`/news/${item.slug}`) : undefined}
            error={state.error}
          />
        </EditorCard>
      </form>
      {item ? (
        <DeleteContentButton action={deleteAnnouncement.bind(null, item.id)} label="this announcement" />
      ) : null}
    </div>
  );
}
