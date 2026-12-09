import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NewsThread, type FeedPost } from "@/components/news/social-feed";
import { getAdminAnnouncement } from "@/lib/data/admin";

/** Admin pages read the sign-in cookie for every request, so navigating to one may wait for the server. */
export const instant = false;

export const metadata: Metadata = { title: "Preview announcement" };

export default async function PreviewAnnouncementPage({ params }: { params: Promise<{ id: string }> }) {
  const item = await getAdminAnnouncement((await params).id);
  if (!item) notFound();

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
    commentCount: 0,
  };

  return (
    <div className="space-y-4">
      <p className="rounded-xl border border-amber-200 bg-amber-50 px-6 py-4 text-sm text-amber-900">
        Preview only. {item.status === "published" ? "This is live on the public site." : "Drafts are not visible to visitors."}
      </p>
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <NewsThread post={post} comments={[]} />
      </div>
    </div>
  );
}
