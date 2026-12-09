"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { setAlbumPublished } from "@/app/admin/gallery-actions";
import { Button, ButtonLink } from "@/components/ui/button";
import { EditorCard } from "../editor-field";

export function PublishCard({
  albumId,
  published,
  ready,
  viewHref,
}: {
  albumId: string;
  published: boolean;
  /** True once the album has a photo or a link, so there is something to show. */
  ready: boolean;
  viewHref: string;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const change = (publish: boolean) =>
    startTransition(async () => {
      setError(null);
      try {
        await setAlbumPublished(albumId, publish);
        router.refresh();
      } catch (caught) {
        setError(caught instanceof Error ? caught.message : "Could not change the album.");
      }
    });

  return (
    <EditorCard>
      <div>
        <h2 className="text-lg font-semibold text-slate-900">Step 3: Publish</h2>
        <p className="mt-1 text-sm text-slate-500">
          {published
            ? "This album is live on the Gallery page. New photos you add appear there straight away."
            : ready
              ? "Only admins can see this album. Publish it when the photos are ready."
              : "Add at least one photo first. Only admins can see this album until you publish it."}
        </p>
      </div>
      {error ? (
        <p role="alert" className="text-sm text-peach-strong">
          {error}
        </p>
      ) : null}
      <div className="flex flex-wrap gap-3">
        {published ? (
          <>
            <ButtonLink href={viewHref} target="_blank" variant="secondary">
              View on the site ↗
            </ButtonLink>
            <Button type="button" variant="ghost" disabled={pending} onClick={() => change(false)}>
              {pending ? "Hiding…" : "Hide from the site"}
            </Button>
          </>
        ) : (
          <Button type="button" disabled={pending || !ready} onClick={() => change(true)}>
            {pending ? "Publishing…" : "Publish album"}
          </Button>
        )}
      </div>
    </EditorCard>
  );
}
