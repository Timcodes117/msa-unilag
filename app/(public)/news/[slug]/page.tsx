import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { staticSlugParams } from "@/lib/slug";
import { NewsThread, type FeedPost } from "@/components/news/social-feed";
import { getAnnouncement, getAnnouncements, getNewsComments } from "@/lib/data/public";

export async function generateStaticParams() {
  return staticSlugParams((await getAnnouncements()).map((item) => item.slug));
}

export async function generateMetadata({ params }: PageProps<"/news/[slug]">): Promise<Metadata> {
  const item = await getAnnouncement((await params).slug);
  return item ? { title: item.title, description: item.summary } : {};
}

export default async function AnnouncementPage({ params }: PageProps<"/news/[slug]">) {
  const slug = (await params).slug;
  const item = await getAnnouncement(slug);
  if (!item) notFound();
  const comments = await getNewsComments(slug);

  const post: FeedPost = {
    slug: item.slug,
    title: item.title,
    summary: item.summary,
    body: item.body,
    publishedAt: item.publishedAt,
    pinned: item.pinned,
    image: item.image
      ? { src: item.image.src, alt: item.image.alt, contain: /\.(png|webp)$/i.test(item.image.src) }
      : undefined,
    links: item.links,
    commentCount: comments.length,
  };

  return (
    <div className="bg-white">
      <NewsThread post={post} comments={comments} />
    </div>
  );
}
