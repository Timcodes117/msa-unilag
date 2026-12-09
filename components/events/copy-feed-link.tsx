"use client";

import { useState } from "react";

/** Copies the calendar address, for calendar apps that take a link (e.g. Android's "add by URL"). */
export function CopyFeedLink({ url, className }: { url: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      className={className}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(url);
          setCopied(true);
          setTimeout(() => setCopied(false), 2000);
        } catch {
          window.prompt("Copy this calendar link:", url);
        }
      }}
    >
      {copied ? "Link copied" : "Copy link"}
    </button>
  );
}
