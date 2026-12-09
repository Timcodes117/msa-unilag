import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { staticSlugParams } from "@/lib/slug";
import { Article } from "@/components/layout/article";
import { getEvent, getEvents } from "@/lib/data/public";
import { photos } from "@/lib/media";
import { formatEventDate } from "@/lib/utils";

export async function generateStaticParams() {
  const { upcoming, past } = await getEvents();
  return staticSlugParams([...upcoming, ...past].map((event) => event.slug));
}

export async function generateMetadata({ params }: PageProps<"/events/[slug]">): Promise<Metadata> {
  const event = await getEvent((await params).slug);
  return event ? { title: event.title, description: event.summary } : {};
}

export default async function EventPage({ params }: PageProps<"/events/[slug]">) {
  const event = await getEvent((await params).slug);
  if (!event) notFound();

  return (
    <Article
      backHref="/events"
      backLabel="All events"
      title={event.title}
      meta={event.location ? `${formatEventDate(event.startsAt)} · ${event.location}` : formatEventDate(event.startsAt)}
      image={event.image ?? photos.gate}
      imageClassName={event.image?.className}
      body={event.body}
    />
  );
}
