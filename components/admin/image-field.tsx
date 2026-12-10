"use client";

import { useState } from "react";
import { fieldClass } from "@/lib/utils";
import { Field } from "./editor-field";

export function ImageField({
  purpose,
  defaultUrl = "",
  defaultAlt = "",
  includeAlt = true,
}: {
  purpose: "news" | "blog" | "events" | "leadership" | "gallery" | "sponsors" | "associations";
  defaultUrl?: string | null;
  defaultAlt?: string | null;
  includeAlt?: boolean;
}) {
  const [url, setUrl] = useState(defaultUrl ?? "");
  const [error, setError] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  async function onFile(file: File | undefined) {
    if (!file) return;
    setError(null);
    setUploading(true);
    try {
      const body = new FormData();
      body.set("file", file);
      body.set("purpose", purpose);
      const response = await fetch("/api/admin/upload", { method: "POST", body });
      const data = (await response.json()) as { imageUrl?: string; error?: string };
      if (!response.ok || !data.imageUrl) {
        throw new Error(data.error ?? "Image upload failed.");
      }
      setUrl(data.imageUrl);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Image upload failed.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="space-y-4">
      <input type="hidden" name="imageSrc" value={url} />
      <Field label="Image" hint="Upload a file to the faculty R2 bucket, or paste a URL.">
        <input
          type="file"
          accept="image/*"
          disabled={uploading}
          onChange={(event) => void onFile(event.target.files?.[0])}
          className="block w-full text-sm text-slate-600 file:mr-3 file:rounded-full file:border-0 file:bg-slate-900 file:px-4 file:py-2 file:text-xs file:font-medium file:text-white"
        />
      </Field>
      <Field label="Image URL">
        <input
          value={url}
          onChange={(event) => setUrl(event.target.value)}
          placeholder="https://… or /news/example.jpg"
          className={fieldClass}
        />
      </Field>
      {includeAlt ? (
        <Field label="Image description">
          <input name="imageAlt" defaultValue={defaultAlt ?? ""} placeholder="What the image shows" className={fieldClass} />
        </Field>
      ) : null}
      {uploading ? <p className="text-xs text-slate-500">Uploading…</p> : null}
      {error ? (
        <p role="alert" className="text-sm text-peach-strong">
          {error}
        </p>
      ) : null}
      {url ? (
        <div className="overflow-hidden rounded-2xl bg-slate-100">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={url} alt="" className="h-48 w-full object-cover" />
          <button
            type="button"
            onClick={() => setUrl("")}
            className="w-full py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 hover:text-slate-900"
          >
            Remove image
          </button>
        </div>
      ) : null}
    </div>
  );
}
