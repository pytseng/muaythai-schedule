import { parseISO } from "date-fns";

const WEEKDAYS_SHORT = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const WEEKDAYS_LONG = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const MONTHS_SHORT = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function parseOffsetMinutes(iso: string): number {
  const m = iso.match(/([+-]\d{2}):(\d{2})$/);
  if (!m) return 0;
  const sign = m[1].startsWith("-") ? -1 : 1;
  const hours = Math.abs(Number(m[1]));
  const minutes = Number(m[2]);
  return sign * (hours * 60 + minutes);
}

/**
 * Events span multiple timezones (Bangkok, Las Vegas, Abu Dhabi, Kraków…).
 * Shifts the instant so its UTC getters read as the event's own local
 * wall-clock time, regardless of the viewer's timezone.
 */
function eventLocalDate(iso: string): Date {
  const offsetMin = parseOffsetMinutes(iso);
  return new Date(parseISO(iso).getTime() + offsetMin * 60000);
}

function time12h(d: Date): string {
  let h = d.getUTCHours();
  const m = d.getUTCMinutes();
  const ampm = h >= 12 ? "PM" : "AM";
  h = h % 12 || 12;
  return `${h}:${String(m).padStart(2, "0")} ${ampm}`;
}

/** "Sat, Aug 15 · 8:00 AM" in the event's own local time. */
export function formatEventShort(iso: string): string {
  const d = eventLocalDate(iso);
  return `${WEEKDAYS_SHORT[d.getUTCDay()]}, ${MONTHS_SHORT[d.getUTCMonth()]} ${d.getUTCDate()} · ${time12h(d)}`;
}

/** "Saturday, Aug 15, 2026 · 8:00 AM" in the event's own local time. */
export function formatEventLong(iso: string): string {
  const d = eventLocalDate(iso);
  return `${WEEKDAYS_LONG[d.getUTCDay()]}, ${MONTHS_SHORT[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()} · ${time12h(d)}`;
}
