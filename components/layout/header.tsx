"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { BrandStripe } from "@/components/ui/brand-stripe";
import { ButtonLink } from "@/components/ui/button";
import { Logo } from "@/components/ui/logo";
import { HeaderNav } from "./header-nav";
import { MobileNav } from "./mobile-nav";

export function Header() {
  const headerRef = useRef<HTMLElement>(null);
  const [megaTop, setMegaTop] = useState(0);

  useLayoutEffect(() => {
    const update = () => {
      const header = headerRef.current;
      if (!header) return;
      setMegaTop(header.getBoundingClientRect().bottom);
      document.documentElement.style.setProperty("--header-h", `${header.offsetHeight}px`);
    };
    update();
    window.addEventListener("resize", update);
    window.addEventListener("scroll", update, { passive: true });
    return () => {
      window.removeEventListener("resize", update);
      window.removeEventListener("scroll", update);
    };
  }, []);

  return (
    <header ref={headerRef} className="fixed inset-x-0 top-0 z-[1] border-b border-border bg-white">
      <BrandStripe />
      <div className="mx-auto max-w-[88rem] px-5 sm:px-8 lg:px-12">
        <div className="flex h-16 items-center justify-between gap-3 sm:h-[4.25rem]">
          <Logo className="shrink-0" />
          <div className="hidden items-center gap-2 lg:flex">
            <ButtonLink href="/sponsors" variant="ghost" className="h-10 text-xs">
              Partner with MSA
            </ButtonLink>
            <ButtonLink href="/past-questions" variant="secondary" className="h-10 text-xs">
              Past questions
            </ButtonLink>
            <ButtonLink href="/cgpa-calculator" className="h-10 text-xs">
              Calculate CGPA
            </ButtonLink>
          </div>
          <div className="flex items-center gap-1.5 lg:hidden">
            <ButtonLink href="/cgpa-calculator" className="h-9 px-3.5 text-xs">
              CGPA
            </ButtonLink>
            <MobileNav />
          </div>
        </div>

        <HeaderNav megaTop={megaTop} />
      </div>
    </header>
  );
}
