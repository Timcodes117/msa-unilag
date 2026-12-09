import type { Metadata } from "next";
import { previewMetadata } from "@/lib/preview";
import { PageHeader, Section } from "@/components/layout/container";
import { Chip } from "@/components/ui/chip";
import { LinkCard } from "@/components/ui/card";
import { EmptyState } from "@/components/ui/placeholder";
import { AddToCalendar, SubscribeToEvents } from "@/components/events/add-to-calendar";
import { eventWhen } from "@/lib/calendar";
import { getEvents } from "@/lib/data/public";
import type { MsaEvent } from "@/lib/types";

export const metadata: Metadata = previewMetadata({
  title: "Events",
  description: "Upcoming and past programmes for the whole Faculty of Management Sciences.",
  path: "/events",
  image: "/ChromeEventsCalendarTicket.png",
});

function EventGrid({ events, upcoming = false }: { events: MsaEvent[]; upcoming?: boolean }) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
      {events.map((event) => {
        const when = upcoming ? eventWhen(event) : eventWhen(event).split(" · ")[0];
        const card = (
          <LinkCard
            key={event.id}
            href={`/events/${event.slug}`}
            title={event.title}
            description={event.summary}
            meta={event.location ? `${when} · ${event.location}` : when}
            image={event.image}
          />
        );
        if (!upcoming || !event.startsAt) return card;
        return (
          <div key={event.id} className="flex flex-col gap-3">
            <div className="flex-1">{card}</div>
            <AddToCalendar event={event} />
          </div>
        );
      })}
    </div>
  );
}

export default async function EventsPage() {
  const { upcoming, past } = await getEvents();

  return (
    <>
      <PageHeader
        eyebrow="Updates"
        title="Events"
        description="MSA events and activities, upcoming and past."
      />
      <Section>
        <div className="-mt-4 mb-10 flex flex-wrap gap-2">
          <Chip href="#upcoming" variant="soft" active>
            Upcoming
          </Chip>
          {past.length > 0 && (
            <Chip href="#past" variant="soft">
              Past
            </Chip>
          )}
        </div>
        <div id="upcoming">
          <h2 className="mb-6 font-display text-2xl font-medium tracking-tight">Upcoming</h2>
          {upcoming.length ? (
            <EventGrid events={upcoming} upcoming />
          ) : (
            <EmptyState title="No upcoming events" description="Check back soon." />
          )}
        </div>
        <div className="mt-10">
          <SubscribeToEvents />
        </div>
      </Section>
      {past.length > 0 && (
        <Section>
          <div id="past">
            <h2 className="mb-6 font-display text-2xl font-medium tracking-tight">Past events</h2>
            <EventGrid events={past} />
          </div>
        </Section>
      )}
    </>
  );
}
