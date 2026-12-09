import { icsCalendar, icsResponse, isDated } from "@/lib/calendar";
import { getEvent } from "@/lib/data/public";

/** One event as a .ics file, for Apple Calendar, Outlook and other calendar apps. */
export async function GET(_request: Request, { params }: RouteContext<"/events/[slug]/calendar.ics">) {
  const event = await getEvent((await params).slug);
  if (!event || !isDated(event)) return new Response("This event has no date yet.", { status: 404 });
  return icsResponse(icsCalendar([event], event.title), `${event.slug}.ics`, true);
}
