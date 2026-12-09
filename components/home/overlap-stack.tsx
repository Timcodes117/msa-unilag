"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { photos } from "@/lib/media";

export type HomeProgramme = { href: string; kicker: string; title: string; text: string };

const calendarProgramme: HomeProgramme = {
  href: "/events",
  kicker: "Calendar",
  title: "Departments and guests on one programme.",
  text: "Everything the whole faculty can attend, in the order the dates are set.",
};

export type FilmShot = { src: string; alt: string; href?: string };

const defaultFilm: FilmShot[] = [
  { src: photos.partnership.src, alt: photos.partnership.alt },
  { src: photos.gate.src, alt: photos.gate.alt },
  { src: "/association/BSA.jpeg", alt: "Business Students Association" },
  { src: "/association/finance.jpeg", alt: "Finance Students Association" },
  { src: photos.welcomeBack.src, alt: photos.welcomeBack.alt },
  { src: photos.championsLeague.src, alt: photos.championsLeague.alt },
];

function FilmMarquee({ shots }: { shots: FilmShot[] }) {
  const windowRef = useRef<HTMLDivElement>(null);
  const setRef = useRef<HTMLUListElement>(null);
  const [copies, setCopies] = useState(4);

  useEffect(() => {
    const measure = () => {
      const view = windowRef.current?.clientWidth ?? 0;
      const setWidth = setRef.current?.getBoundingClientRect().width ?? 0;
      if (!view || !setWidth) return;
      const needed = Math.max(2, Math.ceil(view / setWidth) + 1);
      setCopies((current) => (needed > current ? needed : current));
    };
    measure();
    const observer = new ResizeObserver(measure);
    if (windowRef.current) observer.observe(windowRef.current);
    return () => observer.disconnect();
  }, []);

  const sequence = (copy: number, hidden: boolean) => (
    <ul
      key={copy}
      ref={hidden || copy > 0 ? undefined : setRef}
      className="flex shrink-0 gap-3 pr-3"
      aria-hidden={hidden || undefined}
    >
      {shots.map((shot) => (
        <li key={`${copy}-${shot.src}`} className="shrink-0">
          <Link
            href={shot.href ?? "/gallery"}
            tabIndex={hidden ? -1 : undefined}
            className="relative block h-40 w-32 overflow-hidden rounded-2xl sm:h-44 sm:w-36"
          >
            <Image
              src={shot.src}
              alt={hidden ? "" : shot.alt}
              fill
              sizes="160px"
              className="object-cover object-[center_20%]"
            />
          </Link>
        </li>
      ))}
    </ul>
  );

  return (
    <div ref={windowRef} className="overlap-piece film-marquee-window shrink-0 overflow-hidden px-0 pb-10 pt-3 lg:pb-24">
      <div className="film-marquee flex w-max" style={{ animationDuration: `${copies * 36}s` }}>
        <div className="flex shrink-0">{Array.from({ length: copies }, (_, copy) => sequence(copy, false))}</div>
        <div className="flex shrink-0">{Array.from({ length: copies }, (_, copy) => sequence(copy + copies, true))}</div>
      </div>
    </div>
  );
}

function OverlapSurface({ className, children }: { className?: string; children: ReactNode }) {
  return (
    <div
      className={`overlap-surface relative flex flex-col ${className ?? ""}`}
      style={{ width: "140%", marginLeft: "-20%" }}
    >
      <div
        className="flex min-h-full flex-1 flex-col justify-between"
        style={{ width: "71.4286%", marginLeft: "14.2857%" }}
      >
        {children}
      </div>
    </div>
  );
}

