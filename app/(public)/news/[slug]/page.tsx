import type { Metadata } from "next";
import { previewMetadata } from "@/lib/preview";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { staticSlugParams } from "@/lib/slug";
import { NewsThread, type FeedPost } from "@/components/news/social-feed";
import { getAnnouncement, getAnnouncements, getNewsComments, getNewsLikeCounts } from "@/lib/data/public";

export async function generateStaticParams() {
  return staticSlugParams((await getAnnouncements()).map((item) => item.slug));
}

export async function generateMetadata({ params }: PageProps<"/news/[slug]">): Promise<Metadata> {
  const item = await getAnnouncement((await params).slug);
  return item
    ? previewMetadata({ title: item.title, description: item.summary, path: `/news/${item.slug}`, image: item.image, type: "article", publishedAt: item.publishedAt })
    : {};
}

export default function AnnouncementPage({ params }: PageProps<"/news/[slug]">) {
  return (
    <div className="bg-white">
      <Suspense fallback={<NoticeSkeleton />}>
        <Announcement params={params} />
      </Suspense>
    </div>
  );
}

function NoticeSkeleton() {
  return (
    <div aria-hidden className="mx-auto max-w-2xl animate-pulse space-y-4 px-4 py-10">
      <div className="h-4 w-32 rounded bg-slate-100" />
      <div className="h-7 w-3/4 rounded bg-slate-100" />
      <div className="h-4 w-full rounded bg-slate-100" />
      <div className="h-4 w-5/6 rounded bg-slate-100" />
      <div className="h-64 w-full rounded-xl bg-slate-100" />
    </div>
  );
}

async function Announcement({ params }: { params: PageProps<"/news/[slug]">["params"] }) {
  const slug = (await params).slug;
  const item = await getAnnouncement(slug);
  if (!item) notFound();
  const [comments, likeCounts] = await Promise.all([getNewsComments(slug), getNewsLikeCounts()]);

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
    likeCount: likeCounts[item.slug] ?? 0,
  };

  return <NewsThread post={post} comments={comments} />;
}
