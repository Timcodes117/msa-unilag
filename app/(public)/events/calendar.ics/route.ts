import { connection } from "next/server";
import { icsCalendar, icsResponse, isDated } from "@/lib/calendar";
import { getEvents } from "@/lib/data/public";

/**
 * Every dated MSA event, as a calendar people subscribe to once. Their
 * calendar app checks back every few hours, so new and changed events
 * appear on their own. Recent past events stay so they don't vanish at once.
 */
export async function GET() {
  await connection();
  const { upcoming, past } = await getEvents();
  const monthsAgo = new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString();
  const events = [...upcoming, ...past.filter((event) => (event.startsAt ?? "") >= monthsAgo)].filter(isDated);
  return icsResponse(icsCalendar(events), "msa-unilag-events.ics", false);
}
