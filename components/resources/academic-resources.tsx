import type { AcademicResource } from "@/lib/types";

function ExternalIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-3.5" fill="none" aria-hidden>
      <path d="M14 5h5v5M19 5l-8 8M10 6H6a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1v-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function FolderIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden>
      <path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    </svg>
  );
}

/** Drive folders by year, with any every-level folder as a banner above them. */
export function AcademicResources({ resources }: { resources: AcademicResource[] }) {
  const everyLevel = resources.filter((item) => item.level === 0);
  const byYear = Map.groupBy(
    resources.filter((item) => item.level > 0),
    (item) => item.level,
  );

  return (
    <div className="space-y-4">
      {everyLevel.map((item) => (
        <div key={item.id} className="flex flex-wrap items-center gap-x-6 gap-y-4 rounded-[1.5rem] bg-ink p-6 text-white sm:p-7">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white/10">
            <FolderIcon />
          </div>
          <div className="min-w-0 flex-1 basis-64">
            <p className="font-display text-xl font-medium tracking-tight">{item.title}</p>
            {item.description ? <p className="mt-1 text-sm leading-relaxed text-white/70">{item.description}</p> : null}
          </div>
          {item.url ? (
            <a
              href={item.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-white/90"
            >
              Open the Drive <ExternalIcon />
            </a>
          ) : null}
        </div>
      ))}

      {byYear.size ? (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {[...byYear].map(([level, items]) => (
            <section key={level} aria-labelledby={`year-${level}`} className="flex flex-col rounded-[1.5rem] border border-border bg-white">
              <header className="border-b border-border px-5 py-4">
                <h3 id={`year-${level}`} className="font-display text-lg font-medium tracking-tight">
                  Year {level / 100}
                </h3>
                <p className="text-xs text-muted-foreground">{level} Level</p>
              </header>
              <ul className="flex-1 divide-y divide-border">
                {items.map((item) => (
                  <li key={item.id} className="px-5 py-3.5">
                    {item.url ? (
                      <a href={item.url} target="_blank" rel="noreferrer" className="group flex items-start justify-between gap-3">
                        <span className="min-w-0">
                          <span className="block text-[15px] font-medium tracking-tight group-hover:underline">{item.title}</span>
                          {item.description ? (
                            <span className="mt-0.5 block text-sm text-muted-foreground">{item.description}</span>
                          ) : null}
                        </span>
                        <span className="mt-0.5 inline-flex shrink-0 items-center gap-1 text-[13px] font-medium text-[#1B4FBF]">
                          Open <ExternalIcon />
                        </span>
                      </a>
                    ) : (
                      <div>
                        <p className="text-[15px] font-medium tracking-tight">{item.title}</p>
                        {item.description ? (
                          <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">{item.description}</p>
                        ) : null}
                      </div>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      ) : null}
    </div>
  );
}
