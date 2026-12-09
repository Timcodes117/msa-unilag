"use client";

import Link from "next/link";
import { useEffect, useId, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { ButtonLink } from "@/components/ui/button";
import { IconMenu } from "@/components/ui/icon-well";
import { mainNav } from "@/lib/site";
import { HeaderSearch } from "./header-search";

const groupLinks: Record<string, { allHref: string; allLabel: string }> = {
  About: { allHref: "/about", allLabel: "All about" },
  Updates: { allHref: "/news", allLabel: "All updates" },
  Resources: { allHref: "/past-questions", allLabel: "All resources" },
};

const noSubscription = () => () => {};

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const [expanded, setExpanded] = useState<Record<string, boolean>>({});
  // False while server-rendering and hydrating, true in the browser: the menu is portalled into document.body.
  const mounted = useSyncExternalStore(noSubscription, () => true, () => false);
  const titleId = useId();

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => {
    setOpen(false);
    setExpanded({});
  };

  const toggle = (label: string) => {
    setExpanded((current) => ({ ...current, [label]: !current[label] }));
  };

  return (
    <div className="flex items-center lg:hidden">
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label="Open menu"
        className="flex size-11 items-center justify-center rounded-full bg-wash text-ink"
      >
        <IconMenu />
      </button>
      {mounted && open
        ? createPortal(
            <div className="fixed inset-0 z-[70] lg:hidden">
              <button type="button" className="absolute inset-0 bg-[#041e54]/40" aria-label="Close menu" onClick={close} />
              <div
                id="mobile-nav"
                role="dialog"
                aria-modal="true"
                aria-labelledby={titleId}
                className="sheet-in absolute inset-y-0 right-0 flex h-full w-[min(22.5rem,calc(100%-1.25rem))] flex-col overflow-hidden bg-white shadow-[-16px_0_40px_rgba(4,30,84,0.16)]"
              >
                <div className="flex shrink-0 items-center justify-between gap-3 border-b border-border px-4 py-3">
                  <p id={titleId} className="text-base font-semibold tracking-tight text-ink">
                    Menu
                  </p>
                  <button
                    type="button"
                    onClick={close}
                    aria-label="Close menu"
                    className="flex size-9 items-center justify-center rounded-full bg-wash text-lg leading-none text-ink"
                  >
                    <span aria-hidden>×</span>
                  </button>
                </div>

                <div className="min-h-0 min-w-0 flex-1 overflow-y-auto px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-4">
                  <HeaderSearch variant="field" />
                  <nav aria-label="Mobile" className="mt-6 divide-y divide-border">
                    {mainNav.map((group) => {
                      const meta = groupLinks[group.label];
                      if (!group.children) {
                        return (
                          <Link
                            key={group.label}
                            href={group.href ?? "/"}
                            onClick={close}
                            className="flex items-center justify-between py-4 text-sm font-semibold text-ink"
                          >
                            {group.label}
                            <svg viewBox="0 0 16 16" className="size-3.5 text-blue" aria-hidden="true">
                              <path
                                d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.4"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </Link>
                        );
                      }
                      const isOpen = Boolean(expanded[group.label]);
                      const panelId = `${titleId}-${group.label.replace(/\s+/g, "-").toLowerCase()}`;
                      return (
                        <section key={group.label}>
                          <button
                            type="button"
                            aria-expanded={isOpen}
                            aria-controls={panelId}
                            onClick={() => toggle(group.label)}
                            className="flex w-full items-center justify-between gap-3 py-4 text-left text-sm font-semibold text-ink"
                          >
                            {group.label}
                            <svg
                              viewBox="0 0 16 16"
                              className={`size-4 shrink-0 text-ink/60 transition-transform ${isOpen ? "rotate-180" : ""}`}
                              aria-hidden="true"
                            >
                              <path
                                d="M4 6.5 8 10.5 12 6.5"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.4"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </button>
                          {isOpen && (
                            <div id={panelId} className="pb-4">
                              <ul className="space-y-4">
                                {group.children.map((link) => (
                                  <li key={link.href}>
                                    <Link href={link.href} onClick={close} className="block min-w-0 py-0.5">
                                      <span className="block text-sm font-medium leading-snug text-ink">{link.label}</span>
                                      {link.description && (
                                        <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">
                                          {link.description}
                                        </span>
                                      )}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                              {meta && (
                                <Link
                                  href={meta.allHref}
                                  onClick={close}
                                  className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-blue"
                                >
                                  {meta.allLabel}
                                </Link>
                              )}
                            </div>
                          )}
                        </section>
                      );
                    })}
                  </nav>
                  <div className="mt-8 grid gap-3">
                    <ButtonLink href="/cgpa-calculator" size="sm" onClick={close} className="w-full">
                      Calculate CGPA
                    </ButtonLink>
                    <ButtonLink href="/past-questions" size="sm" variant="secondary" onClick={close} className="w-full">
                      Past questions
                    </ButtonLink>
                    <ButtonLink href="/sponsors" size="sm" variant="ghost" onClick={close} className="w-full border border-border">
                      Partner with MSA
                    </ButtonLink>
                  </div>
                </div>
              </div>
            </div>,
            document.body,
          )
        : null}
    </div>
  );
}
