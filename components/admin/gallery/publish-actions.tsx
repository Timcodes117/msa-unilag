"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { setAlbumPublished } from "@/app/admin/gallery-actions";
import { Button, ButtonLink } from "@/components/ui/button";

/** Publish or hide the album. Sits at the foot of the album side panel. */
export function PublishActions({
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
    <div className="space-y-3">
      <p className="text-xs leading-relaxed text-slate-500">
        {published
          ? "Live on the Gallery page. New photos appear there straight away."
          : ready
            ? "Only admins can see this album until you publish it."
            : "Add at least one photo, then publish."}
      </p>
      {error ? (
        <p role="alert" className="text-xs text-peach-strong">
          {error}
        </p>
      ) : null}
      {published ? (
        <div className="flex flex-col gap-2">
          <ButtonLink href={viewHref} target="_blank" variant="secondary" className="w-full justify-center rounded-lg">
            View on the site ↗
          </ButtonLink>
          <Button type="button" variant="ghost" disabled={pending} onClick={() => change(false)} className="w-full justify-center rounded-lg">
            {pending ? "Hiding…" : "Hide from the site"}
          </Button>
        </div>
      ) : (
        <Button type="button" disabled={pending || !ready} onClick={() => change(true)} className="w-full justify-center rounded-lg">
          {pending ? "Publishing…" : "Publish album"}
        </Button>
      )}
    </div>
  );
}
