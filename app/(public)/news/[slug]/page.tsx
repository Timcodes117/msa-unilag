import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Article } from "@/components/layout/article";
import { getAnnouncement, getAnnouncements } from "@/lib/data/public";
import { photos } from "@/lib/media";
import { formatDate } from "@/lib/utils";

export async function generateStaticParams() {
  return (await getAnnouncements()).map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: PageProps<"/news/[slug]">): Promise<Metadata> {
  const item = await getAnnouncement((await params).slug);
  return item ? { title: item.title, description: item.summary } : {};
}

export default async function AnnouncementPage({ params }: PageProps<"/news/[slug]">) {
  const item = await getAnnouncement((await params).slug);
  if (!item) notFound();

  return (
    <Article
      backHref="/news"
      backLabel="All news"
      title={item.title}
      meta={formatDate(item.publishedAt)}
      image={item.image ?? photos.lecture}
      imageClassName={item.image?.className ?? (item.image ? "aspect-square" : undefined)}
      body={item.body}
    >
      {item.links?.length ? (
        <p className="mt-8 text-sm text-muted-foreground">
          {item.links.map((link, index) => (
            <span key={link.href}>
              {index > 0 ? " · " : null}
              <a href={link.href} target="_blank" rel="noopener noreferrer" className="font-medium text-foreground hover:underline">
                {link.label}
              </a>
            </span>
          ))}
        </p>
      ) : null}
    </Article>
  );
}
