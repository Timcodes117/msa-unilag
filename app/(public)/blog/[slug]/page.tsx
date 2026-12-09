import type { Metadata } from "next";
import { previewMetadata } from "@/lib/preview";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { staticSlugParams } from "@/lib/slug";
import { Article } from "@/components/layout/article";
import { getBlogPost, getBlogPosts } from "@/lib/data/public";
import { formatDate } from "@/lib/utils";

export async function generateStaticParams() {
  return staticSlugParams((await getBlogPosts()).map((post) => post.slug));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = await getBlogPost((await params).slug);
  return post
    ? previewMetadata({ title: post.title, description: post.excerpt, path: `/blog/${post.slug}`, image: post.coverImage, type: "article", publishedAt: post.publishedAt })
    : {};
}

export default function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  return (
    <Suspense fallback={<ArticleSkeleton />}>
      <BlogPost params={params} />
    </Suspense>
  );
}

function ArticleSkeleton() {
  return (
    <div aria-hidden className="mx-auto max-w-3xl animate-pulse space-y-4 px-4 py-12">
      <div className="h-4 w-28 rounded bg-slate-100" />
      <div className="h-9 w-3/4 rounded bg-slate-100" />
      <div className="h-4 w-1/3 rounded bg-slate-100" />
      <div className="h-72 w-full rounded-xl bg-slate-100" />
      <div className="h-4 w-full rounded bg-slate-100" />
      <div className="h-4 w-5/6 rounded bg-slate-100" />
    </div>
  );
}

async function BlogPost({ params }: { params: PageProps<"/blog/[slug]">["params"] }) {
  const post = await getBlogPost((await params).slug);
  if (!post) notFound();

  return (
    <Article
      backHref="/blog"
      backLabel="All posts"
      title={post.title}
      meta={`${formatDate(post.publishedAt)} · ${post.author}`}
      body={post.body}
    >
      <section className="mt-12 border-t border-border pt-8">
        <h2 className="text-lg font-semibold">Comments</h2>
        <p className="mt-4 text-[15px] leading-relaxed text-muted-foreground">
          Comments are closed on this post. Questions about MSA programmes belong on the news page
          or with your class representative.
        </p>
      </section>
    </Article>
  );
}
