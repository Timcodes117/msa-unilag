import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

export function Logo({
  href = "/",
  wordmark = true,
  className,
}: {
  href?: string;
  wordmark?: boolean;
  className?: string;
}) {
  return (
    <Link href={href} className={cn("flex items-center gap-2.5", className)}>
      <Image
        src="/brand/msa-logo.png"
        alt={`${site.name} logo`}
        width={40}
        height={40}
        className="size-9 shrink-0 rounded-lg sm:size-10"
        priority
      />
      {wordmark && (
        <span className="leading-[1.1]">
          <span className="block font-display text-[15px] font-semibold tracking-tight text-ink">MSA</span>
          <span className="block text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground">
            {site.shortName.replace("MSA ", "")}
          </span>
        </span>
      )}
    </Link>
  );
}
