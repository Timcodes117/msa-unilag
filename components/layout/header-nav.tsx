"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { mainNav } from "@/lib/site";
import { HeaderMega } from "./header-mega";
import { HeaderSearch } from "./header-search";

export function HeaderNav({ megaTop }: { megaTop: number }) {
  const closeTimer = useRef<number | null>(null);
  const [openLabel, setOpenLabel] = useState<string | null>(null);
  const openGroup = mainNav.find((group) => group.label === openLabel && group.children);

  const cancelClose = () => {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  };

  const openMenu = (label: string) => {
    cancelClose();
    setOpenLabel(label);
  };

  const scheduleClose = () => {
    cancelClose();
    closeTimer.current = window.setTimeout(() => setOpenLabel(null), 200);
  };

  useEffect(() => {
    return () => {
      if (closeTimer.current) window.clearTimeout(closeTimer.current);
    };
  }, []);

  return (
    <>
      <div className="flex items-stretch gap-4 lg:gap-8">
        <nav aria-label="Main" className="hidden items-stretch gap-0.5 lg:flex">
          {mainNav.map((group) =>
            group.children ? (
              <div
                key={group.label}
                className="flex items-stretch"
                onMouseEnter={() => openMenu(group.label)}
                onMouseLeave={scheduleClose}
              >
                <button
                  type="button"
                  className={`inline-flex items-center gap-1 px-3 py-3 text-sm hover:text-ink ${
                    openLabel === group.label ? "text-ink" : "text-foreground/75"
                  }`}
                  aria-haspopup="true"
                  aria-expanded={openLabel === group.label}
                  onFocus={() => openMenu(group.label)}
                  onBlur={(event) => {
                    if (!event.currentTarget.parentElement?.contains(event.relatedTarget as Node)) {
                      scheduleClose();
                    }
                  }}
                >
                  {group.label}
                  <ChevronDown
                    className={`transition-transform ${openLabel === group.label ? "rotate-180" : ""}`}
                  />
                </button>
              </div>
            ) : (
              <Link
                key={group.label}
                href={group.href!}
                className="inline-flex items-center px-3 py-3 text-sm text-foreground/75 hover:text-ink"
              >
                {group.label}
              </Link>
            ),
          )}
        </nav>
        <HeaderSearch className="hidden min-w-0 flex-1 self-center py-2 lg:ml-auto lg:flex lg:w-80 lg:flex-none [&_input]:h-9 [&_input]:text-sm" />
      </div>

      {openGroup
        ? createPortal(
            <HeaderMega
              group={openGroup}
              top={megaTop}
              onMouseEnter={cancelClose}
              onMouseLeave={scheduleClose}
            />,
            document.body,
          )
        : null}
    </>
  );
}

function ChevronDown({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 16 16" className={`size-3.5 ${className ?? ""}`} fill="none" aria-hidden>
      <path
        d="M4 6.25 8 10.25 12 6.25"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
