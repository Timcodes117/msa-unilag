import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { lagosDate } from "@/lib/datetime";

export function ListRow({
  href,
  mark,
  title,
  description,
  meta,
  action,
  className,
}: {
  href: string;
  mark?: ReactNode;
  title: string;
  description?: string;
  meta?: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group flex items-start gap-4 rounded-[1.25rem] p-4 transition-colors hover:bg-wash",
        className,
      )}
    >
      {mark && (
        <div className="flex h-16 min-w-16 shrink-0 flex-col items-center justify-center rounded-2xl bg-ink px-2 text-center text-white">
          {mark}
        </div>
      )}
      <div className="min-w-0 flex-1">
        {meta && <p className="text-sm text-muted-foreground">{meta}</p>}
        <p className="font-medium tracking-tight text-ink">{title}</p>
        {description && (
          <p className="mt-1 line-clamp-2 text-base leading-relaxed text-muted-foreground">{description}</p>
        )}
      </div>
      {action ?? (
        <span className="mt-1 text-sm text-muted-foreground/0 transition-colors group-hover:text-muted-foreground">
          →
        </span>
      )}
    </Link>
  );
}

export function DateMark({ iso }: { iso?: string }) {
  if (!iso) {
    return <span className="text-sm font-bold uppercase tracking-wide">TBA</span>;
  }
  const date = lagosDate(iso);
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return (
    <>
      <span className="text-xs font-bold uppercase tracking-wide">{months[date.getUTCMonth()]}</span>
      <span className="font-display text-2xl font-semibold leading-none">{date.getUTCDate()}</span>
    </>
  );
}
