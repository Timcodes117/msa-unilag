import Image from "next/image";
import { cn } from "@/lib/utils";

export function ExecPortrait({
  name,
  position,
  photo,
  photoPosition = "50% 18%",
  priority = false,
  featured = false,
}: {
  name: string;
  position: string;
  photo?: string;
  photoPosition?: string;
  priority?: boolean;
  featured?: boolean;
}) {
  return (
    <article className="group relative h-full overflow-hidden rounded-[1.35rem] bg-ink">
      <div className={cn("relative", featured ? "aspect-[3/2]" : "aspect-[3/4]")}>
        {photo ? (
          <Image
            src={photo}
            alt={name}
            fill
            sizes={featured ? "(min-width: 640px) 50vw, 100vw" : "(min-width: 640px) 25vw, 50vw"}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
            style={{ objectPosition: photoPosition }}
            priority={priority}
          />
        ) : (
          <div className="absolute inset-0 bg-navy" />
        )}
        <div
          className={cn(
            "absolute inset-0 bg-linear-to-t to-transparent",
            featured ? "from-ink via-ink/35" : "from-ink via-ink/20",
          )}
        />
        <div className={cn("absolute inset-x-0 bottom-0", featured ? "p-5 sm:p-6" : "p-4 sm:p-5")}>
          <p
            className={cn(
              "font-semibold uppercase tracking-[0.16em] text-peach",
              featured ? "text-[11px] sm:text-xs" : "text-[10px] sm:text-[11px]",
            )}
          >
            {position}
          </p>
          <h3
            className={cn(
              "mt-1 font-display font-medium leading-tight tracking-tight text-white",
              featured ? "text-2xl sm:text-3xl" : "text-lg sm:text-xl",
            )}
          >
            {name}
          </h3>
        </div>
      </div>
    </article>
  );
}
