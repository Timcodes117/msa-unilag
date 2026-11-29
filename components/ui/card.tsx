import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Photo } from "./photo";

export function Card({
  className,
  children,
  tone = "white",
}: {
  className?: string;
  children: ReactNode;
  tone?: "white" | "cream" | "sage" | "peach" | "muted";
}) {
  const tones = {
    white: "border border-ink/10 bg-white shadow-[0_10px_30px_rgba(4,30,84,0.07)]",
    cream: "border border-ink/10 bg-white shadow-[0_10px_30px_rgba(4,30,84,0.07)]",
    sage: "border border-ink/10 bg-white shadow-[0_10px_30px_rgba(4,30,84,0.07)]",
    peach: "border border-ink/10 bg-white shadow-[0_10px_30px_rgba(4,30,84,0.07)]",
    muted: "border border-ink/10 bg-white shadow-[0_10px_30px_rgba(4,30,84,0.07)]",
  };

  return (
    <div className={cn("rounded-[1.5rem] p-6 sm:p-7", tones[tone], className)}>{children}</div>
  );
}

function ArrowMark() {
  return (
    <span className="flex size-11 shrink-0 items-center justify-center rounded-full border border-ink/15 text-ink transition-colors group-hover:border-ink group-hover:bg-ink group-hover:text-white">
      <svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden>
        <path
          d="M7 12h10M13 7l5 5-5 5"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

export function LinkCard({
  href,
  title,
  description,
  meta,
  image,
  cover,
  featured = false,
  className,
}: {
  href: string;
  title: string;
  description?: string;
  meta?: ReactNode;
  image?: { src: string; alt: string };
  cover?: ReactNode;
  featured?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group flex h-full overflow-hidden rounded-[1.5rem] border border-ink/10 bg-white shadow-[0_10px_30px_rgba(4,30,84,0.07)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(4,30,84,0.12)]",
        featured ? "flex-col md:flex-row" : "flex-col",
        className,
      )}
    >
      {cover ? (
        cover
      ) : (
        image && (
          <Photo
            src={image.src}
            alt={image.alt}
            className={cn(
              "rounded-none",
              featured ? "aspect-[16/10] md:aspect-auto md:min-h-full md:w-[54%]" : "aspect-[4/3]",
            )}
            sizes={featured ? "(min-width: 768px) 54vw, 100vw" : "(min-width: 768px) 33vw, 100vw"}
          />
        )
      )}
      <div className="flex flex-1 flex-col justify-between gap-4 p-6">
        <div className="flex flex-col gap-2">
          {meta && <div className="text-sm text-muted-foreground">{meta}</div>}
          <h3
            className={cn(
              "font-medium tracking-tight text-ink",
              featured
                ? "font-display text-[1.75rem] leading-snug"
                : "text-xl",
            )}
          >
            {title}
          </h3>
          {description && (
            <p className="line-clamp-3 text-base leading-relaxed text-muted-foreground">{description}</p>
          )}
        </div>
        <ArrowMark />
      </div>
    </Link>
  );
}
