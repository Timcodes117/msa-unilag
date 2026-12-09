import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Article } from "@/components/layout/article";
import { getAdminBlogPost } from "@/lib/data/admin";
import { formatDate } from "@/lib/utils";

/** Admin pages read the sign-in cookie for every request, so navigating to one may wait for the server. */
export const instant = false;

export const metadata: Metadata = { title: "Preview post" };

export default async function PreviewBlogPage({ params }: { params: Promise<{ id: string }> }) {
  const post = await getAdminBlogPost((await params).id);
  if (!post) notFound();

  return (
    <div className="space-y-4">
      <p className="rounded-xl border border-amber-200 bg-amber-50 px-6 py-4 text-sm text-amber-900">
        Preview only. {post.status === "published" ? "This is live on the public site." : "Drafts are not visible to visitors."}
      </p>
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <Article
          backHref="/admin/blog"
          backLabel="Blog"
          title={post.title}
          meta={`${formatDate(post.publishedAt)} · ${post.author}`}
          body={post.body}
        />
      </div>
    </div>
  );
}