export function OverlapStack({ upcoming = [], film = [] }: { upcoming?: HomeProgramme[]; film?: FilmShot[] }) {
  const shots = film.length >= 4 ? film : [...film, ...defaultFilm].slice(0, Math.max(6, film.length));
  const programmes = [...upcoming.slice(0, 2), calendarProgramme];

  const rootRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    let ctx: { revert: () => void } | undefined;
    let observer: ResizeObserver | undefined;
    let cancelled = false;

    (async () => {
      const gsap = (await import("gsap")).default;
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        const mm = gsap.matchMedia();
        const panels = gsap.utils.toArray<HTMLElement>(".overlap-panel", root);

        mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
          panels.forEach((panel) => {
            const surface = panel.querySelector<HTMLElement>(".overlap-surface");
            if (!surface) return;
            const pieces = surface.querySelectorAll<HTMLElement>(".overlap-piece");
            if (!pieces.length) return;
            gsap.fromTo(
              pieces,
              { y: 64, scale: 0.55, transformOrigin: "50% 100%" },
              {
                y: 0,
                scale: 1,
                ease: "back.out(1.8)",
                duration: 0.62,
                stagger: 0.1,
                scrollTrigger: {
                  trigger: panel,
                  start: "top 72%",
                  toggleActions: "play none none reverse",
                },
              },
            );
          });
        });

        mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
          panels.forEach((panel, index) => {
            // const surface = panel.querySelector<HTMLElement>(".overlap-surface");
            // if (surface) {
            //   const fromStart = index % 2 === 0;
            //   gsap.fromTo(
            //     surface,
            //     { rotate: fromStart ? 5 : -5, transformOrigin: fromStart ? "0% 100%" : "100% 100%" },
            //     {
            //       rotate: 0,
            //       ease: "power2.inOut",
            //       scrollTrigger: {
            //         trigger: panel,
            //         start: "top bottom",
            //         end: "top 20%",
            //         scrub: 0.8,
            //         invalidateOnRefresh: true,
            //       },
            //     },
            //   );
            // }
            gsap.set(panel, { zIndex: index + 1 });
            // if (index === panels.length - 1) return;
            // ScrollTrigger.create({
            //   trigger: panel,
            //   start: "top top",
            //   end: () => `+=${Math.round(panel.offsetHeight)}`,
            //   pin: true,
            //   pinSpacing: false,
            //   anticipatePin: 0,
            //   invalidateOnRefresh: true,
            // });
          });
        });
      }, root);

      const header = document.querySelector("header");
      observer = new ResizeObserver(() => ScrollTrigger.refresh());
      if (header) observer.observe(header);
      ScrollTrigger.refresh();
    })();

    return () => {
      cancelled = true;
      observer?.disconnect();
      ctx?.revert();
    };
  }, []);

  return (
    <section ref={rootRef} className="relative z-10 overflow-x-clip bg-transparent">
      <article className="overlap-panel relative overflow-x-clip">
        <OverlapSurface className="bg-ink text-white lg:h-svh">
          <div className="mx-auto grid w-full max-w-[90rem] gap-8 px-5 pt-16 pb-8 sm:px-6 lg:h-full lg:flex-1 lg:grid-cols-2 lg:items-center lg:gap-12 lg:px-14 lg:pb-16 lg:pt-[calc(var(--header-h,8rem)+2.5rem)]">
            <div className="overlap-piece flex max-w-3xl flex-col">
              <p className="font-display text-5xl font-medium leading-none tracking-[-0.05em] sm:text-6xl">01</p>
              <h2 className="mt-3 max-w-[11ch] font-display text-[2.15rem] font-medium leading-[0.95] tracking-[-0.045em] sm:text-6xl lg:text-[4.25rem]">
                Different departments. One student body.
              </h2>
              <div className="mt-6 h-px w-full max-w-xl bg-white/30" />
              <p className="mt-6 max-w-md text-lg leading-relaxed text-white/90 sm:text-xl">
                Accounting, finance, business, actuarial science, taxation, and employment relations each have a
                departmental association. MSA is the faculty body around them.
              </p>
            </div>
            <Link
              href="/leadership"
              className="overlap-piece relative block aspect-[3/2] w-full overflow-hidden rounded-[1.5rem] bg-white/10 shadow-[0_18px_50px_rgba(0,0,0,0.22)] lg:h-[min(28rem,52vh)] lg:w-auto lg:max-w-full lg:justify-self-end lg:self-center"
            >
              <Image
                src={photos.aboutHero.src}
                alt={photos.aboutHero.alt}
                fill
                quality={90}
                sizes="(min-width: 1024px) 42rem, 100vw"
                className="object-cover"
                style={{ objectPosition: "center" }}
              />
            </Link>
          </div>
        </OverlapSurface>
      </article>

      <article className="overlap-panel relative overflow-x-clip">
        <OverlapSurface className="bg-[#121418] text-white min-h-[100vh] lg:h-svh">
          <div className="mx-auto flex w-full max-w-[90rem] flex-1 flex-col justify-center px-5 py-10 sm:px-6 sm:py-16 lg:px-14">
            <div className="overlap-piece">
              <p className="font-display text-4xl font-medium leading-none tracking-[-0.05em] text-white sm:text-6xl">02</p>
              <h2 className="mt-4 max-w-[16ch] font-display text-[2rem] font-medium leading-[0.98] tracking-[-0.045em] sm:text-5xl lg:text-6xl">
                Programmes the whole faculty can attend.
              </h2>
            </div>
            <ul className="mt-8 grid gap-5 sm:mt-12 sm:gap-10 lg:grid-cols-3 lg:gap-12">
              {programmes.map((tool, index) => (
                <li key={`${tool.href}-${index}`} className="overlap-piece">
                  <Link href={tool.href} className="group block border-t border-white/20 pt-4 lg:pt-6">
                    <span className="text-sm font-medium text-white/55 lg:text-base">{tool.kicker}</span>
                    <span className="mt-1.5 flex items-start gap-1.5 text-base font-medium leading-snug tracking-tight lg:mt-3 lg:text-2xl lg:font-semibold">
                      <span className="underline decoration-white/80 underline-offset-4 lg:no-underline lg:group-hover:underline">
                        {tool.title}
                      </span>
                      <svg viewBox="0 0 16 16" className="mt-0.5 size-3.5 shrink-0 lg:mt-2 lg:size-4" aria-hidden="true">
                        <path
                          d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    <span className="mt-1.5 block max-w-sm text-sm leading-relaxed text-white/70 lg:mt-3 lg:text-lg">
                      {tool.text}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </OverlapSurface>
      </article>

      <article className="overlap-panel relative overflow-x-clip">
        <OverlapSurface className="justify-between bg-ink text-white min-h-[100vh] lg:h-svh">
          <div className="mx-auto flex w-full max-w-[90rem] flex-1 flex-col justify-center px-5 py-10 sm:px-6 lg:px-14 lg:py-8">
            <div className="overlap-piece relative grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
              <span className="absolute left-1/2 top-0 hidden h-full w-px bg-white/25 lg:block" aria-hidden />
              <div>
                <p className="font-display text-4xl font-medium leading-none tracking-[-0.05em] sm:text-6xl">03</p>
                <h2 className="mt-4 max-w-[12ch] font-display text-[2rem] font-medium leading-[0.98] tracking-[-0.045em] sm:text-5xl lg:text-[3.4rem]">
                  After the programme, the room stays open.
                </h2>
              </div>
              <p className="max-w-md text-lg leading-relaxed text-white/90 lg:pl-10">
                When the notice is read, the faculty does not empty out. Games, partnerships, and the photographs that
                stay up after the dates have passed.
              </p>
            </div>
            <div className="mt-10 h-px w-full bg-white/25" />
          </div>
          <FilmMarquee shots={shots} />
        </OverlapSurface>
      </article>
    </section>
  );
}
