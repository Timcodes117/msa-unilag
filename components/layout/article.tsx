import Link from "next/link";
import type { ReactNode } from "react";
import { Photo } from "@/components/ui/photo";
import { Prose } from "@/components/ui/prose";
import { Container } from "./container";

export function Article({
  backHref,
  backLabel,
  title,
  meta,
  body,
  image,
  imageClassName,
  children,
}: {
  backHref: string;
  backLabel: string;
  title: string;
  meta?: ReactNode;
  body: string;
  image?: { src: string; alt: string };
  imageClassName?: string;
  children?: ReactNode;
}) {
  return (
    <article className="pt-[calc(var(--header-h,5.5rem)+2.5rem)] pb-12 lg:pt-[calc(var(--header-h,8rem)+1.5rem)] lg:pb-16">
      <Container className="max-w-3xl">
        <Link href={backHref} className="text-[13px] text-muted-foreground hover:text-foreground">
          ← {backLabel}
        </Link>
        <h1 className="mt-5 font-display text-4xl font-medium tracking-[-0.04em] sm:text-5xl sm:leading-[1.08]">
          {title}
        </h1>
        {meta && <div className="mt-4 text-sm text-muted-foreground">{meta}</div>}
        {image && (
          <div className="group mt-8">
            <Photo src={image.src} alt={image.alt} className={imageClassName ?? "aspect-[16/9]"} />
          </div>
        )}
        <div className="mt-10">
          <Prose text={body} />
        </div>
        {children}
      </Container>
    </article>
  );
}
