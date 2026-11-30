import Link from "next/link";
import { Container } from "@/components/layout/container";
import { Photo } from "@/components/ui/photo";
import { photos } from "@/lib/media";

export type HomeStat = {
  value: string;
  label: string;
  href: string;
};

export type HomeChapter = {
  title: string;
  body: string;
  href: string;
  action: string;
};

export function WhoWeAre({
  session,
  chapters,
  stats,
}: {
  session: string;
  chapters: HomeChapter[];
  stats: HomeStat[];
}) {
  return (
    <section className="bg-white pt-16 lg:pt-20">
      <Container>
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#C4A15A]">The association</p>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">Who we are</h2>
          </div>
          <p className="text-sm text-muted-foreground">{session} session</p>
        </div>

        <dl className="mt-8 grid grid-cols-2 border-y border-[#E6E8EC] sm:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="border-[#E6E8EC] py-5 pr-4 sm:border-l sm:px-6 sm:first:border-l-0 sm:first:pl-0">
              <dt className="text-sm text-muted-foreground">
                <Link href={stat.href} className="underline-offset-4 hover:text-ink hover:underline">
                  {stat.label}
                </Link>
              </dt>
              <dd className="mt-1 font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{stat.value}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-10 grid items-start gap-10 lg:mt-14 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-16">
          <Photo
            src={photos.gate.src}
            alt={photos.gate.alt}
            className="aspect-[4/3] lg:sticky lg:top-28"
            sizes="(min-width: 1024px) 34vw, 100vw"
          />
          <div>
            <ul className="divide-y divide-[#E6E8EC] border-t border-[#E6E8EC]">
              {chapters.map((chapter) => (
                <li key={chapter.title} className="py-6 first:pt-0 lg:py-7">
                  <h3 className="font-display text-xl font-medium tracking-tight text-ink sm:text-2xl">{chapter.title}</h3>
                  <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted-foreground">{chapter.body}</p>
                  <Link
                    href={chapter.href}
                    className="mt-3 inline-block text-sm font-medium text-[#2563EB] underline-offset-4 hover:underline"
                  >
                    {chapter.action}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/about" className="mt-2 inline-block text-sm font-medium text-[#2563EB] underline-offset-4 hover:underline">
              The full about page
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
