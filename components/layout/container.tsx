import type { ReactNode } from "react";
import { Eyebrow } from "@/components/ui/eyebrow";
import { cn } from "@/lib/utils";

export function Container({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return <div className={cn("mx-auto w-full max-w-[75rem] px-6", className)}>{children}</div>;
}

export function PageHeader({
  title,
  description,
  eyebrow,
}: {
  title: string;
  description?: string;
  eyebrow?: string;
}) {
  return (
    <div className="pt-[calc(var(--header-h,5.5rem)+2.5rem)] pb-4 lg:pt-[calc(var(--header-h,8rem)+1.5rem)]">
      <Container>
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <h1 className="mt-3 max-w-3xl font-display text-[2.5rem] font-medium leading-[1.05] tracking-[-0.045em] text-ink sm:text-[3.25rem]">
          {title}
        </h1>
        {description && (
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
            {description}
          </p>
        )}
      </Container>
    </div>
  );
}

export function Section({
  id,
  title,
  eyebrow,
  action,
  children,
  className,
  tone = "default",
}: {
  id?: string;
  title?: string;
  eyebrow?: string;
  action?: ReactNode;
  children: ReactNode;
  className?: string;
  tone?: "default" | "wash";
}) {
  return (
    <section id={id} className={cn("py-8 lg:py-12", tone === "wash" && "bg-wash", className)}>
      <Container>
        {(title || action || eyebrow) && (
          <div className="mb-6 flex flex-wrap items-end justify-between gap-x-4 gap-y-3">
            <div>
              {eyebrow && <Eyebrow className="mb-3">{eyebrow}</Eyebrow>}
              {title && (
                <h2 className="max-w-3xl font-display text-[1.75rem] font-medium tracking-[-0.03em] text-ink sm:text-[2.5rem] sm:leading-[1.1]">
                  {title}
                </h2>
              )}
            </div>
            {action}
          </div>
        )}
        {children}
      </Container>
    </section>
  );
}
