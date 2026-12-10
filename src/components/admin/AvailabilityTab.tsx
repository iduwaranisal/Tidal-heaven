"use client";

import { useState } from "react";
import { CalendarOff, ChevronLeft, ChevronRight, Unlock } from "lucide-react";
import { Booking, Closure } from "./AdminTypes";
import { createClosureAction, deleteClosureAction } from "@/app/actions/admin";
import {
  addDays,
  formatShortDate,
  nightsBetween,
  todayAtProperty,
} from "@/lib/dates";
import { getConflictingRoomIds } from "@/lib/roomConflicts";

const ROOM_OPTIONS = [
  ["two-bedroom-full-apartment", "Entire apartment (closes every room)"],
  ["superior-king-room-1", "Superior King Room 1 only"],
  ["superior-king-room-2", "Superior King Room 2 only"],
];

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

interface AvailabilityTabProps {
  bookings: Booking[];
  closures: Closure[];
  onRefresh: () => Promise<void> | void;
  flash: (msg: string) => void;
}

const roomLabel = (id: string) =>
  ROOM_OPTIONS.find(([value]) => value === id)?.[1] ?? id;

export default function AvailabilityTab({
  bookings,
  closures,
  onRefresh,
  flash,
}: AvailabilityTabProps) {
  const today = todayAtProperty();
  const [roomId, setRoomId] = useState(ROOM_OPTIONS[0][0]);
  const [month, setMonth] = useState(today.slice(0, 7));
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  // True after the first click, while waiting for the last night.
  const [pickingEnd, setPickingEnd] = useState(false);
  const [reason, setReason] = useState("");
  const [saving, setSaving] = useState(false);

  const related = getConflictingRoomIds(roomId);
  const activeBookings = bookings.filter(
    (b) => b.status !== "cancelled" && related.includes(b.roomId)
  );
  const roomClosures = closures.filter((c) => related.includes(c.roomId));
  const upcoming = closures.filter((c) => c.endDate > today);

  const [year, monthNumber] = month.split("-").map(Number);
  const firstWeekday = new Date(Date.UTC(year, monthNumber - 1, 1)).getUTCDay();
  const daysInMonth = new Date(Date.UTC(year, monthNumber, 0)).getUTCDate();
  const monthLabel = new Date(Date.UTC(year, monthNumber - 1, 1)).toLocaleDateString(
    "en-US",
    { month: "long", year: "numeric", timeZone: "UTC" }
  );
  const shiftMonth = (delta: number) =>
    setMonth(
      new Date(Date.UTC(year, monthNumber - 1 + delta, 1)).toISOString().slice(0, 7)
    );

  const pickDay = (day: string) => {
    if (pickingEnd && day >= from) {
      setTo(day);
      setPickingEnd(false);
    } else {
      setFrom(day);
      setTo(day);
      setPickingEnd(true);
    }
  };

  const clearSelection = () => {
    setFrom("");
    setTo("");
    setPickingEnd(false);
    setReason("");
  };

  const closeDates = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!from || !to || to < from) {
      flash("Error: Choose a first and last closed night");
      return;
    }
    setSaving(true);
    try {
      const payload = { roomId, from, to, reason };
      let res = await createClosureAction(payload);
      if (res.conflicts) {
        const proceed = window.confirm(
          `These bookings fall inside the dates you are closing:\n\n${res.conflicts.join(
            "\n"
          )}\n\nThey will NOT be cancelled. Close the dates anyway?`
        );
        if (!proceed) return;
        res = await createClosureAction({ ...payload, force: true });
      }
      if (!res.ok) {
        flash(`Error: ${res.error || "Could not close dates"}`);
        return;
      }
      flash("Dates closed");
      clearSelection();
      await onRefresh();
    } catch {
      flash("Error: Could not close dates");
    } finally {
      setSaving(false);
    }
  };

  const reopen = async (closure: Closure) => {
    const label = `${formatShortDate(closure.startDate)} to ${formatShortDate(
      addDays(closure.endDate, -1)
    )}`;
    if (!window.confirm(`Reopen ${label} for booking?`)) return;
    try {
      await deleteClosureAction(closure._id);
      flash("Dates reopened");
    } catch {
      flash("Error: Could not reopen dates");
    }
    await onRefresh();
  };

  const inputClass =
    "w-full px-3 py-2.5 rounded-xl border border-[#DCCBB2] bg-[#FAF6F0] text-sm focus:outline-none focus:border-[#0D3B52]";

  return (
    <div className="space-y-6">
      <div className="bg-white border border-[#E5D7C3] rounded-2xl p-6 shadow-xs space-y-5">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#F5EFE6] text-[#9E7334] flex items-center justify-center">
            <CalendarOff className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-serif-display text-xl font-semibold text-[#0D3B52]">
              Calendar &amp; Closed Dates
            </h2>
            <p className="text-xs text-[#5B727D]">
              Close nights for maintenance or renovation. Click the first night,
              then the last night.
            </p>
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#4B6875] mb-1.5" htmlFor="closure-room">
            Show and close dates for
          </label>
          <select
            id="closure-room"
            value={roomId}
            onChange={(e) => setRoomId(e.target.value)}
            className={inputClass}
          >
            {ROOM_OPTIONS.map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
          {roomId !== ROOM_OPTIONS[0][0] && (
            <p className="mt-1 text-xs text-[#9E7334]">
              Closing one room also makes the full apartment unavailable for those
              nights.
            </p>
          )}
        </div>

        <div>
          <div className="flex items-center justify-between mb-2">
            <button
              type="button"
              onClick={() => shiftMonth(-1)}
              aria-label="Previous month"
              className="p-2 rounded-lg hover:bg-[#F5EFE6] text-[#0D3B52]"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <span className="font-semibold text-sm text-[#0D3B52]">{monthLabel}</span>
            <button
              type="button"
              onClick={() => shiftMonth(1)}
              aria-label="Next month"
              className="p-2 rounded-lg hover:bg-[#F5EFE6] text-[#0D3B52]"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-semibold text-[#6B7E86] mb-1">
            {WEEKDAYS.map((d) => (
              <span key={d}>{d}</span>
            ))}
          </div>

          <div className="grid grid-cols-7 gap-1">
            {Array.from({ length: firstWeekday }, (_, i) => (
              <div key={`empty-${i}`} />
            ))}
            {Array.from({ length: daysInMonth }, (_, i) => {
              const day = `${month}-${String(i + 1).padStart(2, "0")}`;
              const closed = roomClosures.some(
                (c) => c.startDate <= day && day < c.endDate
              );
              const guests = activeBookings.filter(
                (b) => b.checkIn <= day && day < b.checkOut
              );
              const selected = from && day >= from && day <= (to || from);
              const status = closed
                ? "Closed"
                : guests.length
                ? guests.map((g) => g.guestName).join(", ")
                : "";

              return (
                <button
                  key={day}
                  type="button"
                  data-date={day}
                  disabled={day < today}
                  onClick={() => pickDay(day)}
                  aria-pressed={Boolean(selected)}
                  title={status || "Free"}
                  className={`min-h-14 rounded-lg border p-1 text-left align-top transition-colors disabled:opacity-35 disabled:cursor-not-allowed ${
                    closed
                      ? "bg-slate-200 border-slate-400 text-slate-700"
                      : guests.some((g) => g.status === "confirmed")
                      ? "bg-emerald-50 border-emerald-300 text-emerald-800"
                      : guests.length
                      ? "bg-amber-50 border-amber-300 text-amber-800"
                      : "bg-white border-[#E5D7C3] text-[#0D3B52] hover:bg-[#F5EFE6]"
                  } ${selected ? "ring-2 ring-[#0D3B52]" : ""}`}
                >
                  <span className="block text-xs font-bold">{i + 1}</span>
                  <span className="block truncate text-[10px] leading-tight">{status}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-3 flex flex-wrap gap-4 text-xs text-[#4B6875]">
            {[
              ["bg-emerald-50 border-emerald-300", "Confirmed booking"],
              ["bg-amber-50 border-amber-300", "Pending request"],
              ["bg-slate-200 border-slate-400", "Closed by you"],
            ].map(([swatch, label]) => (
              <span key={label} className="inline-flex items-center gap-1.5">
                <span className={`w-3.5 h-3.5 rounded border inline-block ${swatch}`} />
                {label}
              </span>
            ))}
          </div>
        </div>

        <form onSubmit={closeDates} className="space-y-3 border-t border-[#EDE3D4] pt-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <label className="text-xs font-semibold text-[#4B6875]">
              First closed night
              <input
                type="date"
                required
                min={today}
                value={from}
                onChange={(e) => {
                  const value = e.target.value;
                  setFrom(value);
                  setPickingEnd(false);
                  if (!to || to < value) setTo(value);
                  if (value) setMonth(value.slice(0, 7));
                }}
                className={`${inputClass} mt-1`}
              />
            </label>
            <label className="text-xs font-semibold text-[#4B6875]">
              Last closed night
              <input
                type="date"
                required
                min={from || today}
                value={to}
                onChange={(e) => {
                  setTo(e.target.value);
                  setPickingEnd(false);
                }}
                className={`${inputClass} mt-1`}
              />
            </label>
            <label className="text-xs font-semibold text-[#4B6875]">
              Reason (private)
              <input
                type="text"
                maxLength={200}
                placeholder="e.g. Painting"
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                className={`${inputClass} mt-1`}
              />
            </label>
          </div>

          {from && to >= from && (
            <p className="text-xs text-[#5B727D]">
              {nightsBetween(from, addDays(to, 1))} night(s) closed. A guest can
              still check out on {formatShortDate(from)} and check in on{" "}
              {formatShortDate(addDays(to, 1))}.
            </p>
          )}

          <div className="flex flex-wrap gap-2">
            <button
              type="submit"
              disabled={saving}
              className="px-5 py-2.5 rounded-xl bg-[#0D3B52] hover:bg-[#156173] disabled:opacity-60 text-white font-semibold text-sm transition-colors"
            >
              {saving ? "Saving..." : "Close these dates"}
            </button>
            {from && (
              <button
                type="button"
                onClick={clearSelection}
                className="px-4 py-2.5 rounded-xl border border-[#DCCBB2] text-[#4B6875] text-sm font-semibold"
              >
                Clear
              </button>
            )}
          </div>
        </form>
      </div>

      <div className="bg-white border border-[#E5D7C3] rounded-2xl p-6 shadow-xs">
        <h3 className="font-semibold text-sm text-[#0D3B52] mb-3">
          Current and upcoming closures ({upcoming.length})
        </h3>
        {upcoming.length === 0 ? (
          <p className="text-sm text-[#5B727D]">No dates are closed.</p>
        ) : (
          <ul className="divide-y divide-[#EFE6D8]">
            {upcoming.map((c) => (
              <li key={c._id} className="flex items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <div className="text-sm font-semibold text-[#0D3B52]">
                    {formatShortDate(c.startDate)} to{" "}
                    {formatShortDate(addDays(c.endDate, -1))}
                    <span className="text-xs text-[#9E7334]">
                      {" "}
                      ({nightsBetween(c.startDate, c.endDate)}n)
                    </span>
                  </div>
                  <div className="text-xs text-[#5B727D] truncate">
                    {roomLabel(c.roomId)}
                    {c.reason ? ` · ${c.reason}` : ""}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => reopen(c)}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-[#DCCBB2] text-xs font-semibold text-[#0D3B52] hover:bg-[#F5EFE6] shrink-0"
                >
                  <Unlock className="w-3.5 h-3.5" />
                  Reopen
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
