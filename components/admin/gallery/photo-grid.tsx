"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { deletePhoto, movePhoto, savePhotoCaption, setAlbumCover } from "@/app/admin/gallery-actions";
import { cn } from "@/lib/utils";

export type AdminPhoto = { id: string; caption: string; src: string };

function PhotoCard({
  albumId,
  photo,
  isCover,
  isFirst,
  isLast,
}: {
  albumId: string;
  photo: AdminPhoto;
  isCover: boolean;
  isFirst: boolean;
  isLast: boolean;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const [confirming, setConfirming] = useState(false);
  const [caption, setCaption] = useState(photo.caption);
  const [savedCaption, setSavedCaption] = useState(photo.caption);

  const act = (work: () => Promise<void>) =>
    startTransition(async () => {
      await work();
      router.refresh();
    });

  const small = "rounded-full px-2.5 py-1 text-xs font-medium transition disabled:opacity-40";

  return (
    <li className={cn("overflow-hidden rounded-2xl border bg-white", isCover ? "border-slate-900" : "border-slate-100", pending && "opacity-60")}>
      <div className="relative aspect-[4/3] bg-slate-100">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={photo.src} alt={caption || "Album photo"} className="h-full w-full object-cover" loading="lazy" />
        {isCover ? (
          <span className="absolute left-2 top-2 rounded-full bg-slate-900 px-2.5 py-1 text-[11px] font-semibold text-white">
            Cover photo
          </span>
        ) : null}
      </div>
      <div className="space-y-2 p-3">
        <label className="block">
          <span className="sr-only">Caption</span>
          <input
            value={caption}
            maxLength={140}
            placeholder="Add a caption (optional)"
            onChange={(event) => setCaption(event.target.value)}
            onBlur={() => {
              if (caption.trim() === savedCaption.trim()) return;
              setSavedCaption(caption);
              act(() => savePhotoCaption(photo.id, caption));
            }}
            onKeyDown={(event) => {
              if (event.key === "Enter") event.currentTarget.blur();
            }}
            className="h-9 w-full rounded-xl border border-slate-200 px-3 text-sm outline-none focus:border-slate-900"
          />
        </label>
        {confirming ? (
          <div className="flex items-center justify-between gap-2 rounded-xl bg-red-50 px-2 py-1.5">
            <span className="text-xs font-medium text-red-900">Delete this photo?</span>
            <span className="flex gap-1">
              <button type="button" disabled={pending} onClick={() => act(() => deletePhoto(albumId, photo.id))} className={cn(small, "bg-red-700 text-white")}>
                Delete
              </button>
              <button type="button" disabled={pending} onClick={() => setConfirming(false)} className={cn(small, "text-slate-600")}>
                Keep
              </button>
            </span>
          </div>
        ) : (
          <div className="flex flex-wrap items-center gap-1">
            {!isCover ? (
              <button type="button" disabled={pending} onClick={() => act(() => setAlbumCover(albumId, photo.id))} className={cn(small, "bg-slate-100 text-slate-800 hover:bg-slate-200")}>
                Make cover
              </button>
            ) : null}
            <button
              type="button"
              disabled={pending || isFirst}
              onClick={() => act(() => movePhoto(albumId, photo.id, -1))}
              className={cn(small, "bg-slate-50 text-slate-700 hover:bg-slate-100")}
              aria-label="Move earlier"
              title="Move earlier"
            >
              ← Earlier
            </button>
            <button
              type="button"
              disabled={pending || isLast}
              onClick={() => act(() => movePhoto(albumId, photo.id, 1))}
              className={cn(small, "bg-slate-50 text-slate-700 hover:bg-slate-100")}
              aria-label="Move later"
              title="Move later"
            >
              Later →
            </button>
            <button type="button" disabled={pending} onClick={() => setConfirming(true)} className={cn(small, "ml-auto text-red-700 hover:bg-red-50")}>
              Delete
            </button>
          </div>
        )}
      </div>
    </li>
  );
}

export function PhotoGrid({ albumId, coverId, photos }: { albumId: string; coverId?: string; photos: AdminPhoto[] }) {
  if (!photos.length) {
    return <p className="text-sm text-slate-500">No photos yet. Add some above.</p>;
  }
  const cover = photos.some((photo) => photo.id === coverId) ? coverId : photos[0].id;
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {photos.map((photo, index) => (
        <PhotoCard
          key={photo.id}
          albumId={albumId}
          photo={photo}
          isCover={photo.id === cover}
          isFirst={index === 0}
          isLast={index === photos.length - 1}
        />
      ))}
    </ul>
  );
}
