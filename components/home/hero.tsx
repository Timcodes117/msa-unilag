import { HeroCarousel, type HeroSlide } from "@/components/home/hero-carousel";
import { ButtonLink } from "@/components/ui/button";
import { Chip } from "@/components/ui/chip";
import type { Announcement, MsaEvent } from "@/lib/types";
import { formatDate, formatEventDate } from "@/lib/utils";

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

const eventsSlide: HeroSlide = {
  href: "/events",
  title: "Events",
  subtitle: "See what’s coming up",
  watermark: "EVENTS",
  accent: { src: "/ChromeEventsCalendarTicket.png", alt: "Events calendar and ticket" },
};

const toolSlides: HeroSlide[] = [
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
    accent: {
      src: "/associationcrest.png",
      alt: "MSA association crest",
      // Wide artwork: a 3:2 frame centred on the card's right side, so it sits inside the card.
      className: "pointer-events-none absolute right-[12%] top-1/2 z-10 aspect-[3/2] w-[46%] -translate-y-1/2 sm:right-[9%] sm:w-[42%] lg:right-[3%] lg:w-[32%]",
    },
  },
];

const newsAccent = {
  src: "/ChromeNewsMegaphone.webp",
  alt: "MSA news: newspaper, microphone and megaphone",
  // The artwork is wide, so it gets a wider, shallower frame than the upright accents.
  className: "pointer-events-none absolute -top-[18%] right-[1%] z-10 h-[140%] w-[52%] sm:right-[2%] sm:w-[46%] lg:-top-[30%] lg:h-[165%] lg:w-[34%]",
};

/** Features the pinned or newest notice; with none published, points to the news page. */
function newsSlide(latest?: Announcement | null): HeroSlide {
  if (!latest) {
    return { href: "/news", title: "News", subtitle: "Notices from the executives", watermark: "NEWS", accent: newsAccent };
  }
  return {
    href: `/news/${latest.slug}`,
    title: latest.title,
    subtitle: `${latest.pinned ? "Pinned notice" : "Latest notice"} · ${formatDate(latest.publishedAt)}`,
    watermark: "NEWS",
    accent: newsAccent,
  };
}

/** The next published event leads the carousel, then the latest news; with no event, news leads. */
function slidesFor(next?: MsaEvent | null, latest?: Announcement | null): HeroSlide[] {
  const news = newsSlide(latest);
  if (!next) return [news, ...toolSlides, eventsSlide];
  const lead: HeroSlide = {
    href: `/events/${next.slug}`,
    title: next.title,
    subtitle: next.startsAt ? formatEventDate(next.startsAt) : "Date to be announced",
    watermark: "UP NEXT",
    accent: eventsSlide.accent,
  };
  return [lead, news, ...toolSlides];
}

export function Hero({ nextEvent, latestNews }: { nextEvent?: MsaEvent | null; latestNews?: Announcement | null }) {
  return (
    <section className="overflow-x-clip pb-16 pt-[calc(var(--header-h,5.5rem)+3.25rem)] sm:pb-20 sm:pt-[calc(var(--header-h,5.5rem)+3.75rem)] lg:pb-28 lg:pt-[calc(var(--header-h,5.5rem)+4.5rem)]">
      <HeroCarousel slides={slidesFor(nextEvent, latestNews)} />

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
