import type { Metadata } from "next";
import { previewMetadata } from "@/lib/preview";
import { PageHeader, Section } from "@/components/layout/container";
import { LinkCard } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/placeholder";
import { getBlogPosts } from "@/lib/data/public";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = previewMetadata({
  title: "Blog",
  description: "Stories, guides and opinions from students of the Faculty of Management Sciences, UNILAG.",
  path: "/blog",
});

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <>
      <PageHeader
        eyebrow="Updates"
        title="Blog"
        description="Stories, insights and features from the MSA community."
      />
      <Section>
        {posts.length ? (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <LinkCard
                key={post.id}
                href={`/blog/${post.slug}`}
                title={post.title}
                description={post.excerpt}
                meta={`${formatDate(post.publishedAt)} · ${post.author}`}
              />
            ))}
          </div>
        ) : (
          <EmptyState title="No posts yet" />
        )}
      </Section>
    </>
  );
}
