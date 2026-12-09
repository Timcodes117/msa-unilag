import type { AcademicResource } from "@/lib/types";

export type ResourceDepartment = { slug: string; name: string; summary: string };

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

const faculty: ResourceDepartment = { slug: "", name: "Whole faculty", summary: "For every department." };

/** Turns “The student association for the Department of Taxation.” into “Department of Taxation”. */
function departmentLine(summary: string) {
  const match = summary.match(/(?:Department of|for) ([^.]+)/);
  return (match ? match[0].replace(/^for /, "") : summary).replace(/\.$/, "");
}

function ResourceRow({ item }: { item: AcademicResource }) {
  if (!item.url) {
    return (
      <div>
        <p className="text-[15px] font-medium tracking-tight">{item.title}</p>
        {item.description ? <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">{item.description}</p> : null}
      </div>
    );
  }
  return (
    <a href={item.url} target="_blank" rel="noreferrer" className="group flex items-start justify-between gap-3">
      <span className="min-w-0">
        <span className="block text-[15px] font-medium tracking-tight group-hover:underline">{item.title}</span>
        {item.description ? <span className="mt-0.5 block text-sm text-muted-foreground">{item.description}</span> : null}
      </span>
      <span className="mt-0.5 inline-flex shrink-0 items-center gap-1 text-[13px] font-medium text-[#1B4FBF]">
        Open <ExternalIcon />
      </span>
    </a>
  );
}

/** Whole-department folders as cards, then each department's materials by year. */
export function AcademicResources({
  resources,
  departments,
}: {
  resources: AcademicResource[];
  departments: ResourceDepartment[];
}) {
  const order = [faculty, ...departments];
  const departmentOf = (item: AcademicResource) => order.find((d) => d.slug === (item.association ?? "")) ?? faculty;
  const rank = (item: AcademicResource) => order.indexOf(departmentOf(item));

  const allFolders = resources.filter((item) => item.level === 0).sort((a, b) => rank(a) - rank(b) || a.order - b.order);
  const general = allFolders.filter((item) => !item.association);
  const folders = allFolders.filter((item) => item.association);
  const byDepartment = Map.groupBy(
    resources.filter((item) => item.level > 0).sort((a, b) => rank(a) - rank(b)),
    departmentOf,
  );

  // The first block of each department carries an anchor, so association cards can link straight to it.
  const anchored = new Set<string>();
  const anchorFor = (department: ResourceDepartment) => {
    const key = department.slug || "faculty";
    if (anchored.has(key)) return undefined;
    anchored.add(key);
    return `resources-${key}`;
  };

  return (
    <div className="space-y-10">
      {general.length ? (
        <div className="space-y-4">
          {general.map((item) => (
            <div
              key={item.id}
              id={anchorFor(faculty)}
              className="flex scroll-mt-28 flex-wrap items-center gap-x-6 gap-y-4 rounded-[1.5rem] bg-ink p-6 text-white sm:p-7"
            >
              <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-white/10">
                <FolderIcon />
              </div>
              <div className="min-w-0 flex-1 basis-64">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-white/60">Whole faculty</p>
                <p className="mt-1 font-display text-xl font-medium tracking-tight">{item.title}</p>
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
        </div>
      ) : null}
      {folders.length ? (
        <div>
          <h3 className="mb-4 font-display text-xl font-medium tracking-tight">By department</h3>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {folders.map((item) => {
            const department = departmentOf(item);
            const card = (
              <>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-2xl bg-ink text-white">
                    <FolderIcon />
                  </div>
                  {item.url ? (
                    <span className="inline-flex items-center gap-1 text-[13px] font-medium text-[#1B4FBF]">
                      Open <ExternalIcon />
                    </span>
                  ) : null}
                </div>
                <p className="mt-5 text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  {department.name}
                </p>
                <p className="mt-1 font-display text-lg font-medium leading-snug tracking-tight group-hover:underline">{item.title}</p>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {item.description ?? departmentLine(department.summary)}
                </p>
              </>
            );
            const className = "group flex scroll-mt-28 flex-col rounded-[1.5rem] border border-border bg-white p-5 transition-colors";
            const id = anchorFor(department);
            return item.url ? (
              <a key={item.id} id={id} href={item.url} target="_blank" rel="noreferrer" className={`${className} hover:border-ink/30`}>
                {card}
              </a>
            ) : (
              <div key={item.id} id={id} className={className}>
                {card}
              </div>
            );
          })}
        </div>
        </div>
      ) : null}

      {[...byDepartment].map(([department, items]) => {
        const byYear = Map.groupBy(
          items.sort((a, b) => a.level - b.level || a.order - b.order),
          (item) => item.level,
        );
        const key = department.slug || "faculty";
        return (
          <div key={key} id={anchorFor(department)} className="scroll-mt-28">
            <h3 className="font-display text-xl font-medium tracking-tight">
              {department.slug ? `${department.name} by year` : "By year"}
            </h3>
            <p className="mb-4 mt-1 text-sm text-muted-foreground">{departmentLine(department.summary)}</p>
            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
              {[...byYear].map(([level, yearItems]) => (
                <section
                  key={level}
                  aria-labelledby={`year-${key}-${level}`}
                  className="flex flex-col rounded-[1.5rem] border border-border bg-white"
                >
                  <header className="border-b border-border px-5 py-4">
                    <h4 id={`year-${key}-${level}`} className="font-display text-lg font-medium tracking-tight">
                      Year {level / 100}
                    </h4>
                    <p className="text-xs text-muted-foreground">{level} Level</p>
                  </header>
                  <ul className="flex-1 divide-y divide-border">
                    {yearItems.map((item) => (
                      <li key={item.id} className="px-5 py-3.5">
                        <ResourceRow item={item} />
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
