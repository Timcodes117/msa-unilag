"use client";

import { useActionState } from "react";
import { saveAlbumDetails } from "@/app/admin/gallery-actions";
import type { ContentActionState } from "@/app/admin/form-helpers";
import { Button } from "@/components/ui/button";
import type { GalleryAlbum } from "@/lib/types";
import { fieldClass } from "@/lib/utils";
import { EditorCard, Field } from "../editor-field";

const initial: ContentActionState = { error: null };

export function AlbumDetailsForm({ album, saved = false }: { album?: GalleryAlbum; saved?: boolean }) {
  const [state, action, pending] = useActionState(saveAlbumDetails, initial);

  return (
    <form action={action}>
      <EditorCard>
        {album ? <input type="hidden" name="id" value={album.id} /> : null}
        <div>
          <h2 className="text-lg font-semibold text-slate-900">{album ? "Album details" : "Step 1: Name the album"}</h2>
          <p className="mt-1 text-sm text-slate-500">
            {album ? "Change these at any time." : "You will add photos on the next screen."}
          </p>
        </div>
        <Field label="Album name" hint="Visitors see this above the photos.">
          <input
            name="title"
            required
            minLength={2}
            maxLength={120}
            defaultValue={album?.title}
            placeholder="e.g. Faculty Week 2026"
            className={fieldClass}
            autoFocus={!album}
          />
        </Field>
        <div className="grid gap-4 sm:grid-cols-[minmax(0,14rem)_1fr]">
          <Field label="Date (optional)" hint="The day the photos were taken.">
            <input name="takenAt" type="date" defaultValue={album?.takenAt} className={fieldClass} />
          </Field>
          <Field label="Short description (optional)" hint="One or two sentences.">
            <textarea
              name="description"
              rows={2}
              maxLength={300}
              defaultValue={album?.description}
              placeholder="e.g. Opening lecture, departmental showcases and the closing social."
              className="w-full rounded-2xl border border-border bg-white px-4 py-3 text-sm text-foreground outline-none transition placeholder:text-muted-foreground/70 focus:border-ink focus:ring-4 focus:ring-ink/5"
            />
          </Field>
        </div>
        <details className="group rounded-2xl border border-slate-100 px-4 py-3" open={Boolean(album?.driveUrl || album?.videoUrl)}>
          <summary className="cursor-pointer text-sm font-medium text-slate-900">
            Optional links: full album on Google Drive, or a video
          </summary>
          <div className="mt-4 space-y-4">
            <Field label="Google Drive link" hint="For the full set of photos. Sharing must be set to “Anyone with the link”.">
              <input
                name="driveUrl"
                type="url"
                defaultValue={album?.driveUrl}
                placeholder="https://drive.google.com/…"
                className={fieldClass}
              />
            </Field>
            <Field label="Video link" hint="A YouTube or Google Drive link. Videos are linked, not uploaded.">
              <input
                name="videoUrl"
                type="url"
                defaultValue={album?.videoUrl}
                placeholder="https://youtube.com/…"
                className={fieldClass}
              />
            </Field>
          </div>
        </details>
        {state.error ? (
          <p role="alert" className="text-sm text-peach-strong">
            {state.error}
          </p>
        ) : null}
        {saved && !state.error ? <p className="text-sm text-emerald-700">Details saved.</p> : null}
        <Button type="submit" disabled={pending}>
          {pending ? "Saving…" : album ? "Save details" : "Create album and add photos →"}
        </Button>
      </EditorCard>
    </form>
  );
}
