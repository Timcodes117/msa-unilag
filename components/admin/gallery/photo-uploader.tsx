"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { addAlbumPhotos } from "@/app/admin/gallery-actions";
import { cn } from "@/lib/utils";

/** Longest side after shrinking. Sharp on any screen, and a few hundred KB as JPEG. */
const MAX_EDGE = 2000;
/** The server accepts up to 4 MB per request; stay below it. */
const MAX_BYTES = 3.8 * 1024 * 1024;
const PARALLEL = 3;

type Upload = {
  key: string;
  name: string;
  state: "waiting" | "uploading" | "done" | "failed";
  url?: string;
  error?: string;
};

async function shrink(file: File): Promise<File> {
  if (file.type === "image/gif" || file.type === "image/svg+xml") {
    if (file.size > MAX_BYTES) throw new Error("This GIF is too large. Keep it under 4 MB.");
    return file;
  }
  const bitmap = await createImageBitmap(file, { imageOrientation: "from-image" }).catch(() => null);
  if (!bitmap) {
    throw new Error("This file can’t be read as a photo. Save it as JPG or PNG and try again.");
  }
  const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
  if (scale === 1 && file.size <= 1.5 * 1024 * 1024 && /^image\/(jpeg|png|webp)$/.test(file.type)) {
    bitmap.close();
    return file;
  }
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bitmap.width * scale);
  canvas.height = Math.round(bitmap.height * scale);
  const context = canvas.getContext("2d");
  if (!context) throw new Error("Your browser could not prepare this photo.");
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  bitmap.close();
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/jpeg", 0.85));
  if (!blob) throw new Error("Your browser could not prepare this photo.");
  if (blob.size > MAX_BYTES) throw new Error("This photo is still too large after shrinking.");
  const name = file.name.replace(/\.[^.]+$/, "") || "photo";
  return new File([blob], `${name}.jpg`, { type: "image/jpeg" });
}

async function upload(file: File) {
  const body = new FormData();
  body.set("file", await shrink(file));
  body.set("purpose", "gallery");
  const response = await fetch("/api/admin/upload", { method: "POST", body });
  const data = (await response.json().catch(() => ({}))) as { url?: string; error?: string };
  if (!response.ok || !data.url) throw new Error(data.error ?? "Upload failed. Check your connection and try again.");
  return data.url;
}

export function PhotoUploader({ albumId, highlight = false }: { albumId: string; highlight?: boolean }) {
  const router = useRouter();
  const input = useRef<HTMLInputElement>(null);
  const [uploads, setUploads] = useState<Upload[]>([]);
  const [busy, setBusy] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!busy) return;
    const warn = (event: BeforeUnloadEvent) => event.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [busy]);

  const update = (key: string, patch: Partial<Upload>) =>
    setUploads((list) => list.map((item) => (item.key === key ? { ...item, ...patch } : item)));

  async function run(files: File[]) {
    const images = files.filter((file) => file.type.startsWith("image/"));
    const skipped = files.length - images.length;
    if (!images.length) {
      setMessage(skipped ? "Only photos can be uploaded here. For a video, add a video link in the album details." : null);
      return;
    }
    const batch: Upload[] = images.map((file, index) => ({
      key: `${Date.now()}-${index}-${file.name}`,
      name: file.name,
      state: "waiting",
    }));
    setUploads((list) => [...list.filter((item) => item.state !== "done"), ...batch]);
    setMessage(skipped ? `${skipped} file${skipped === 1 ? " was" : "s were"} skipped because ${skipped === 1 ? "it is" : "they are"} not a photo.` : null);
    setBusy(true);

    const urls: (string | null)[] = new Array(images.length).fill(null);
    let next = 0;
    async function worker() {
      while (next < images.length) {
        const index = next++;
        const { key } = batch[index];
        update(key, { state: "uploading" });
        try {
          urls[index] = await upload(images[index]);
          update(key, { state: "done", url: urls[index]! });
        } catch (error) {
          update(key, { state: "failed", error: error instanceof Error ? error.message : "Upload failed." });
        }
      }
    }
    await Promise.all(Array.from({ length: Math.min(PARALLEL, images.length) }, worker));

    const uploaded = urls.filter((url): url is string => Boolean(url));
    if (uploaded.length) {
      const error = await addAlbumPhotos(albumId, uploaded);
      if (error) setMessage(error);
      else router.refresh();
    }
    setBusy(false);
  }

  const failed = uploads.filter((item) => item.state === "failed");
  const doneCount = uploads.filter((item) => item.state === "done").length;
  const total = uploads.length;

  return (
    <div className="space-y-4">
      <div
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          if (!busy) void run([...event.dataTransfer.files]);
        }}
        className={cn(
          "flex flex-col items-center justify-center gap-3 rounded-[24px] border-2 border-dashed px-6 py-10 text-center transition",
          dragging ? "border-slate-900 bg-slate-50" : highlight ? "border-slate-400 bg-slate-50/60" : "border-slate-200",
        )}
      >
        <svg viewBox="0 0 24 24" className="size-9 text-slate-400" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
          <path d="M4 16.5V18a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-1.5M12 15V4M7.5 8.5 12 4l4.5 4.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div>
          <p className="text-base font-semibold text-slate-900">Drag photos here</p>
          <p className="mt-1 text-sm text-slate-500">or choose them from your phone or computer. You can pick many at once.</p>
        </div>
        <button
          type="button"
          disabled={busy}
          onClick={() => input.current?.click()}
          className="inline-flex h-11 items-center rounded-full bg-slate-900 px-6 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-60"
        >
          {busy ? `Uploading ${Math.min(doneCount + 1, total)} of ${total}…` : "Choose photos"}
        </button>
        <p className="text-xs text-slate-400">Large photos are shrunk automatically before upload.</p>
        <input
          ref={input}
          type="file"
          accept="image/*"
          multiple
          hidden
          onChange={(event) => {
            const files = [...(event.target.files ?? [])];
            event.target.value = "";
            if (files.length) void run(files);
          }}
        />
      </div>

      {message ? (
        <p role="status" className="rounded-2xl bg-amber-50 px-4 py-3 text-sm text-amber-900">
          {message}
        </p>
      ) : null}

      {total > 0 ? (
        <div className="rounded-2xl bg-slate-50 px-4 py-3">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-slate-900">
              {busy ? "Uploading…" : failed.length ? `${doneCount} added, ${failed.length} failed` : `${doneCount} photo${doneCount === 1 ? "" : "s"} added`}
            </span>
            <span className="text-slate-500">
              {doneCount}/{total}
            </span>
          </div>
          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-200">
            <div className="h-full rounded-full bg-slate-900 transition-all" style={{ width: `${(doneCount / total) * 100}%` }} />
          </div>
          {failed.length ? (
            <ul className="mt-3 space-y-1 text-sm">
              {failed.map((item) => (
                <li key={item.key} className="text-red-800">
                  <span className="font-medium">{item.name}:</span> {item.error}
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
