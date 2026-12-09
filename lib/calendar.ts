import { formatLagosTime, isAllDay, lagosParts } from "@/lib/datetime";
import { site } from "@/lib/site";
import type { MsaEvent } from "@/lib/types";

/*
 * "Add to calendar" for events: a Google Calendar link, and iCalendar (.ics)
 * files that Apple Calendar, Outlook and most phone calendars open, with
 * reminders built in.
 */

/** Events without an end are given this long. */
const DEFAULT_LENGTH_MS = 2 * 60 * 60 * 1000;

export type Dated = MsaEvent & { startsAt: string };

export function isDated(event: MsaEvent): event is Dated {
  return Boolean(event.startsAt && !Number.isNaN(new Date(event.startsAt).getTime()));
}

function pad(value: number) {
  return String(value).padStart(2, "0");
}

/** 20261220T090000Z */
function utcStamp(iso: string) {
  return new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
}

/** 20261220, the Lagos calendar day, plus `addDays`. */
function lagosDay(iso: string, addDays = 0) {
  const { year, month, day } = lagosParts(iso);
  const d = new Date(Date.UTC(year, month, day + addDays));
  return `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}`;
}

function endOf(event: Dated) {
  const start = new Date(event.startsAt).getTime();
  const end = event.endsAt ? new Date(event.endsAt).getTime() : NaN;
  return new Date(Number.isNaN(end) || end <= start ? start + DEFAULT_LENGTH_MS : end).toISOString();
}

/** Start and end in calendar form: whole days for all-day events, UTC times otherwise. */
function span(event: Dated) {
  if (isAllDay(event.startsAt, event.endsAt)) {
    const lastDay = event.endsAt && event.endsAt > event.startsAt ? event.endsAt : event.startsAt;
    // The end date of an all-day event is the day after it finishes.
    return { allDay: true, start: lagosDay(event.startsAt), end: lagosDay(lastDay, event.endsAt ? 0 : 1) };
  }
  return { allDay: false, start: utcStamp(event.startsAt), end: utcStamp(endOf(event)) };
}

export function eventUrl(event: MsaEvent) {
  return `${site.url}/events/${event.slug}`;
}

function details(event: MsaEvent) {
  return [event.summary, `Details: ${eventUrl(event)}`].filter(Boolean).join("\n\n");
}

export function googleCalendarUrl(event: Dated) {
  const { start, end } = span(event);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: event.title,
    dates: `${start}/${end}`,
    details: details(event),
    ctz: "Africa/Lagos",
  });
  if (event.location) params.set("location", event.location);
  return `https://calendar.google.com/calendar/render?${params}`;
}

function escapeText(value: string) {
  return value.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");
}

/** Lines longer than 75 bytes continue on the next line after a space (RFC 5545). */
function fold(line: string) {
  const bytes = new TextEncoder();
  if (bytes.encode(line).length <= 75) return line;
  const parts: string[] = [];
  let current = "";
  for (const char of line) {
    if (bytes.encode(current + char).length > (parts.length ? 74 : 75)) {
      parts.push(current);
      current = char;
    } else {
      current += char;
    }
  }
  parts.push(current);
  return parts.join("\r\n ");
}

function vevent(event: Dated) {
  const { allDay, start, end } = span(event);
  const lines = [
    "BEGIN:VEVENT",
    `UID:${event.id}@${new URL(site.url).hostname}`,
    `DTSTAMP:${utcStamp(event.updatedAt || new Date().toISOString())}`,
    allDay ? `DTSTART;VALUE=DATE:${start}` : `DTSTART:${start}`,
    allDay ? `DTEND;VALUE=DATE:${end}` : `DTEND:${end}`,
    `SUMMARY:${escapeText(event.title)}`,
    `DESCRIPTION:${escapeText(details(event))}`,
    event.location ? `LOCATION:${escapeText(event.location)}` : null,
    `URL:${eventUrl(event)}`,
    // Timed events: a day and an hour before. All-day events: 9 AM the day before.
    ...(allDay ? [["-PT15H", "Tomorrow"]] : [["-P1D", "Tomorrow"], ["-PT1H", "In an hour"]]).flatMap(([trigger, when]) => [
      "BEGIN:VALARM",
      "ACTION:DISPLAY",
      `DESCRIPTION:${escapeText(`${when}: ${event.title}`)}`,
      `TRIGGER:${trigger}`,
      "END:VALARM",
    ]),
    "END:VEVENT",
  ];
  return lines.filter((line): line is string => line !== null);
}

/** An iCalendar file with the given events. `name` titles a subscribed calendar. */
export function icsCalendar(events: Dated[], name = `${site.shortName} events`) {
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    `PRODID:-//${site.shortName}//Events//EN`,
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    `X-WR-CALNAME:${escapeText(name)}`,
    "X-WR-TIMEZONE:Africa/Lagos",
    "REFRESH-INTERVAL;VALUE=DURATION:PT6H",
    "X-PUBLISHED-TTL:PT6H",
    ...events.flatMap(vevent),
    "END:VCALENDAR",
  ];
  return lines.map(fold).join("\r\n") + "\r\n";
}

export function icsResponse(body: string, filename: string, download: boolean) {
  return new Response(body, {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `${download ? "attachment" : "inline"}; filename="${filename}"`,
      "Cache-Control": "public, max-age=0, s-maxage=900, stale-while-revalidate=3600",
    },
  });
}

/** "20 December 2026 · 10:00 AM – 12:00 PM" in Lagos time; just the date for all-day events. */
export function eventWhen(event: MsaEvent) {
  if (!isDated(event)) return "Date to be announced";
  const { year, month, day } = lagosParts(event.startsAt);
  const date = `${day} ${MONTHS[month]} ${year}`;
  if (isAllDay(event.startsAt, event.endsAt)) return date;
  const end = event.endsAt && event.endsAt > event.startsAt ? event.endsAt : null;
  const sameDay = end && lagosDay(end) === lagosDay(event.startsAt);
  return `${date} · ${formatLagosTime(event.startsAt)}${end && sameDay ? ` – ${formatLagosTime(end)}` : ""}`;
}

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** Links that add the whole MSA events calendar to a calendar app, kept up to date by the app. */
export function subscribeLinks() {
  const feed = `${site.url}/events/calendar.ics`;
  const webcal = feed.replace(/^https?:\/\//, "webcal://");
  return {
    feed,
    google: `https://calendar.google.com/calendar/r?cid=${encodeURIComponent(webcal)}`,
    apple: webcal,
    outlook: `https://outlook.live.com/calendar/0/addfromweb?url=${encodeURIComponent(feed)}&name=${encodeURIComponent(`${site.shortName} events`)}`,
  };
}
