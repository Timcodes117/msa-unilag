import type { Metadata } from "next";
import { previewMetadata } from "@/lib/preview";
import { NewsFeed, type BlogSlide, type FeedPost, type SideAccount, type SideFeature } from "@/components/news/social-feed";
import { getAnnouncements, getAssociations, getBlogPosts, getEvents, getNewsCommentCounts, getNewsLikeCounts } from "@/lib/data/public";

export const metadata: Metadata = previewMetadata({
  title: "News & Announcements",
  description: "Notices and announcements from the Management Students Association, UNILAG.",
  path: "/news",
});

export default async function NewsPage() {
  const announcements = await getAnnouncements();
  const [commentCounts, likeCounts] = await Promise.all([getNewsCommentCounts(), getNewsLikeCounts()]);
  const posts: FeedPost[] = [
    ...announcements.filter((item) => item.pinned),
    ...announcements.filter((item) => !item.pinned),
  ].map((item) => ({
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
    commentCount: commentCounts[item.slug] ?? 0,
    likeCount: likeCounts[item.slug] ?? 0,
  }));

  const blog: BlogSlide[] = (await getBlogPosts()).slice(0, 6).map((post) => ({
    slug: post.slug,
    title: post.title,
    publishedAt: post.publishedAt,
    cover: post.coverImage,
  }));

  const accounts: SideAccount[] = (await getAssociations()).map((association) => ({
    name: association.name,
    href: "/associations",
    detail: association.summary,
    image: association.photo,
  }));

  const { upcoming } = await getEvents();
  const nextEvent = upcoming[0];
  const feature: SideFeature | null = nextEvent
    ? {
        title: nextEvent.title,
        href: `/events/${nextEvent.slug}`,
        image: nextEvent.image?.src,
        label: "Coming up",
      }
    : null;

  return (
    <div className="bg-white">
      <NewsFeed posts={posts} blog={blog} accounts={accounts} feature={feature} />
    </div>
  );
}
