import { ButtonLink } from "@/components/ui/button";
import { HeroSlideshow } from "@/components/home/hero-slideshow";

export function Hero() {
  return (
    <>
    <section className="relative h-[100svh] overflow-hidden bg-ink text-white lg:fixed lg:inset-0 lg:z-0 lg:h-[100vh]">
      <HeroSlideshow />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(125% 78% at 0% 100%, rgba(0,0,0,0.72) 0%, rgba(0,0,0,0.38) 34%, transparent 64%)",
        }}
      />

      <div className="relative mx-auto flex h-full min-h-[inherit] max-w-[88rem] flex-col justify-end px-5 pb-16 pt-24 sm:px-8 sm:pb-14 lg:px-12 lg:pb-16">
        <h1 className="max-w-[18ch] font-display text-[2.35rem] font-semibold leading-[1.05] tracking-[-0.035em] sm:max-w-none sm:text-5xl lg:text-[3.25rem]">
          Management Students Association.
        </h1>
        <p className="mt-4 max-w-xl text-base leading-relaxed text-white/90 sm:text-lg">
          The student body of the Faculty of Management Sciences, University of Lagos. News, events, resources and
          academic tools — no account required.
        </p>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <ButtonLink href="/about" variant="on-dark" className="h-11 px-5">
            Explore MSA
          </ButtonLink>
          <ButtonLink
            href="/past-questions"
            variant="ghost"
            className="h-11 border border-white/55 bg-white/10 px-5 text-white hover:bg-white/20"
          >
            Past questions
          </ButtonLink>
        </div>
      </div>
    </section>
    <div aria-hidden className="hidden h-[100vh] lg:block" />
    </>
  );
}
