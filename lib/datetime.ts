/*
 * Event times are Lagos time (West Africa Time, UTC+1 all year, no daylight
 * saving), whatever time zone the server runs in. Vercel runs in UTC, so
 * reading a datetime-local value as server time would put every event an hour late.
 */
const LAGOS_OFFSET_MS = 60 * 60 * 1000;

function pad(value: number) {
  return String(value).padStart(2, "0");
}

/** Value for `<input type="datetime-local">` from an ISO timestamp, in Lagos time. */
export function toDatetimeLocal(iso?: string) {
  if (!iso) return "";
  const time = new Date(iso).getTime();
  if (Number.isNaN(time)) return "";
  const d = new Date(time + LAGOS_OFFSET_MS);
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())}T${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}`;
}

/** ISO timestamp from a datetime-local value entered in Lagos time. Empty string becomes undefined. */
export function fromDatetimeLocal(value: string) {
  const trimmed = value.trim();
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?$/.test(trimmed)) return undefined;
  const date = new Date(`${trimmed.length === 16 ? `${trimmed}:00` : trimmed}+01:00`);
  if (Number.isNaN(date.getTime())) return undefined;
  return date.toISOString();
}

/** The Lagos wall-clock parts of an ISO timestamp. */
export function lagosParts(iso: string) {
  const d = new Date(new Date(iso).getTime() + LAGOS_OFFSET_MS);
  return {
    year: d.getUTCFullYear(),
    month: d.getUTCMonth(),
    day: d.getUTCDate(),
    hours: d.getUTCHours(),
    minutes: d.getUTCMinutes(),
  };
}

/** "4:30 PM" in Lagos time. */
export function formatLagosTime(iso: string) {
  const { hours, minutes } = lagosParts(iso);
  return `${hours % 12 || 12}:${pad(minutes)} ${hours < 12 ? "AM" : "PM"}`;
}

/** An event set at midnight Lagos time is treated as lasting all day: no time was chosen. */
export function isAllDay(startsAt: string, endsAt?: string) {
  const start = lagosParts(startsAt);
  const end = endsAt ? lagosParts(endsAt) : null;
  return start.hours === 0 && start.minutes === 0 && (!end || (end.hours === 0 && end.minutes === 0));
}

/** A Date whose UTC fields (getUTCDate, getUTCMonth, …) read as Lagos wall-clock time. */
export function lagosDate(iso: string) {
  return new Date(new Date(iso).getTime() + LAGOS_OFFSET_MS);
}
