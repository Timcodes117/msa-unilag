import Image from "next/image";
import Link from "next/link";
import { Hero } from "@/components/home/hero";
import { OverlapStack, type FilmShot, type HomeProgramme } from "@/components/home/overlap-stack";
import { WhoWeAre, type HomeChapter } from "@/components/home/who-we-are";
import { Container } from "@/components/layout/container";
import { ButtonLink } from "@/components/ui/button";
import { Photo } from "@/components/ui/photo";
import {
  getAnnouncements,
  getAssociations,
  getBlogPosts,
  getEvents,
  getExecutives,
  getGalleryAlbums,
  getInfoPage,
  getPastQuestions,
  getSettings,
} from "@/lib/data/public";
import { photos } from "@/lib/media";
import { lagosDate } from "@/lib/datetime";

/*
const quickLinks = [
  {
    href: "/cgpa-calculator",
    title: "CGPA Calculator",
    description: "Work out your GPA and CGPA. Free, no account needed.",
    icon: IconCalc,
    panel: "bg-[#F8EFD8] text-[#8A6A12]",
  },
  {
    href: "/past-questions",
    title: "Past Questions",
    description: "Browse past questions by level and course.",
    icon: IconBook,
    panel: "bg-[#E7F0FA] text-[#1B4FBF]",
  },
  {
    href: "/leadership",
    title: "Leadership",
    description: "Meet the current MSA executives.",
    icon: IconPeople,
    panel: "bg-[#071433] text-white",
  },
  {
    href: "/events",
    title: "Events",
    description: "See what’s coming up across MSA.",
    icon: IconCalendar,
    panel: "bg-[#E8EEF6] text-ink",
  },
];
*/

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const facultyNotes = [
  {
    title: "Shared calendar",
    body: "Programmes, weeks, and games that are open to every department.",
    links: [{ href: "/events", action: "See the calendar" }],
  },
  {
    title: "Academic tools",
    body: "Past questions by level and course, and a CGPA calculator that does not ask for an account.",
    links: [
      { href: "/past-questions", action: "Browse past questions" },
      { href: "/cgpa-calculator", action: "Calculate CGPA" },
    ],
  },
  {
    title: "The public record",
    body: "Notices from the executives, the constitution, and who holds office this session.",
    links: [{ href: "/news", action: "Read the notices" }],
  },
];

function siteHost(url: string) {
  try {
    return new URL(url).host.replace(/^www\./, "");
  } catch {
    return url;
  }
}

function shortDate(iso?: string) {
  if (!iso) return "Date to be announced";
  const date = lagosDate(iso);
  return `${months[date.getUTCMonth()]} ${date.getUTCDate()}, ${date.getUTCFullYear()}`;
}

function newsLabel(slug: string) {
  if (slug.includes("champions")) return "Sports";
  if (slug.includes("iddera")) return "Partnership";
  if (slug.includes("memo")) return "Notice";
  if (slug.includes("welcome")) return "Campus";
  return "Update";
}

const chapterFrames: Omit<HomeChapter, "body">[] = [
  {
    title: "The faculty body",
    subtitle: "Six departmental associations",
    href: "/associations",
    action: "See the associations",
  },
  {
    title: "What this site carries",
    subtitle: "Notices, the calendar, and tools",
    href: "/news",
    action: "Read the notices",
  },
  {
    title: "The executive office",
    subtitle: "Weekdays, 10:00 AM to 5:00 PM",
    href: "/leadership",
    action: "Meet the executives",
  },
];

/** Album covers first, then each album's other photos in turn, up to eight shots. */
function filmFromAlbums(albums: Awaited<ReturnType<typeof getGalleryAlbums>>): FilmShot[] {
  const queues = albums.map(({ album, photos }) =>
    photos
      .filter((photo) => photo.kind === "image")
      .map((photo) => ({ src: photo.src, alt: photo.caption || album.title, href: `/gallery#${album.slug}` })),
  );
  const shots: FilmShot[] = [];
  for (let round = 0; shots.length < 8 && queues.some((queue) => queue.length > round); round++) {
    for (const queue of queues) {
      if (queue[round] && shots.length < 8) shots.push(queue[round]);
    }
  }
  return shots;
}

