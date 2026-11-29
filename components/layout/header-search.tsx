"use client";

import { useEffect, useRef, useState } from "react";
import { IconSearch } from "@/components/ui/icon-well";
import { cn } from "@/lib/utils";

export function HeaderSearch({
  variant = "field",
  className,
  autoFocus = false,
}: {
  variant?: "icon" | "field";
  className?: string;
  autoFocus?: boolean;
}) {
  const [open, setOpen] = useState(variant === "field");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (variant === "icon" && open) inputRef.current?.focus();
  }, [open, variant]);

  if (variant === "field") {
    return (
      <form action="/search" role="search" className={cn("relative min-w-0", className)}>
        <button
          type="submit"
          aria-label="Search"
          className="absolute left-1 top-1/2 flex size-7 -translate-y-1/2 items-center justify-center rounded-full text-ink"
        >
          <IconSearch />
        </button>
        <input
          type="search"
          name="q"
          placeholder="Search"
          aria-label="Search the website"
          autoFocus={autoFocus}
          className="h-11 w-full rounded-full border border-ink/10 bg-wash pl-9 pr-3 text-base text-foreground outline-none placeholder:text-muted-foreground focus-visible:outline-cta"
        />
      </form>
    );
  }

  return (
    <form action="/search" role="search" className={cn("flex items-center", className)}>
      {open && (
        <input
          ref={inputRef}
          type="search"
          name="q"
          placeholder="Search"
          aria-label="Search the website"
          className="mr-2 h-11 w-44 rounded-full border border-ink/10 bg-wash px-4 text-base text-foreground outline-none placeholder:text-muted-foreground sm:w-56"
        />
      )}
      <button
        type={open ? "submit" : "button"}
        aria-label={open ? "Submit search" : "Open search"}
        aria-expanded={open}
        className="flex size-11 items-center justify-center rounded-full text-ink hover:bg-wash"
        onClick={() => {
          if (!open) setOpen(true);
        }}
      >
        <IconSearch />
      </button>
    </form>
  );
}
