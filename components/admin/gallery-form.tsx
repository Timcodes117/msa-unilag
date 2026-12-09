"use client";

import { useActionState, useState } from "react";
import { deleteGalleryItem, saveGalleryItem, type ContentActionState } from "@/app/admin/catalog-actions";
import type { GalleryItem } from "@/lib/types";
import { fieldClass } from "@/lib/utils";
import { toPublicHref } from "@/lib/urls";
import { DeleteContentButton } from "./delete-content-button";
import { EditorActions } from "./editor-actions";
import { EditorCard, Field } from "./editor-field";
import { FileUrlField } from "./file-url-field";
import { ImageField } from "./image-field";

const initial: ContentActionState = { error: null };

export function GalleryForm({ item }: { item?: GalleryItem }) {
  const [state, action, pending] = useActionState(saveGalleryItem, initial);
  const [kind, setKind] = useState(item?.kind ?? "image");
  const [sourceType, setSourceType] = useState(item?.source?.type ?? "upload");
  const defaultUrl = item?.source?.type === "drive" ? item.source.url : item?.source?.type === "upload" ? item.source.src : "";

  return (
    <div className="space-y-6">
      <form action={action} className="space-y-6">
        {item ? <input type="hidden" name="id" value={item.id} /> : null}
        <input type="hidden" name="kind" value={kind} />
        <input type="hidden" name="sourceType" value={sourceType} />
        <EditorCard>
          <Field label="Title">
            <input name="title" required defaultValue={item?.title} className={fieldClass} />
          </Field>
          <Field label="Album">
            <input name="album" defaultValue={item?.album} placeholder="e.g. Faculty Week" className={fieldClass} />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Media">
              <select
                value={kind}
                onChange={(event) => setKind(event.target.value === "video" ? "video" : "image")}
                className={fieldClass}
              >
                <option value="image">Image</option>
                <option value="video">Video</option>
              </select>
            </Field>
            <Field label="Source">
              <select
                value={sourceType}
                onChange={(event) => setSourceType(event.target.value === "drive" ? "drive" : "upload")}
                className={fieldClass}
              >
                <option value="upload">Uploaded file / URL</option>
                <option value="drive">Google Drive</option>
              </select>
            </Field>
          </div>
        </EditorCard>
        <EditorCard>
          {kind === "image" && sourceType === "upload" ? (
            <ImageField purpose="gallery" defaultUrl={defaultUrl} includeAlt={false} />
          ) : sourceType === "drive" ? (
            <FileUrlField
              name="mediaUrl"
              label="Google Drive URL"
              defaultUrl={defaultUrl}
              allowUpload={false}
              hint="Paste a share link. Anyone with the link must be able to view it."
            />
          ) : (
            <FileUrlField
              name="mediaUrl"
              label="Video"
              defaultUrl={defaultUrl}
              purpose="gallery"
              accept="video/*"
              hint="Upload the video to the faculty R2 bucket, or paste a file link."
            />
          )}
        </EditorCard>
        <EditorCard>
          <EditorActions
            pending={pending}
            status={item?.status}
            previewHref={toPublicHref("/gallery")}
            viewHref={toPublicHref("/gallery")}
            error={state.error}
          />
        </EditorCard>
      </form>
      {item ? <DeleteContentButton action={deleteGalleryItem.bind(null, item.id)} label="this gallery item" /> : null}
    </div>
  );
}
