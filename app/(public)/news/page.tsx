import type { Metadata } from "next";
import { PageHeader, Section } from "@/components/layout/container";
import { Badge } from "@/components/ui/badge";
import { LinkCard } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/placeholder";
import { getAnnouncements } from "@/lib/data/public";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = { title: "News & Announcements" };

export default async function NewsPage() {
  const announcements = await getAnnouncements();
  const ordered = [
    ...announcements.filter((item) => item.pinned),
    ...announcements.filter((item) => !item.pinned),
  ];

  return (
    <>
      <PageHeader
        eyebrow="Updates"
        title="News & Announcements"
        description="Official updates from the Management Students Association."
      />
      <Section>
        {ordered.length ? (
          <div className="grid gap-4 md:grid-cols-2">
            {ordered.map((item, index) => (
              <LinkCard
                key={item.id}
                href={`/news/${item.slug}`}
                title={item.title}
                description={item.summary}
                image={item.image}
                featured={index === 0}
                className={index === 0 ? "md:col-span-2" : undefined}
                meta={
                  <span className="flex items-center gap-2">
                    {formatDate(item.publishedAt)}
                    {item.pinned && <Badge tone="peach">Pinned</Badge>}
                  </span>
                }
              />
            ))}
          </div>
        ) : (
          <EmptyState title="No announcements yet" />
        )}
      </Section>
    </>
  );
}
