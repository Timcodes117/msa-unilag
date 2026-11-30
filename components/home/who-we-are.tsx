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
  subtitle: string;
  body: string;
  href: string;
  action: string;
};

export function WhoWeAre({
  session,
  intro,
  chapters,
  stats,
}: {
  session: string;
  intro: string;
  chapters: HomeChapter[];
  stats: HomeStat[];
}) {
  return (
    <section className="bg-white pt-16 lg:pt-20">
      <Container>
        <div className="grid items-center gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-14">
          <div className="min-w-0">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">Who we are</h2>
            <p className="mt-2 text-sm text-muted-foreground">{session} session</p>
            {intro ? (
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-muted-foreground sm:text-base">{intro}</p>
            ) : null}
            <Link
              href="/about"
              className="mt-4 inline-block text-sm font-medium text-[#2563EB] underline-offset-4 hover:underline"
            >
              The full about page
            </Link>
          </div>
          <Photo
            src={photos.gate.src}
            alt={photos.gate.alt}
            className="aspect-[16/10] sm:aspect-[4/3]"
            sizes="(min-width: 1024px) 36vw, 100vw"
          />
        </div>

        <dl className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:grid-cols-4 sm:gap-4">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-2xl bg-[#F4F6FB] px-4 py-4 sm:rounded-3xl sm:px-5 sm:py-5">
              <dd className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">{stat.value}</dd>
              <dt className="mt-1 text-sm text-muted-foreground">
                <Link href={stat.href} className="underline-offset-4 hover:text-ink hover:underline">
                  {stat.label}
                </Link>
              </dt>
            </div>
          ))}
        </dl>

        <ul className="mt-4 grid gap-3 sm:mt-5 sm:gap-4 lg:grid-cols-3">
          {chapters.map((chapter) => (
            <li key={chapter.title}>
              <Link
                href={chapter.href}
                className="flex h-full flex-col rounded-2xl border border-ink/10 bg-white p-5 shadow-[0_10px_30px_rgba(4,30,84,0.06)] sm:rounded-3xl sm:p-6"
              >
                <h3 className="font-display text-xl font-semibold tracking-tight text-ink">{chapter.title}</h3>
                <p className="mt-1.5 text-sm font-medium text-[#1B4FBF]">{chapter.subtitle}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{chapter.body}</p>
                <span className="mt-4 text-sm font-medium text-ink">{chapter.action}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
