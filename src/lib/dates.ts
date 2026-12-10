/**
 * Date helpers shared by the browser and the server.
 *
 * Dates are plain "YYYY-MM-DD" strings. A stay or a closure covers the NIGHTS
 * from its start date up to, but not including, its end date. That is what
 * allows one guest to check out on the same day another checks in.
 */

const PROPERTY_TIME_ZONE = "Asia/Colombo";

/** Today's date at the property, so server and browser always agree. */
export function todayAtProperty(): string {
  // The en-CA locale formats dates as YYYY-MM-DD.
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: PROPERTY_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());
}

export function isDateKey(value: unknown): value is string {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(date.getTime()) && date.toISOString().slice(0, 10) === value;
}

export function addDays(dateKey: string, days: number): string {
  const date = new Date(`${dateKey}T00:00:00Z`);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
}

export function nightsBetween(start: string, end: string): number {
  const ms = Date.parse(`${end}T00:00:00Z`) - Date.parse(`${start}T00:00:00Z`);
  return Math.round(ms / 86_400_000);
}

/** The first unavailable night on or after `from`, if there is one. */
export function firstBlockedNight(
  blocked: Iterable<string>,
  from: string
): string | undefined {
  let first: string | undefined;
  for (const night of blocked) {
    if (night >= from && (!first || night < first)) first = night;
  }
  return first;
}

/** True when every night from check-in up to check-out is free. */
export function isStayAvailable(
  checkIn: string,
  checkOut: string,
  blocked: Iterable<string>
): boolean {
  if (!checkIn || !checkOut || checkOut <= checkIn) return false;
  const next = firstBlockedNight(blocked, checkIn);
  return !next || next >= checkOut;
}

export function formatShortDate(dateKey: string): string {
  return new Date(`${dateKey}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}
