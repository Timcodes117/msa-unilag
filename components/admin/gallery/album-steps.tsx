import { cn } from "@/lib/utils";

const steps = [
  { title: "Name the album", detail: "What happened, and when." },
  { title: "Add photos", detail: "Drop in as many as you like." },
  { title: "Publish", detail: "Visitors see it on the Gallery page." },
];

/** The three steps of making an album, with the current one highlighted. */
export function AlbumSteps({ done }: { done: [boolean, boolean, boolean] }) {
  const current = done.findIndex((value) => !value);
  return (
    <ol className="grid gap-3 rounded-[28px] bg-white p-4 shadow-[0_8px_40px_-12px_rgba(15,23,42,0.08)] sm:grid-cols-3 sm:p-5">
      {steps.map((step, index) => {
        const state = done[index] ? "done" : index === current ? "current" : "todo";
        return (
          <li
            key={step.title}
            className={cn(
              "flex items-start gap-3 rounded-2xl px-3 py-3",
              state === "current" && "bg-slate-900 text-white",
              state !== "current" && "text-slate-700",
            )}
          >
            <span
              className={cn(
                "flex size-7 shrink-0 items-center justify-center rounded-full text-xs font-semibold",
                state === "done" && "bg-emerald-100 text-emerald-800",
                state === "current" && "bg-white text-slate-900",
                state === "todo" && "bg-slate-100 text-slate-500",
              )}
              aria-hidden
            >
              {state === "done" ? "✓" : index + 1}
            </span>
            <span>
              <span className="block text-sm font-semibold">
                {step.title}
                <span className="sr-only">{state === "done" ? " (done)" : state === "current" ? " (next step)" : ""}</span>
              </span>
              <span className={cn("block text-xs", state === "current" ? "text-white/70" : "text-slate-500")}>
                {step.detail}
              </span>
            </span>
          </li>
        );
      })}
    </ol>
  );
}
