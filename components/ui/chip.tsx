import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Chip({
  href,
  children,
  className,
  variant = "outline",
  active = false,
  compact = false,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  variant?: "outline" | "soft";
  active?: boolean;
  compact?: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full font-medium transition-colors",
        active
          ? "border border-ink bg-ink text-white"
          : variant === "soft"
            ? "border border-transparent bg-muted text-muted-foreground hover:text-foreground"
            : "border border-border text-muted-foreground hover:border-ink hover:text-foreground",
        compact ? "h-8 min-h-0 px-3 text-xs" : "min-h-11 px-4 text-sm",
        className,
      )}
    >
      {children}
    </Link>
  );
}
