import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Eyebrow({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <p
      className={cn(
        "text-[13px] font-bold uppercase tracking-[0.14em] text-ink",
        className,
      )}
    >
      {children}
    </p>
  );
}
