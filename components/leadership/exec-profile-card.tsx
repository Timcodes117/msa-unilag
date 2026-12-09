import Image from "next/image";
import { currentLevel } from "@/lib/academic";
import type { Executive } from "@/lib/types";

export function ExecProfileCard({
  executive,
  currentSession,
  priority = false,
}: {
  executive: Executive;
  currentSession: string;
  priority?: boolean;
}) {
  const level = currentLevel(executive, currentSession);
  const meta = [executive.department, level ? `${level} Level` : null].filter(Boolean).join(" · ");

  return (
    <article className="overflow-hidden rounded-[1.35rem] bg-ink sm:flex">
      <div className="relative aspect-[3/4] sm:w-[17rem] sm:shrink-0 sm:aspect-auto sm:self-stretch sm:min-h-[22rem] lg:w-[19rem]">
        {executive.photo ? (
          <Image
            src={executive.photo}
            alt={executive.name}
            fill
            sizes="(min-width: 1024px) 19rem, (min-width: 640px) 17rem, 100vw"
            className="object-cover"
            style={{ objectPosition: executive.photoPosition ?? "50% 18%" }}
            priority={priority}
          />
        ) : (
          <div className="absolute inset-0 bg-navy" />
        )}
        <div className="absolute inset-0 bg-linear-to-t from-ink via-ink/20 to-transparent sm:bg-linear-to-r sm:from-transparent sm:via-transparent sm:to-ink/40" />
      </div>
      <div className="flex flex-1 flex-col justify-center px-5 py-6 sm:px-8 sm:py-8 lg:px-10">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-peach">
          {executive.position}
        </p>
        <h2 className="mt-2 font-display text-2xl font-medium leading-tight tracking-tight text-white sm:text-3xl">
          {executive.name}
        </h2>
        {meta ? <p className="mt-2 text-sm text-white/65">{meta}</p> : null}
        {executive.bio ? (
          <div className="mt-4 max-w-2xl space-y-3 text-[15px] leading-relaxed text-white/75">
            {executive.bio
              .split(/\n\s*\n/)
              .map((paragraph) => paragraph.trim())
              .filter(Boolean)
              .map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
          </div>
        ) : null}
      </div>
    </article>
  );
}

export function ExecProfiles({
  executives,
  currentSession,
}: {
  executives: Executive[];
  currentSession: string;
}) {
  return (
    <ul className="grid gap-4">
      {executives.map((executive, index) => (
        <li key={executive.id}>
          <ExecProfileCard
            executive={executive}
            currentSession={currentSession}
            priority={index < 2}
          />
        </li>
      ))}
    </ul>
  );
}
