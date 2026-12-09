"use client";

import { useActionState } from "react";
import { deleteBlogPost, saveBlogPost, type ContentActionState } from "@/app/admin/content-actions";
import { toDatetimeLocal } from "@/lib/datetime";
import type { BlogPost } from "@/lib/types";
import { fieldClass, textareaClass } from "@/lib/utils";
import { DeleteContentButton } from "./delete-content-button";
import { EditorActions } from "./editor-actions";
import { EditorCard, Field } from "./editor-field";
import { ImageField } from "./image-field";
import { toAdminHref, toPublicHref } from "@/lib/urls";
import { TitleSlugFields } from "./slug-field";

const initial: ContentActionState = { error: null };

export function BlogForm({ item }: { item?: BlogPost }) {
  const [state, action, pending] = useActionState(saveBlogPost, initial);

  return (
    <div className="space-y-6">
      <form action={action} className="space-y-6">
        {item ? <input type="hidden" name="id" value={item.id} /> : null}
        <EditorCard>
          <TitleSlugFields defaultTitle={item?.title} defaultSlug={item?.slug} lockSlug={item?.status === "published"} />
          <Field label="Author">
            <input name="author" defaultValue={item?.author} className={fieldClass} />
          </Field>
          <Field label="Excerpt">
            <textarea name="excerpt" defaultValue={item?.excerpt} rows={3} className={textareaClass} />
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
        </EditorCard>
        <EditorCard>
          <ImageField purpose="blog" defaultUrl={item?.coverImage} includeAlt={false} />
        </EditorCard>
        <EditorCard>
          <EditorActions
            pending={pending}
            status={item?.status}
            previewHref={item ? toAdminHref(`/admin/blog/${item.id}/preview`) : undefined}
            viewHref={item ? toPublicHref(`/blog/${item.slug}`) : undefined}
            error={state.error}
          />
        </EditorCard>
      </form>
      {item ? <DeleteContentButton action={deleteBlogPost.bind(null, item.id)} label="this post" /> : null}
    </div>
  );
}
