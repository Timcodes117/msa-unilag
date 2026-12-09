import type { Metadata } from "next";
import { previewMetadata } from "@/lib/preview";
import { AboutMasthead } from "@/components/layout/about-masthead";
import { Section } from "@/components/layout/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { ButtonLink } from "@/components/ui/button";
import { Photo } from "@/components/ui/photo";
import { ExecGrid } from "@/components/leadership/exec-grid";
import { getExecutives, getInfoPage, getSettings } from "@/lib/data/public";
import { photos } from "@/lib/media";
import { site } from "@/lib/site";
import { formatPhone } from "@/lib/utils";

export const metadata: Metadata = previewMetadata({
  title: "About MSA",
  description: "Who we are, and what we do for management students at the University of Lagos.",
  path: "/about",
});

export default async function AboutPage() {
  const [page, executives, settings] = await Promise.all([
    getInfoPage("about"),
    getExecutives(),
    getSettings(),
  ]);
  const contact = settings.contact;
  const socials = settings.socials;
  const paragraphs = (page?.body ?? "")
    .split(/\n\s*\n/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean);
  const intro = paragraphs[0];
  const rest = paragraphs.slice(1);

  return (
    <>
      <AboutMasthead current="/about" image={photos.aboutHero} />

      <Section>
        <div className="grid items-stretch gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="flex flex-col">
            <h2 className="font-display text-[1.85rem] font-medium tracking-[-0.035em] text-ink sm:text-[2.35rem] sm:leading-[1.12]">
              Welcome to MSA
            </h2>
            {intro ? (
              <p className="mt-5 text-[15px] leading-relaxed text-muted-foreground">{intro}</p>
            ) : (
              <p className="mt-5 text-muted-foreground">About copy will appear here when it is published.</p>
            )}
            <Photo
              src={photos.gate.src}
              alt={photos.gate.alt}
              className="mt-8 aspect-[4/3] min-h-52 lg:aspect-auto lg:min-h-64 lg:flex-1"
              sizes="(min-width: 1024px) 40vw, 100vw"
            />
          </div>
          <div>
            <h2 className="font-display text-[1.85rem] font-medium tracking-[-0.035em] text-ink sm:text-[2.35rem] sm:leading-[1.12]">
              Who we are
            </h2>
            <div className="mt-5 space-y-5 text-[15px] leading-relaxed text-muted-foreground">
              {rest.map((paragraph) => (
                <p key={paragraph.slice(0, 48)}>{paragraph}</p>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {executives.length > 0 ? (
        <Section>
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <Eyebrow>Leadership</Eyebrow>
              <h2 className="mt-3 font-display text-[1.85rem] font-medium tracking-tight text-ink sm:text-[2.15rem]">
                Our president and executives.
              </h2>
              <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted-foreground">
                The {settings.currentSession} executive council represents students across every department in the
                faculty.
              </p>
            </div>
            <ButtonLink href="/leadership" variant="secondary" className="w-fit shrink-0">
              View all executives
            </ButtonLink>
          </div>

          <ExecGrid executives={executives} />
        </Section>
      ) : null}

      <Section>
        <Eyebrow>Watch</Eyebrow>
        <h2 className="mt-3 font-display text-[1.85rem] font-medium tracking-tight text-ink sm:text-[2.15rem]">
          From the faculty.
        </h2>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted-foreground">{site.video.title}</p>
        <div className="mt-8 overflow-hidden rounded-[1.5rem] border border-border bg-ink">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${site.video.youtubeId}`}
            title={site.video.title}
            className="aspect-video w-full"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </Section>

      <Section>
        <div id="contact" className="scroll-mt-28">
          <Eyebrow>Find us</Eyebrow>
          <h2 className="mt-3 font-display text-[1.85rem] font-medium tracking-tight text-ink sm:text-[2.15rem]">
            Faculty of Management Sciences, Akoka.
          </h2>
          <div className="mt-8 grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start">
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-1">
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.12em] text-ink">Location</p>
                <p className="mt-2 max-w-xs text-base leading-relaxed">{contact.address}</p>
              </div>
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.12em] text-ink">Call us</p>
                {contact.phone ? (
                  <a
                    href={contact.tel ?? `tel:${contact.phone}`}
                    className="mt-2 block text-base font-semibold text-ink underline underline-offset-4"
                  >
                    {formatPhone(contact.phone)}
                  </a>
                ) : null}
              </div>
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.12em] text-ink">Official email</p>
                {contact.email ? (
                  <a
                    href={`mailto:${contact.email}`}
                    className="mt-2 block text-base font-semibold text-ink underline underline-offset-4"
                  >
                    {contact.email}
                  </a>
                ) : null}
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Association inbox for student enquiries.
                </p>
              </div>
              <div>
                <p className="text-sm font-bold uppercase tracking-[0.12em] text-ink">Social</p>
                <ul className="mt-2 space-y-1 text-sm">
                  {socials.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-ink underline underline-offset-4"
                      >
                        {social.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="grid gap-4">
              <iframe
                src={site.mapEmbed}
                title="University of Lagos, Akoka campus"
                className="h-[16rem] w-full rounded-[1.5rem] border-0 sm:h-[18rem] lg:h-[20rem]"
                loading="lazy"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
