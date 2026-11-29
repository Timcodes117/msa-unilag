import type { ReactNode } from "react";

/** Marks content that MSA has not supplied yet, so it is never mistaken for official copy. */
export function Placeholder({ children }: { children?: ReactNode }) {
  return (
    <div className="rounded-[1.25rem] border border-border bg-white px-5 py-4 text-sm leading-relaxed text-ink/80">
      <span className="font-semibold">Placeholder:</span>{" "}
      {children ?? "Awaiting approved content from MSA."}
    </div>
  );
}

export function EmptyState({ title, description }: { title: string; description?: string }) {
  return (
    <div className="rounded-[1.5rem] border border-border bg-white px-8 py-14 text-center">
      <p className="text-lg font-semibold tracking-tight">{title}</p>
      {description && <p className="mt-2 text-sm text-muted-foreground">{description}</p>}
    </div>
  );
}
