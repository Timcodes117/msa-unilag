"use client";

import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export type HeroSlide = {
  href: string;
  title: string;
  subtitle?: string;
  image?: { src: string; alt: string; fit?: "cover" | "contain" };
  accent?: { src: string; alt: string; className?: string };
  watermark?: string;
};

function ArrowIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-4" fill="none" aria-hidden>
      <path
        d="M7 12h10M13 7l5 5-5 5"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function HeroCarousel({ slides }: { slides: HeroSlide[] }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
    skipSnaps: false,
    startIndex: 0,
  });
  const [selected, setSelected] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelected(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  const releaseOverflow = useCallback(() => {
    if (!emblaApi) return;
    emblaApi.rootNode().style.overflow = "visible";
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    releaseOverflow();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    emblaApi.on("reInit", releaseOverflow);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
      emblaApi.off("reInit", releaseOverflow);
    };
  }, [emblaApi, onSelect, releaseOverflow]);

  useEffect(() => {
    if (!emblaApi) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const root = emblaApi.rootNode();
    let hover = false;
    let hold = false;
    const paused = () => hover || hold || document.hidden;

    const timer = window.setInterval(() => {
      if (paused()) return;
      emblaApi.scrollNext();
    }, 4500);

    const onEnter = () => {
      hover = true;
    };
    const onLeave = () => {
      hover = false;
    };
    const onHold = () => {
      hold = true;
    };
    const onRelease = () => {
      hold = false;
    };

    root.addEventListener("mouseenter", onEnter);
    root.addEventListener("mouseleave", onLeave);
    root.addEventListener("focusin", onHold);
    root.addEventListener("focusout", onRelease);
    emblaApi.on("pointerDown", onHold);
    emblaApi.on("pointerUp", onRelease);
    emblaApi.on("settle", onRelease);

    return () => {
      window.clearInterval(timer);
      root.removeEventListener("mouseenter", onEnter);
      root.removeEventListener("mouseleave", onLeave);
      root.removeEventListener("focusin", onHold);
      root.removeEventListener("focusout", onRelease);
      emblaApi.off("pointerDown", onHold);
      emblaApi.off("pointerUp", onRelease);
      emblaApi.off("settle", onRelease);
    };
  }, [emblaApi]);

  return (
    <div
      className="relative overflow-visible"
      aria-roledescription="carousel"
      aria-label="Featured destinations"
    >
      <div className="cursor-grab active:cursor-grabbing" ref={emblaRef}>
        <div className="flex touch-pan-y gap-3 sm:gap-4">
          {slides.map((slide, index) => {
            const active = index === selected;
            return (
              <div
                key={`${slide.href}-${index}`}
                className="relative min-w-0 shrink-0 grow-0 basis-[80vw] [clip-path:inset(-8rem_0_0_0)]"
              >
                <Link
                  href={slide.href}
                  className={cn(
                    "group relative block transition-transform duration-500 ease-out",
                    active ? "scale-100" : "scale-[0.96]",
                  )}
                  aria-label={slide.title}
                  aria-current={active ? "true" : undefined}
                >
                  <div className="relative isolate aspect-[5/2] overflow-hidden rounded-[1.5rem] bg-ink lg:aspect-[4/1]">
                    {slide.image ? (
                      <Image
                        src={slide.image.src}
                        alt={slide.image.alt}
                        fill
                        sizes="80vw"
                        className={slide.image.fit === "contain" ? "object-contain bg-ink" : "object-cover"}
                        priority={index < 3}
                      />
                    ) : (
                      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_58%_50%,rgba(27,79,191,0.32),transparent_55%)]" />
                    )}
                    {slide.image ? (
                      <div
                        className={cn(
                          "absolute inset-0 bg-linear-to-t from-ink/70 via-ink/10 to-transparent",
                          active && "via-ink/5",
                        )}
                      />
                    ) : null}
                    {slide.watermark ? (
                      <div
                        className="pointer-events-none absolute inset-0 z-[1] flex items-center justify-center pr-[26%] pt-2"
                        aria-hidden
                      >
                        <p className="select-none text-center font-display font-black uppercase leading-[0.76] tracking-[-0.06em] text-white/28">
                          {slide.watermark.split(" ").map((word) => (
                            <span
                              key={word}
                              className={
                                word.length <= 3
                                  ? "mb-1 block text-[clamp(0.7rem,1.5vw,1.05rem)] font-semibold tracking-[0.42em] text-white/40"
                                  : "block text-[clamp(3.2rem,12vw,10.5rem)]"
                              }
                            >
                              {word}
                            </span>
                          ))}
                        </p>
                      </div>
                    ) : null}
                    <div
                      className={cn(
                        "absolute inset-x-0 z-20 flex items-end justify-between gap-3 p-5 sm:p-7",
                        active ? "top-0 items-start" : "bottom-0",
                      )}
                    >
                      <div className="max-w-[58%] lg:max-w-none">
                        <p className="line-clamp-2 font-display text-[17px] font-medium leading-snug tracking-tight text-white sm:text-xl">
                          {slide.title}
                        </p>
                        {slide.subtitle && (
                          <p className="mt-1 text-sm text-white/75">{slide.subtitle}</p>
                        )}
                      </div>
                      <span className="flex size-9 shrink-0 items-center justify-center rounded-full border border-white/55 text-white transition-colors group-hover:bg-white group-hover:text-ink sm:size-10">
                        <ArrowIcon />
                      </span>
                    </div>
                  </div>
                  {slide.accent ? (
                    <div
                      className={
                        slide.accent.className ??
                        "pointer-events-none absolute -top-[15%] right-[3%] z-10 h-[155%] w-[42%] sm:right-[4%] sm:w-[40%]"
                      }
                    >
                      <Image
                        src={slide.accent.src}
                        alt=""
                        fill
                        sizes="34vw"
                        className="object-contain object-top drop-shadow-[0_16px_24px_rgba(0,0,0,0.35)]"
                        priority={index < 3}
                      />
                    </div>
                  ) : null}
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
