import { googleCalendarUrl, isDated, subscribeLinks } from "@/lib/calendar";
import type { MsaEvent } from "@/lib/types";
import { cn } from "@/lib/utils";
import { CopyFeedLink } from "./copy-feed-link";

const menuItem = "block rounded-lg px-3 py-2 text-sm text-ink hover:bg-wash";

function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden className="size-4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3.5" y="5" width="17" height="15.5" rx="2.5" />
      <path d="M3.5 10h17M8 3v4M16 3v4M12 13v5M9.5 15.5h5" />
    </svg>
  );
}

/** "Add to calendar" for one event: Google Calendar, or a .ics file for iPhone, Outlook and others. */
export function AddToCalendar({ event, className }: { event: MsaEvent; className?: string }) {
  if (!isDated(event)) return null;
  return (
    <details className={cn("group relative inline-block", className)}>
      <summary className="inline-flex h-10 cursor-pointer list-none items-center gap-2 rounded-full border border-ink/15 bg-white px-4 text-sm font-medium text-ink hover:bg-wash [&::-webkit-details-marker]:hidden">
        <CalendarIcon />
        Add to calendar
        <span aria-hidden className="text-xs transition group-open:rotate-180">▾</span>
      </summary>
      <div className="absolute left-0 z-20 mt-2 w-64 rounded-xl border border-ink/10 bg-white p-1.5 shadow-[0_18px_40px_rgba(4,30,84,0.14)]">
        <a href={googleCalendarUrl(event)} target="_blank" rel="noopener noreferrer" className={menuItem}>
          Google Calendar
        </a>
        <a href={`/events/${event.slug}/calendar.ics`} className={menuItem}>
          iPhone, Outlook or other (.ics)
        </a>
        <p className="px-3 pb-1.5 pt-1 text-xs leading-relaxed text-muted-foreground">
          Reminders are set for the day before and an hour before.
        </p>
      </div>
    </details>
  );
}

/** Subscribe once and every MSA event, now and later, shows up in your calendar. */
export function SubscribeToEvents() {
  const links = subscribeLinks();
  return (
    <div className="rounded-[1.5rem] border border-ink/10 bg-wash/60 p-6 sm:p-7">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="max-w-xl">
          <h2 className="flex items-center gap-2 font-display text-xl font-medium tracking-tight">
            <CalendarIcon />
            Never miss an MSA event
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Add the MSA calendar once. New events appear in your calendar on their own, with a reminder the day before
            and an hour before.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <a href={links.google} target="_blank" rel="noopener noreferrer" className={subscribeButton}>
            Google Calendar
          </a>
          <a href={links.apple} className={subscribeButton}>
            iPhone &amp; Mac
          </a>
          <a href={links.outlook} target="_blank" rel="noopener noreferrer" className={subscribeButton}>
            Outlook
          </a>
          <CopyFeedLink url={links.feed} className={subscribeButton} />
        </div>
      </div>
    </div>
  );
}

const subscribeButton =
  "inline-flex h-10 items-center rounded-full border border-ink/15 bg-white px-4 text-sm font-medium text-ink hover:bg-wash";
