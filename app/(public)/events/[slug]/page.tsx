import type { Metadata } from "next";
import { previewMetadata } from "@/lib/preview";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { staticSlugParams } from "@/lib/slug";
import { Article } from "@/components/layout/article";
import { getEvent, getEvents } from "@/lib/data/public";
import { photos } from "@/lib/media";
import { AddToCalendar } from "@/components/events/add-to-calendar";
import { eventWhen } from "@/lib/calendar";

export async function generateStaticParams() {
  const { upcoming, past } = await getEvents();
  return staticSlugParams([...upcoming, ...past].map((event) => event.slug));
}

export async function generateMetadata({ params }: PageProps<"/events/[slug]">): Promise<Metadata> {
  const event = await getEvent((await params).slug);
  return event
    ? previewMetadata({ title: event.title, description: event.summary, path: `/events/${event.slug}`, image: event.image })
    : {};
}

export default function EventPage({ params }: PageProps<"/events/[slug]">) {
  return (
    <Suspense fallback={<ArticleSkeleton />}>
      <EventDetail params={params} />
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

async function EventDetail({ params }: { params: PageProps<"/events/[slug]">["params"] }) {
  const event = await getEvent((await params).slug);
  if (!event) notFound();
  const { upcoming } = await getEvents();
  const isUpcoming = upcoming.some((item) => item.id === event.id);
  const when = eventWhen(event);

  return (
    <Article
      backHref="/events"
      backLabel="All events"
      title={event.title}
      meta={
        <div className="flex flex-col gap-4">
          <span>{event.location ? `${when} · ${event.location}` : when}</span>
          {isUpcoming ? <AddToCalendar event={event} /> : null}
        </div>
      }
      image={event.image ?? photos.gate}
      imageClassName={event.image?.className}
      body={event.body}
    />
  );
}