export default async function HomePage() {
  const [announcements, associations, posts, { upcoming, past }, executives, about, pastQuestions, settings, albums] =
    await Promise.all([
      getAnnouncements(),
      getAssociations(),
      getBlogPosts(),
      getEvents(),
      getExecutives(),
      getInfoPage("about"),
      getPastQuestions(),
      getSettings(),
      getGalleryAlbums(),
    ]);

  const aboutParagraphs = (about?.body ?? "")
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
  const lead = aboutParagraphs[0] ?? "";
  const sessionSentence = lead.match(/^[\s\S]+?session\./)?.[0] ?? "";
  const intro = sessionSentence || lead;
  const facultyBody = sessionSentence ? lead.slice(sessionSentence.length).trim() : "";
  const chapterBodies = [facultyBody, ...aboutParagraphs.slice(1)].filter(Boolean);
  const chapters: HomeChapter[] = chapterBodies.map((body, index) => ({
    title: chapterFrames[index]?.title ?? "Also",
    subtitle: chapterFrames[index]?.subtitle ?? "",
    href: chapterFrames[index]?.href ?? "/about",
    action: chapterFrames[index]?.action ?? "About MSA",
    body,
  }));
  const stats = [
    { value: String(associations.length), label: "Associations", href: "/associations" },
    { value: String(executives.length), label: "Executives", href: "/leadership" },
    { value: String(upcoming.length + past.length), label: "Events", href: "/events" },
    { value: String(pastQuestions.length), label: "Past questions", href: "/past-questions" },
  ];

  const listed = upcoming.slice(0, 3);
  const poster = listed.find((event) => event.image) ?? listed[0];
  const rows = poster ? [poster, ...listed.filter((event) => event.id !== poster.id)] : [];
  const programmes: HomeProgramme[] = upcoming.map((event) => ({
    href: `/events/${event.slug}`,
    kicker: shortDate(event.startsAt),
    title: event.title,
    text: event.summary,
  }));
  const film = filmFromAlbums(albums);
  const news = announcements.slice(0, 3);
  const blog = posts.slice(0, 3);

  return (
    <>
      <Hero nextEvent={upcoming[0]} latestNews={announcements.find((item) => item.pinned) ?? announcements[0]} />
      <OverlapStack upcoming={programmes} film={film} />

      <div className="relative z-20 bg-white">
      {intro || chapters.length ? (
        <WhoWeAre session={settings.currentSession} intro={intro} chapters={chapters} stats={stats} />
      ) : null}

      {associations.length ? (
        <section className="bg-white pt-16 lg:pt-20">
          <Container>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C4A15A]">Departments</p>
                <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
                  The associations inside the faculty
                </h2>
              </div>
              <Link href="/associations" className="shrink-0 text-sm font-medium text-[#2563EB] underline-offset-4 hover:underline">
                All associations
              </Link>
            </div>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {associations.map((association) => (
                <li key={association.id}>
                  <article className="flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-ink/10 bg-white shadow-[0_10px_30px_rgba(4,30,84,0.07)]">
                    <Link
                      href={`/associations#${association.slug}`}
                      className="group flex flex-1 flex-col focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1B4FBF]"
                    >
                      {association.photo ? (
                        <Photo
                          src={association.photo}
                          alt={`${association.name} executives`}
                          position={association.photoPosition}
                          className="aspect-[4/3] rounded-none"
                          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                        />
                      ) : null}
                      <span className={`flex flex-1 flex-col px-6 pt-6 sm:px-7 sm:pt-7 ${association.website ? "pb-4" : "pb-6 sm:pb-7"}`}>
                        <span className="text-xs text-muted-foreground">Association</span>
                        <span className="mt-3 font-display text-xl font-medium tracking-tight text-ink">
                          {association.name}
                        </span>
                        <span className="mt-3 text-sm leading-relaxed text-muted-foreground">
                          {association.summary}
                        </span>
                      </span>
                    </Link>
                    {association.website ? (
                      <a
                        href={association.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-fit px-6 pb-6 text-sm font-medium text-[#1B4FBF] underline-offset-4 hover:underline sm:px-7 sm:pb-7"
                      >
                        {siteHost(association.website)}
                      </a>
                    ) : null}
                  </article>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      <section className="bg-white py-14 lg:py-16">
        <Container>
          <h2 className="flex items-center gap-2.5 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
            <span className="size-2 rounded-full bg-[#3B82F6]" aria-hidden />
            The faculty noticeboard
          </h2>
          <ul className="mt-5 divide-y divide-[#E6E8EC] border-t border-[#E6E8EC]">
            {facultyNotes.map((note) => (
              <li key={note.title} className="grid gap-2 py-5 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-baseline sm:gap-8">
                <div className="min-w-0">
                  <h3 className="text-base font-semibold leading-snug text-ink sm:text-lg">{note.title}</h3>
                  <p className="mt-1 max-w-xl text-sm leading-snug text-muted-foreground sm:text-[15px]">{note.body}</p>
                </div>
                <span className="flex flex-wrap gap-x-4 gap-y-1">
                  {note.links.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      className="text-sm font-medium text-[#2563EB] underline-offset-4 hover:underline"
                    >
                      {link.action}
                    </Link>
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/*
      <section className="bg-white py-16 lg:py-20">
        <Container>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C4A15A]">Resources</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            What you can do here
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {quickLinks.map((item) => (
              <li key={item.href}>
                <Link href={item.href}>
                  <span className={item.panel}>
                    <item.icon />
                  </span>
                  <span>{item.title}</span>
                  <span>{item.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>
      */}

      <section className="pb-12 lg:pb-16">
        <Container>
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C4A15A]">Calendar</p>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">Upcoming events</h2>
          {poster ? (
            <div className="mt-8 grid items-center gap-8 lg:grid-cols-2 lg:gap-12">
              <Link href={`/events/${poster.slug}`} className="relative block aspect-square overflow-hidden rounded-[1.75rem] bg-ink">
                <Image
                  src={poster.image?.src ?? photos.championsLeague.src}
                  alt={poster.image?.alt ?? poster.title}
                  fill
                  className="object-cover"
                  sizes="(min-width: 1024px) 40rem, 100vw"
                />
              </Link>
              <div>
                <ul className="divide-y divide-[#E6E8EC]">
                  {rows.map((event) => (
                    <li key={event.id}>
                      <Link href={`/events/${event.slug}`} className="flex items-start gap-4 py-4 transition hover:bg-[#F7F8FA]">
                        <EventMark iso={event.startsAt} />
                        <span className="min-w-0">
                          <span className="block text-sm text-muted-foreground sm:text-[15px]">
                            {event.startsAt ? shortDate(event.startsAt) : event.location ?? "Date to be announced"}
                          </span>
                          <span className="mt-0.5 flex items-start gap-1.5 text-base font-semibold leading-snug text-ink sm:text-lg">
                            <span>{event.title}</span>
                            <svg viewBox="0 0 16 16" className="mt-0.5 size-3.5 shrink-0 text-[#1B4FBF]" aria-hidden="true">
                              <path
                                d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.4"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                              />
                            </svg>
                          </span>
                          <span className="mt-1 block text-sm leading-snug text-muted-foreground sm:text-base">
                            {event.summary}
                          </span>
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <ButtonLink href="/events" variant="secondary" className="mt-4">
                  All events
                </ButtonLink>
              </div>
            </div>
          ) : (
            <p className="mt-6 text-base text-muted-foreground">No upcoming events yet.</p>
          )}
        </Container>
      </section>

      <section className="pb-12 lg:pb-14">
        <Container>
          <SectionHead title="Latest News" href="/news" />
          <ul className="grid gap-4 md:grid-cols-3">
            {news.map((item) => {
              const image = item.image;
              return (
                <li key={item.id}>
                  <Link
                    href={`/news/${item.slug}`}
                    className="flex h-full flex-col rounded-2xl bg-white"
                  >
                    <span className="relative block aspect-[16/10] overflow-hidden rounded-2xl bg-[#E8EEF6]">
                      {image ? (
                        <Image
                          src={image.src}
                          alt={image.alt}
                          fill
                          className={/\.(png|webp)$/i.test(image.src) ? "object-contain" : "object-cover"}
                          sizes="(min-width: 768px) 30vw, 100vw"
                        />
                      ) : (
                        <span className="absolute inset-0 bg-ink" />
                      )}
                      <span className="absolute left-3 top-3 rounded-full bg-white/95 px-2.5 py-1 text-[11px] font-semibold text-ink">
                        {newsLabel(item.slug)}
                      </span>
                    </span>
                    <span className="flex flex-1 flex-col p-4">
                      <span className="text-base font-semibold leading-snug text-ink sm:text-lg">{item.title}</span>
                      <span className="mt-3 inline-flex items-center gap-1.5 text-sm text-muted-foreground">
                        <MiniCalendar />
                        {shortDate(item.publishedAt)}
                      </span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      {blog.length ? (
        <section className="pb-12 lg:pb-14">
          <Container>
            <SectionHead title="Blog" href="/blog" action="All posts" />
            <ul className="grid gap-4 md:grid-cols-3">
              {blog.map((post) => (
                <li key={post.id}>
                  <Link
                    href={`/blog/${post.slug}`}
                    className="relative block aspect-[3/4] overflow-hidden rounded-2xl bg-[#E8EEF6]"
                  >
                    {post.coverImage ? (
                      <Image
                        src={post.coverImage}
                        alt=""
                        fill
                        className={post.coverImage.endsWith(".png") ? "object-contain" : "object-cover"}
                        sizes="(min-width: 768px) 30vw, 100vw"
                      />
                    ) : (
                      <span className="absolute inset-0 bg-ink" />
                    )}
                    <span className="absolute inset-x-0 bottom-0 bg-linear-to-t from-ink via-ink/75 to-transparent px-4 pb-4 pt-20 text-white">
                      <span className="block text-base font-semibold leading-snug sm:text-lg">{post.title}</span>
                      <span className="mt-2 inline-flex items-center gap-1.5 text-sm text-white/80">
                        <MiniCalendar />
                        {shortDate(post.publishedAt)}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      <section className="pb-14 lg:pb-16">
        <Container>
          <div className="relative overflow-hidden rounded-[28px] bg-[#071433] px-6 py-10 text-white sm:px-10 sm:py-12 lg:px-14">
            <Wave />
            <div className="relative grid min-w-0 items-center gap-8 lg:grid-cols-[1.3fr_0.7fr]">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-white/55">Stay connected</p>
                <h2 className="mt-3 max-w-md font-display text-3xl font-semibold tracking-tight sm:text-4xl">
                  Be part of the MSA community.
                </h2>
                <p className="mt-3 max-w-md text-lg text-white/75">Get the latest updates, events and resources where you already are.</p>
                {settings.socials.length ? (
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {settings.socials.map((social) => (
                      <li key={social.href}>
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex h-11 items-center justify-center rounded-full bg-white px-5 text-sm font-semibold text-ink transition hover:bg-white/90"
                        >
                          {social.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                ) : null}
                <p className="mt-3 text-[13px] text-white/60">Follow MSA for notices as they go out.</p>
              </div>
              <Image
                src="/brand/msa-logo.png"
                alt=""
                width={180}
                height={180}
                className="hidden size-36 justify-self-end opacity-90 lg:block"
              />
            </div>
          </div>
        </Container>
      </section>
      </div>
    </>
  );
}

function SectionHead({
  title,
  href,
  action = "View all",
}: {
  title: string;
  href: string;
  action?: string;
}) {
  return (
    <div className="mb-5 flex items-center justify-between gap-4">
      <h2 className="flex items-center gap-2.5 text-xl font-semibold tracking-tight text-ink sm:text-2xl">
        <span className="size-2 rounded-full bg-[#3B82F6]" aria-hidden />
        {title}
      </h2>
      <Link href={href} className="text-sm font-medium text-[#2563EB] underline-offset-4 hover:underline">
        {action} <span aria-hidden>→</span>
      </Link>
    </div>
  );
}

function MiniCalendar() {
  return (
    <svg viewBox="0 0 24 24" className="size-3.5" fill="none" aria-hidden>
      <rect x="4" y="5" width="16" height="15" rx="2" stroke="currentColor" strokeWidth="1.7" />
      <path d="M4 10h16M8 3.5v3M16 3.5v3" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

function EventMark({ iso }: { iso?: string }) {
  if (!iso) {
    return (
      <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-[#F3F4F6] text-[11px] font-bold tracking-wide text-ink">
        TBA
      </span>
    );
  }
  const date = lagosDate(iso);
  return (
    <span className="flex size-14 shrink-0 flex-col items-center justify-center rounded-full bg-[#F3F4F6] text-ink">
      <span className="text-[10px] font-bold uppercase tracking-wide">{months[date.getUTCMonth()]}</span>
      <span className="font-display text-lg font-semibold leading-none">{date.getUTCDate()}</span>
    </span>
  );
}

function Wave() {
  return (
    <svg className="pointer-events-none absolute -right-10 top-0 h-full w-[55%] opacity-50" viewBox="0 0 600 320" fill="none" aria-hidden>
      <path d="M40 40c80 40 80 120 160 120s80-80 160-80 90 90 180 70" stroke="rgba(255,255,255,0.18)" strokeWidth="1.5" />
      <path d="M20 110c90 30 90 110 180 100s90-90 180-70 100 80 200 40" stroke="rgba(96,165,250,0.35)" strokeWidth="1.5" />
      <path d="M0 190c100 20 110 90 200 80s100-80 190-60 120 70 210 30" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
    </svg>
  );
}
