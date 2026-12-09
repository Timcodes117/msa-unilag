"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Photo } from "@/components/ui/photo";
import { cn } from "@/lib/utils";

export type GalleryViewItem = {
  id: string;
  /** Used as the image description. */
  title: string;
  /** Shown over the photo when set. */
  caption?: string;
  src: string;
  kind?: "image" | "video";
};

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden>
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function ArrowIcon({ dir }: { dir: "prev" | "next" }) {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden>
      <path
        d={dir === "prev" ? "M14 6l-6 6 6 6" : "M10 6l6 6-6 6"}
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

const bentoAspects = [
  "aspect-[4/5]",
  "aspect-[3/4]",
  "aspect-[1/1]",
  "aspect-[4/3]",
  "aspect-[3/5]",
  "aspect-[5/4]",
];

export function GalleryAlbum({ items }: { items: GalleryViewItem[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const current = open === null ? null : items[open];

  useEffect(() => {
    if (open === null) return;

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(null);
      if (event.key === "ArrowLeft") setOpen((index) => (index === null ? index : (index - 1 + items.length) % items.length));
      if (event.key === "ArrowRight") setOpen((index) => (index === null ? index : (index + 1) % items.length));
    };

    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, items.length]);

  return (
    <>
      <ul className="columns-2 gap-3 sm:columns-3 lg:columns-4 sm:gap-4">
        {items.map((item, index) => (
          <li key={item.id} className="mb-3 break-inside-avoid sm:mb-4">
            <button
              type="button"
              onClick={() => setOpen(index)}
              className="group block w-full cursor-pointer text-left"
              aria-label={`View ${item.title}`}
            >
              <div className="relative overflow-hidden rounded-[1.35rem]">
                {item.kind === "video" ? (
                  <video
                    src={item.src}
                    className={`${bentoAspects[index % bentoAspects.length]} w-full object-cover`}
                    muted
                    playsInline
                    preload="metadata"
                  />
                ) : (
                  <Photo
                    src={item.src}
                    alt={item.title}
                    className={bentoAspects[index % bentoAspects.length]}
                  />
                )}
                {item.caption ? (
                  <p className="pointer-events-none absolute inset-x-0 bottom-0 bg-linear-to-t from-ink/70 to-transparent px-4 pb-4 pt-10 text-sm font-medium text-white">
                    {item.caption}
                  </p>
                ) : null}
              </div>
            </button>
          </li>
        ))}
      </ul>

      {current ? (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-ink/92"
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          onClick={() => setOpen(null)}
        >
          <div className="flex items-center justify-between gap-3 px-4 py-4 sm:px-6">
            <p className="min-w-0 truncate text-sm font-medium text-white">{current.caption ?? ""}</p>
            <button
              type="button"
              onClick={() => setOpen(null)}
              className="flex size-10 shrink-0 items-center justify-center rounded-full bg-white text-ink"
              aria-label="Close"
            >
              <CloseIcon />
            </button>
          </div>
          <div className="relative min-h-0 flex-1 px-4 pb-6 sm:px-10 sm:pb-10">
            <div
              className="relative mx-auto h-full max-w-5xl"
              onClick={(event) => event.stopPropagation()}
            >
              {current.kind === "video" ? (
                <video src={current.src} className="h-full w-full object-contain" controls autoPlay />
              ) : (
                <Image
                  src={current.src}
                  alt={current.title}
                  fill
                  sizes="100vw"
                  className="object-contain"
                  priority
                />
              )}
            </div>
            {items.length > 1 ? (
              <>
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    setOpen((index) => (index === null ? index : (index - 1 + items.length) % items.length));
                  }}
                  className={cn(
                    "absolute left-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink sm:left-6",
                  )}
                  aria-label="Previous photo"
                >
                  <ArrowIcon dir="prev" />
                </button>
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    setOpen((index) => (index === null ? index : (index + 1) % items.length));
                  }}
                  className="absolute right-3 top-1/2 flex size-10 -translate-y-1/2 items-center justify-center rounded-full bg-white text-ink sm:right-6"
                  aria-label="Next photo"
                >
                  <ArrowIcon dir="next" />
                </button>
              </>
            ) : null}
          </div>
        </div>
      ) : null}
    </>
  );
}
