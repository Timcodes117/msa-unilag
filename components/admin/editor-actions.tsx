"use client";

import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { Button, ButtonLink } from "@/components/ui/button";

function SavedNotice() {
  const saved = useSearchParams().get("saved") === "1";
  if (!saved) return null;
  return <p className="text-sm text-emerald-700">Saved.</p>;
}

export function EditorActions({
  pending,
  status,
  viewHref,
  previewHref,
  error,
  saveLabel = "Save draft",
  simple = false,
}: {
  pending: boolean;
  status?: "draft" | "published";
  viewHref?: string;
  previewHref?: string;
  error?: string | null;
  saveLabel?: string;
  simple?: boolean;
}) {
  return (
    <div className="space-y-3">
      <Suspense fallback={null}>
        <SavedNotice />
      </Suspense>
      {error ? (
        <p role="alert" className="text-sm text-peach-strong">
          {error}
        </p>
      ) : null}
      <div className="flex flex-wrap gap-3">
        {simple ? (
          <Button type="submit" disabled={pending}>
            {pending ? "Saving…" : "Save"}
          </Button>
        ) : (
          <>
            <Button type="submit" name="intent" value="draft" disabled={pending} variant="secondary">
              {pending ? "Saving…" : saveLabel}
            </Button>
            <Button type="submit" name="intent" value="publish" disabled={pending}>
              Publish
            </Button>
            {status === "published" ? (
              <Button type="submit" name="intent" value="unpublish" disabled={pending} variant="ghost">
                Unpublish
              </Button>
            ) : null}
          </>
        )}
        {previewHref ? (
          <ButtonLink href={previewHref} target="_blank" variant="ghost">
            Preview
          </ButtonLink>
        ) : null}
        {status === "published" && viewHref ? (
          <ButtonLink href={viewHref} target="_blank" variant="ghost">
            View on site
          </ButtonLink>
        ) : null}
      </div>
      {!simple && status !== "published" ? (
        <p className="text-xs text-slate-500">Drafts are not visible to public visitors.</p>
      ) : null}
    </div>
  );
}
