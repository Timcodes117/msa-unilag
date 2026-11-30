import { HeroCarousel, type HeroSlide } from "@/components/home/hero-carousel";
import { ButtonLink } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import { photos } from "@/lib/media";

const topicChips = [
  { href: "/about", label: "About" },
  { href: "/news", label: "News" },
  { href: "/events", label: "Events" },
  { href: "/leadership", label: "Leadership" },
  { href: "/gallery", label: "Gallery" },
];

const toolChips = [
  { href: "/constitution", label: "Constitution" },
  { href: "/past-questions", label: "Past Questions" },
];

const slides: HeroSlide[] = [
  {
    href: "/events/msa-champions-league",
    title: "MSA Champions League",
    subtitle: "Date to be announced",
    watermark: "MSA CHAMPIONS",
    accent: photos.trophy,
  },
  {
    href: "/cgpa-calculator",
    title: "CGPA Calculator",
    subtitle: "Work out your GPA and CGPA",
    watermark: "CGPA",
    accent: { src: "/IridescentCalculator.png", alt: "Iridescent CGPA calculator" },
  },
  {
    href: "/past-questions",
    title: "Past Questions",
    subtitle: "Browse by level and course",
    watermark: "QUESTIONS",
    accent: { src: "/FuturisticPastQuestionsStudy.png", alt: "Past questions books and answer sheet" },
  },
  {
    href: "/leadership",
    title: "Leadership",
    subtitle: "Meet the current executives",
    watermark: "LEADERSHIP",
    accent: { src: "/associationcrest.png", alt: "MSA association crest" },
  },
  {
    href: "/events",
    title: "Events",
    subtitle: "See what’s coming up",
    watermark: "EVENTS",
    accent: { src: "/ChromeEventsCalendarTicket.png", alt: "Events calendar and ticket" },
  },
];

export function Hero() {
  return (
    <section className="overflow-x-clip pb-16 pt-[calc(var(--header-h,5.5rem)+3.25rem)] sm:pb-20 sm:pt-[calc(var(--header-h,5.5rem)+3.75rem)] lg:pb-28 lg:pt-[calc(var(--header-h,5.5rem)+4.5rem)]">
      <HeroCarousel slides={slides} />

      <div className="mx-auto mt-8 max-w-[88rem] px-5 sm:mt-10 sm:px-8 lg:mt-12 lg:px-12">
        <div className="grid items-end gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-12">
          <h1 className="min-w-0 max-w-3xl font-display text-[2.6rem] font-medium leading-[1.02] tracking-[-0.05em] text-ink sm:text-5xl lg:text-[4.25rem]">
            Management Students
            <br />
            Association.
          </h1>
          <div className="min-w-0 max-w-sm lg:justify-self-end lg:pb-1">
            <p className="text-[15px] leading-[1.65] text-muted-foreground">
              The student body of the Faculty of Management Sciences, University of Lagos. News, events, resources and
              academic tools — no account required.
            </p>
            <ButtonLink href="/about" className="mt-6">
              Explore MSA
            </ButtonLink>
          </div>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-2 sm:mt-10 sm:flex-nowrap sm:gap-6">
          {topicChips.map((chip) => (
            <Chip key={chip.href} href={chip.href} compact className="shrink-0">
              {chip.label}
            </Chip>
          ))}
          <div className="hidden h-px min-w-8 flex-1 bg-border sm:block" aria-hidden />
          {toolChips.map((chip) => (
            <Chip key={chip.href} href={chip.href} compact className="shrink-0">
              {chip.label}
            </Chip>
          ))}
        </div>
      </div>
    </section>
  );
}
