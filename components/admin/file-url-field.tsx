"use client";

import { useState } from "react";
import { fieldClass } from "@/lib/utils";
import { Field } from "./editor-field";

export function FileUrlField({
  name = "fileUrl",
  label = "File URL",
  defaultUrl = "",
  hint = "Upload a file to the faculty R2 bucket, or paste a link.",
  purpose = "gallery",
  accept,
  allowUpload = true,
  placeholder = "https://",
}: {
  name?: string;
  label?: string;
  defaultUrl?: string | null;
  hint?: string;
  purpose?: "constitution" | "gallery";
  accept?: string;
  allowUpload?: boolean;
  placeholder?: string;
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
      const data = (await response.json()) as { url?: string; imageUrl?: string; error?: string };
      const next = data.url || data.imageUrl;
      if (!response.ok || !next) {
        throw new Error(data.error ?? "Upload failed.");
      }
      setUrl(next);
    } catch (caught) {
      setError(caught instanceof Error ? caught.message : "Upload failed.");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div className="space-y-4">
      <input type="hidden" name={name} value={url} />
      {allowUpload ? (
        <Field label={label} hint={hint}>
          <input
            type="file"
            accept={accept}
            disabled={uploading}
            onChange={(event) => void onFile(event.target.files?.[0])}
            className="block w-full text-sm text-slate-600 file:mr-3 file:rounded-full file:border-0 file:bg-slate-900 file:px-4 file:py-2 file:text-xs file:font-medium file:text-white"
          />
        </Field>
      ) : null}
      <Field label={allowUpload ? "File URL" : label} hint={allowUpload ? undefined : hint}>
        <input
          value={url}
          onChange={(event) => setUrl(event.target.value)}
          placeholder={placeholder}
          className={fieldClass}
        />
      </Field>
      {uploading ? <p className="text-xs text-slate-500">Uploading…</p> : null}
      {error ? (
        <p role="alert" className="text-sm text-peach-strong">
          {error}
        </p>
      ) : null}
      {url ? (
        <a href={url} target="_blank" rel="noreferrer" className="text-xs font-medium text-slate-600 underline">
          Open file
        </a>
      ) : null}
    </div>
  );
}
