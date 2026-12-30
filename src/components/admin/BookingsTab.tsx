"use client";

import { useState } from "react";
import {
  Plus,
  CheckCircle2,
  XCircle,
  Trash2,
  CalendarCheck,
  Pencil,
  X,
} from "lucide-react";
import { Booking } from "./AdminTypes";
import {
  createManualBookingAction,
  updateBookingAction,
  updateBookingStatusAction,
  deleteBookingAction,
} from "@/app/actions/admin";
import { nightsBetween } from "@/lib/dates";

interface BookingsTabProps {
  bookings: Booking[];
  onRefresh: () => void;
  flash: (msg: string) => void;
}

const ROOM_OPTIONS = [
  { id: "two-bedroom-full-apartment", label: "Full Apartment" },
  { id: "superior-king-room-1", label: "Superior King Room 1" },
  { id: "superior-king-room-2", label: "Superior King Room 2" },
];

export default function BookingsTab({
  bookings,
  onRefresh,
  flash,
}: BookingsTabProps) {
  const [roomId, setRoomId] = useState("two-bedroom-full-apartment");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guestName, setGuestName] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [guests, setGuests] = useState(2);

  // Edit booking modal state
  const [editing, setEditing] = useState<{
    id: string;
    roomId: string;
    checkIn: string;
    checkOut: string;
    guestName: string;
    guestPhone: string;
    guests: number;
    specialNotes: string;
  } | null>(null);
  const [savingEdit, setSavingEdit] = useState(false);

  const confirmedCount = bookings.filter((b) => b.status === "confirmed").length;
  const pendingCount = bookings.filter((b) => b.status === "pending").length;

  const handleManualBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = await createManualBookingAction({
      roomId,
      checkIn,
      checkOut,
      guestName,
      guestPhone,
      guests,
    });
    if (!data.ok) {
      flash(`Error: ${data.error}`);
      return;
    }
    flash("Manual booking added!");
    setGuestName("");
    setGuestPhone("");
    onRefresh();
  };

  const openEdit = (b: Booking) => {
    setEditing({
      id: b._id,
      roomId: b.roomId,
      checkIn: b.checkIn,
      checkOut: b.checkOut,
      guestName: b.guestName,
      guestPhone: b.guestPhone || "",
      guests: b.guests || 1,
      specialNotes: b.specialNotes || "",
    });
  };

  const handleSaveEdit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setSavingEdit(true);
    try {
      const res = await updateBookingAction({
        id: editing.id,
        roomId: editing.roomId,
        checkIn: editing.checkIn,
        checkOut: editing.checkOut,
        guestName: editing.guestName,
        guestPhone: editing.guestPhone,
        guests: editing.guests,
        specialNotes: editing.specialNotes,
      });
      if (!res.ok) {
        flash(`Error: ${res.error}`);
        return;
      }
      flash("Booking updated!");
      setEditing(null);
      onRefresh();
    } finally {
      setSavingEdit(false);
    }
  };

  const updateStatus = async (id: string, status: "confirmed" | "cancelled") => {
    const label = status === "confirmed" ? "confirm/approve" : "cancel";
    if (!window.confirm(`Are you sure you want to ${label} this booking?`)) return;
    const res = await updateBookingStatusAction(id, status);
    flash(res.ok ? `Booking ${status}!` : `Error: ${res.error}`);
    onRefresh();
  };

  const deleteBooking = async (id: string) => {
    if (!window.confirm("Are you sure you want to permanently delete this booking?")) {
      return;
    }
    await deleteBookingAction(id);
    flash("Booking deleted!");
    onRefresh();
  };

  const editNights =
    editing && editing.checkIn && editing.checkOut && editing.checkOut > editing.checkIn
      ? nightsBetween(editing.checkIn, editing.checkOut)
      : 0;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-[#E5D7C3] rounded-2xl p-5 shadow-xs">
          <div className="text-xs uppercase tracking-wider text-[#9E7334] font-semibold">
            Total Bookings
          </div>
          <div className="text-3xl font-bold text-[#0D3B52] mt-1">
            {bookings.length}
          </div>
        </div>
        <div className="bg-white border border-[#E5D7C3] rounded-2xl p-5 shadow-xs">
          <div className="text-xs uppercase tracking-wider text-emerald-700 font-semibold">
            Confirmed
          </div>
          <div className="text-3xl font-bold text-emerald-700 mt-1">
            {confirmedCount}
          </div>
        </div>
        <div className="bg-white border border-[#E5D7C3] rounded-2xl p-5 shadow-xs">
          <div className="text-xs uppercase tracking-wider text-amber-700 font-semibold">
            Pending Review
          </div>
          <div className="text-3xl font-bold text-amber-700 mt-1">
            {pendingCount}
          </div>
        </div>
      </div>

      <form
        onSubmit={handleManualBooking}
        className="bg-white border border-[#E5D7C3] rounded-2xl p-6 shadow-xs space-y-4"
      >
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#F5EFE6] text-[#9E7334] flex items-center justify-center">
            <Plus className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-serif-display text-xl font-semibold text-[#0D3B52]">
              Add Manual Booking
            </h2>
            <p className="text-xs text-[#5B727D]">
              Automatically blocks overlapping room/apartment dates.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
          <select
            value={roomId}
            onChange={(e) => setRoomId(e.target.value)}
            className="px-3 py-2.5 rounded-xl border border-[#DCCBB2] bg-[#FAF6F0] text-sm focus:outline-none focus:border-[#0D3B52]"
          >
            {ROOM_OPTIONS.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
          <input
            type="date"
            required
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className="px-3 py-2.5 rounded-xl border border-[#DCCBB2] bg-[#FAF6F0] text-sm focus:outline-none focus:border-[#0D3B52]"
          />
          <input
            type="date"
            required
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className="px-3 py-2.5 rounded-xl border border-[#DCCBB2] bg-[#FAF6F0] text-sm focus:outline-none focus:border-[#0D3B52]"
          />
          <input
            type="text"
            required
            placeholder="Guest Name"
            value={guestName}
            onChange={(e) => setGuestName(e.target.value)}
            className="px-3 py-2.5 rounded-xl border border-[#DCCBB2] bg-[#FAF6F0] text-sm focus:outline-none focus:border-[#0D3B52]"
          />
          <input
            type="text"
            placeholder="Phone / WhatsApp"
            value={guestPhone}
            onChange={(e) => setGuestPhone(e.target.value)}
            className="px-3 py-2.5 rounded-xl border border-[#DCCBB2] bg-[#FAF6F0] text-sm focus:outline-none focus:border-[#0D3B52]"
          />
          <input
            type="number"
            min={1}
            max={6}
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
            className="px-3 py-2.5 rounded-xl border border-[#DCCBB2] bg-[#FAF6F0] text-sm focus:outline-none focus:border-[#0D3B52]"
          />
        </div>
        <button
          type="submit"
          className="px-5 py-2.5 rounded-xl bg-[#0D3B52] hover:bg-[#156173] text-white font-semibold text-sm transition-colors"
        >
          Save Booking
        </button>
      </form>

      <div className="bg-white border border-[#E5D7C3] rounded-2xl shadow-xs overflow-hidden">
        <div className="px-6 py-4 border-b border-[#EDE3D4] flex items-center gap-2">
          <CalendarCheck className="w-4 h-4 text-[#9E7334]" />
          <h3 className="font-semibold text-sm text-[#0D3B52]">All Reservations</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#FAF6F0] text-[#4B6875] text-xs uppercase tracking-wider">
              <tr>
                <th className="p-4">Guest</th>
                <th className="p-4">Room</th>
                <th className="p-4">Dates</th>
                <th className="p-4">Source</th>
                <th className="p-4">Status</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EFE6D8]">
              {bookings.map((b) => (
                <tr key={b._id} className="hover:bg-[#FAF6F0]/70 transition-colors">
                  <td className="p-4">
                    <div className="font-semibold text-[#0D3B52]">{b.guestName}</div>
                    <div className="text-xs text-[#5B727D]">{b.guestPhone}</div>
                  </td>
                  <td className="p-4 text-[#2A4A58]">{b.roomName}</td>
                  <td className="p-4 text-[#2A4A58]">
                    {b.checkIn} → {b.checkOut}{" "}
                    <span className="text-xs text-[#9E7334] font-semibold">
                      ({b.nights}n)
                    </span>
                  </td>
                  <td className="p-4 uppercase text-xs font-semibold text-[#5B727D]">
                    {b.source}
                  </td>
                  <td className="p-4">
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                        b.status === "confirmed"
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : b.status === "cancelled"
                          ? "bg-red-50 text-red-700 border border-red-200"
                          : "bg-amber-50 text-amber-700 border border-amber-200"
                      }`}
                    >
                      {b.status}
                    </span>
                  </td>
                  <td className="p-4 flex items-center gap-2">
                    <button
                      onClick={() => openEdit(b)}
                      title="Edit / Extend dates"
                      className="p-1.5 rounded-lg bg-sky-50 text-sky-700 hover:bg-sky-100 border border-sky-200"
                    >
                      <Pencil className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => updateStatus(b._id, "confirmed")}
                      title="Confirm"
                      className="p-1.5 rounded-lg bg-emerald-50 text-emerald-700 hover:bg-emerald-100 border border-emerald-200"
                    >
                      <CheckCircle2 className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => updateStatus(b._id, "cancelled")}
                      title="Cancel"
                      className="p-1.5 rounded-lg bg-amber-50 text-amber-700 hover:bg-amber-100 border border-amber-200"
                    >
                      <XCircle className="w-4 h-4" />
                    </button>
                    <button
                      onClick={() => deleteBooking(b._id)}
                      title="Delete"
                      className="p-1.5 rounded-lg bg-red-50 text-red-700 hover:bg-red-100 border border-red-200"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
              {bookings.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-8 text-center text-[#5B727D]">
                    No bookings yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Edit Booking Modal */}
      {editing && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => !savingEdit && setEditing(null)}
        >
          <form
            onSubmit={handleSaveEdit}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-white border border-[#E5D7C3] rounded-2xl p-6 shadow-xl space-y-4"
          >
            <div className="flex items-center justify-between border-b border-[#EDE3D4] pb-3">
              <div>
                <h3 className="font-serif-display text-xl font-semibold text-[#0D3B52]">
                  Edit Booking
                </h3>
                <p className="text-xs text-[#5B727D]">
                  Extend dates or update guest details without deleting the booking.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setEditing(null)}
                disabled={savingEdit}
                className="p-1.5 rounded-lg text-[#5B727D] hover:bg-[#FAF6F0]"
                aria-label="Close edit modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#4B6875] mb-1">
                  Room / Option
                </label>
                <select
                  value={editing.roomId}
                  onChange={(e) => setEditing({ ...editing, roomId: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl border border-[#DCCBB2] bg-[#FAF6F0] text-sm focus:outline-none focus:border-[#0D3B52]"
                >
                  {ROOM_OPTIONS.map((opt) => (
                    <option key={opt.id} value={opt.id}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4B6875] mb-1">
                  Check-In Date
                </label>
                <input
                  type="date"
                  required
                  value={editing.checkIn}
                  onChange={(e) => setEditing({ ...editing, checkIn: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl border border-[#DCCBB2] bg-[#FAF6F0] text-sm focus:outline-none focus:border-[#0D3B52]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4B6875] mb-1">
                  Check-Out Date{" "}
                  {editNights > 0 && (
                    <span className="text-[#9E7334]">({editNights}n)</span>
                  )}
                </label>
                <input
                  type="date"
                  required
                  value={editing.checkOut}
                  onChange={(e) => setEditing({ ...editing, checkOut: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl border border-[#DCCBB2] bg-[#FAF6F0] text-sm focus:outline-none focus:border-[#0D3B52]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4B6875] mb-1">
                  Guest Name
                </label>
                <input
                  type="text"
                  required
                  value={editing.guestName}
                  onChange={(e) => setEditing({ ...editing, guestName: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl border border-[#DCCBB2] bg-[#FAF6F0] text-sm focus:outline-none focus:border-[#0D3B52]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4B6875] mb-1">
                  Phone / WhatsApp
                </label>
                <input
                  type="text"
                  value={editing.guestPhone}
                  onChange={(e) => setEditing({ ...editing, guestPhone: e.target.value })}
                  className="w-full px-3 py-2.5 rounded-xl border border-[#DCCBB2] bg-[#FAF6F0] text-sm focus:outline-none focus:border-[#0D3B52]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#4B6875] mb-1">
                  Guests
                </label>
                <input
                  type="number"
                  min={1}
                  max={6}
                  value={editing.guests}
                  onChange={(e) =>
                    setEditing({ ...editing, guests: Number(e.target.value) })
                  }
                  className="w-full px-3 py-2.5 rounded-xl border border-[#DCCBB2] bg-[#FAF6F0] text-sm focus:outline-none focus:border-[#0D3B52]"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-xs font-semibold text-[#4B6875] mb-1">
                  Notes (Optional)
                </label>
                <textarea
                  rows={2}
                  value={editing.specialNotes}
                  onChange={(e) =>
                    setEditing({ ...editing, specialNotes: e.target.value })
                  }
                  className="w-full px-3 py-2 rounded-xl border border-[#DCCBB2] bg-[#FAF6F0] text-sm focus:outline-none focus:border-[#0D3B52]"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2 border-t border-[#EDE3D4]">
              <button
                type="button"
                onClick={() => setEditing(null)}
                disabled={savingEdit}
                className="px-4 py-2 rounded-xl border border-[#DCCBB2] text-[#4B6875] text-sm font-semibold hover:bg-[#FAF6F0]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={savingEdit}
                className="px-5 py-2 rounded-xl bg-[#0D3B52] hover:bg-[#156173] disabled:opacity-60 text-white text-sm font-semibold transition-colors"
              >
                {savingEdit ? "Saving..." : "Save Changes"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
