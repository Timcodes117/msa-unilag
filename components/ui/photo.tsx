import Image from "next/image";
import { cn } from "@/lib/utils";

export function Photo({
  src,
  alt,
  className,
  priority,
  position,
  sizes = "(min-width: 1024px) 50vw, 100vw",
}: {
  src?: string;
  alt: string;
  className?: string;
  priority?: boolean;
  position?: string;
  sizes?: string;
}) {
  return (
    <div className={cn("relative overflow-hidden rounded-[1.35rem] bg-muted", className)}>
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          style={position ? { objectPosition: position } : undefined}
          priority={priority}
        />
      ) : (
        <div className="absolute inset-0 bg-white" />
      )}
    </div>
  );
}

export function Avatar({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex size-14 shrink-0 items-center justify-center rounded-full border border-border bg-white text-sm font-semibold tracking-wide text-ink",
        className,
      )}
    >
      {label}
    </span>
  );
}
