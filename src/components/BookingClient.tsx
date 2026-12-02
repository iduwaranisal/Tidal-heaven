"use client";

import { useState, useMemo, useEffect, useCallback, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  BedDouble,
  Users,
  CheckCircle2,
  MessageCircle,
  ArrowLeft,
  Laptop,
  Clock,
  ShieldCheck,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  ROOMS,
  PROPERTY_INFO,
  LONG_STAY_DISCOUNTS,
  USD_TO_LKR_RATE,
  RoomOption,
} from "@/data/property";
import {
  getSiteDataAction,
  getBlockedDatesAction,
  createDirectBookingAction,
} from "@/app/actions/public";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

function toDateKey(d: Date): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

function formatReadableDate(dateStr: string): string {
  if (!dateStr) return "Select date";
  const [y, m, d] = dateStr.split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

function SingleCalendar({
  title,
  subtitle,
  selectedDate,
  minDate,
  maxDate,
  blockedSet,
  onSelect,
  accentColor = "ocean",
}: {
  title: string;
  subtitle: string;
  selectedDate: string;
  minDate: string;
  maxDate?: string;
  blockedSet?: Set<string>;
  onSelect: (date: string) => void;
  accentColor?: "ocean" | "sand";
}) {
  const initialDate = useMemo(() => {
    if (selectedDate) {
      const [y, m] = selectedDate.split("-").map(Number);
      return new Date(y, m - 1, 1);
    }
    const now = new Date();
    return new Date(now.getFullYear(), now.getMonth(), 1);
  }, [selectedDate]);

  const [viewMonth, setViewMonth] = useState<Date>(initialDate);

  const year = viewMonth.getFullYear();
  const month = viewMonth.getMonth();
  const firstDayOfWeek = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells: (number | null)[] = [];
  for (let i = 0; i < firstDayOfWeek; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  const selectedBg =
    accentColor === "sand"
      ? "bg-[#B69156] text-white shadow-sm"
      : "bg-[#0D3B52] text-white shadow-sm";

  return (
    <div className="bg-[#F8EFE0] rounded-2xl border border-[#D6BE99] p-5 sm:p-6 shadow-xs">
      <div className="flex items-center justify-between mb-4">
        <div>
          <span className="text-[11px] uppercase tracking-widest font-semibold text-[#B69156]">
            {subtitle}
          </span>
          <h3 className="font-serif-display text-2xl font-semibold text-[#0D3B52]">
            {title}
          </h3>
        </div>
        <div className="px-3 py-1.5 rounded-lg bg-[#F2E5D0] border border-[#D6BE99] text-xs font-semibold text-[#0D3B52]">
          {selectedDate ? formatReadableDate(selectedDate) : "Not selected"}
        </div>
      </div>

      {/* Month Navigator */}
      <div className="flex items-center justify-between py-2 px-1 mb-3 border-b border-[#E2CEAD]">
        <button
          type="button"
          onClick={() => setViewMonth(new Date(year, month - 1, 1))}
          className="p-1.5 rounded-lg hover:bg-[#E9D7BC] text-[#0D3B52]"
          aria-label="Previous month"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <span className="font-semibold text-sm text-[#0D3B52]">
          {MONTHS[month]} {year}
        </span>
        <button
          type="button"
          onClick={() => setViewMonth(new Date(year, month + 1, 1))}
          className="p-1.5 rounded-lg hover:bg-[#E9D7BC] text-[#0D3B52]"
          aria-label="Next month"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Weekday Headers */}
      <div className="grid grid-cols-7 gap-1 text-center mb-2">
        {WEEKDAYS.map((wd) => (
          <span
            key={wd}
            className="text-[11px] font-semibold uppercase text-[#6B7E86] py-1"
          >
            {wd}
          </span>
        ))}
      </div>

      {/* Days Grid */}
      <div className="grid grid-cols-7 gap-1">
        {cells.map((day, i) => {
          if (day === null) {
            return <div key={`empty-${i}`} className="h-10" />;
          }
          const dateKey = `${year}-${String(month + 1).padStart(2, "0")}-${String(
            day
          ).padStart(2, "0")}`;
          const isBlocked = blockedSet?.has(dateKey) ?? false;
          const isPastOrOut = dateKey < minDate || (maxDate ? dateKey > maxDate : false);
          const isDisabled = isBlocked || isPastOrOut;
          const isSelected = dateKey === selectedDate;

          return (
            <button
              key={dateKey}
              type="button"
              disabled={isDisabled}
              onClick={() => onSelect(dateKey)}
              title={isBlocked ? "Booked / Unavailable" : undefined}
              className={`h-10 rounded-lg text-sm font-medium transition-all ${
                isBlocked
                  ? "bg-red-100 text-red-600 border border-red-300 line-through cursor-not-allowed"
                  : isSelected
                  ? selectedBg
                  : isDisabled
                  ? "text-gray-300 cursor-not-allowed"
                  : "text-[#0D3B52] hover:bg-[#E9D7BC]"
              }`}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function MobileRangeCalendar({
  checkIn,
  checkOut,
  minDate,
  blockedSet,
  onSelectRange,
}: {
  checkIn: string;
  checkOut: string;
  minDate: string;
  blockedSet: Set<string>;
  onSelectRange: (newCheckIn: string, newCheckOut?: string) => void;
}) {
  const initialDate = checkIn ? new Date(`${checkIn}T00:00:00`) : new Date();
  const [viewYear, setViewYear] = useState(initialDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(initialDate.getMonth());
  const [pickingCheckOut, setPickingCheckOut] = useState(false);

  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const firstDayOfWeek = new Date(viewYear, viewMonth, 1).getDay();

  const handleDayClick = (dateStr: string) => {
    if (blockedSet.has(dateStr)) return;
    if (!pickingCheckOut || dateStr <= checkIn) {
      onSelectRange(dateStr);
      setPickingCheckOut(true);
    } else {
      // Prevent jumping over any blocked date
      const hasBlockedBetween = Array.from(blockedSet).some(
        (b) => b > checkIn && b < dateStr
      );
      if (hasBlockedBetween) {
        onSelectRange(dateStr);
        setPickingCheckOut(true);
        return;
      }
      onSelectRange(checkIn, dateStr);
      setPickingCheckOut(false);
    }
  };

  return (
    <div className="bg-[#F8EFE0] rounded-2xl border border-[#D6BE99] p-4 shadow-xs">
      <div className="flex items-center justify-between mb-3">
        <div>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#9E7334]">
            {pickingCheckOut ? "Step 2: Tap Check-Out Date" : "Step 1: Tap Check-In Date"}
          </span>
          <h3 className="font-serif-display text-xl font-semibold text-[#0D3B52]">
            {MONTHS[viewMonth]} {viewYear}
          </h3>
        </div>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => {
              if (viewMonth === 0) {
                setViewMonth(11);
                setViewYear((y) => y - 1);
              } else {
                setViewMonth((m) => m - 1);
              }
            }}
            className="p-2 rounded-lg hover:bg-[#EFE2CC] text-[#0D3B52]"
            aria-label="Previous month"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => {
              if (viewMonth === 11) {
                setViewMonth(0);
                setViewYear((y) => y + 1);
              } else {
                setViewMonth((m) => m + 1);
              }
            }}
            className="p-2 rounded-lg hover:bg-[#EFE2CC] text-[#0D3B52]"
            aria-label="Next month"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-semibold text-[#4B6875] mb-1.5">
        {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map((d) => (
          <div key={d} className="py-1">
            {d}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: firstDayOfWeek }).map((_, i) => (
          <div key={`empty-${i}`} />
        ))}
        {Array.from({ length: daysInMonth }).map((_, idx) => {
          const day = idx + 1;
          const dateStr = `${viewYear}-${String(viewMonth + 1).padStart(2, "0")}-${String(
            day
          ).padStart(2, "0")}`;
          const isBlocked = blockedSet.has(dateStr);
          const isDisabled = isBlocked || dateStr < minDate;
          const isCheckIn = dateStr === checkIn;
          const isCheckOut = dateStr === checkOut;
          const isInRange = checkIn && checkOut && dateStr > checkIn && dateStr < checkOut;

          return (
            <button
              key={dateStr}
              type="button"
              disabled={isDisabled}
              onClick={() => handleDayClick(dateStr)}
              title={isBlocked ? "Booked / Unavailable" : undefined}
              className={`h-9 rounded-lg text-xs font-medium transition-colors ${
                isBlocked
                  ? "bg-red-100 text-red-600 border border-red-300 line-through cursor-not-allowed"
                  : isDisabled
                  ? "text-[#4B6875]/35 cursor-not-allowed"
                  : isCheckIn
                  ? "bg-[#0D3B52] text-white font-bold shadow-xs"
                  : isCheckOut
                  ? "bg-[#B69156] text-white font-bold shadow-xs"
                  : isInRange
                  ? "bg-[#DFC89F]/55 text-[#0D3B52] font-semibold"
                  : "hover:bg-[#EFE2CC] text-[#0D3B52]"
              }`}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}

function BookingContent({
  initialData,
  initialBlockedByRoom,
}: {
  initialData: Awaited<ReturnType<typeof getSiteDataAction>>;
  initialBlockedByRoom: Record<string, string[]>;
}) {
  const searchParams = useSearchParams();
  const initialRoomParam = searchParams.get("room");
  const defaultRoomId =
    ROOMS.find((r) => r.id === initialRoomParam)?.id ?? ROOMS[0].id;

  const today = useMemo(() => new Date(), []);
  const todayStr = useMemo(() => toDateKey(today), [today]);

  const defaultCheckIn = useMemo(() => {
    const d = new Date(today);
    d.setDate(d.getDate() + 2);
    return toDateKey(d);
  }, [today]);

  const defaultCheckOut = useMemo(() => {
    const d = new Date(today);
    d.setDate(d.getDate() + 5);
    return toDateKey(d);
  }, [today]);

  const [selectedRoomId, setSelectedRoomId] = useState(defaultRoomId);
  const [checkIn, setCheckIn] = useState(defaultCheckIn);
  const [checkOut, setCheckOut] = useState(defaultCheckOut);
  const [guests, setGuests] = useState(2);
  const [guestName, setGuestName] = useState("");
  const [guestPhone, setGuestPhone] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [monitorRequested, setMonitorRequested] = useState(false);
  const [laptopRentalRequested, setLaptopRentalRequested] = useState(false);
  const [specialNotes, setSpecialNotes] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [bookingError, setBookingError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [rooms] = useState<RoomOption[]>(
    Array.isArray(initialData?.rooms) && initialData.rooms.length > 0
      ? initialData.rooms
      : ROOMS
  );
  const [usdToLkrRate] = useState(
    initialData?.settings?.usdToLkrRate || USD_TO_LKR_RATE
  );
  const [discounts] = useState(
    initialData?.settings?.longStayDiscounts || LONG_STAY_DISCOUNTS
  );

  const formatLkr = useCallback(
    (usd: number) => `LKR ${Math.round(usd * usdToLkrRate).toLocaleString("en-US")}`,
    [usdToLkrRate]
  );

  const getLongStayDiscount = useCallback(
    (n: number) => {
      const sorted = [...discounts].sort((a, b) => b.minNights - a.minNights);
      return sorted.find((tier) => n >= tier.minNights) ?? null;
    },
    [discounts]
  );

  const selectedRoom =
    rooms.find((r) => r.id === selectedRoomId) ?? rooms[0];

  const [blockedByRoom, setBlockedByRoom] = useState<Record<string, string[]>>(
    initialBlockedByRoom
  );

  const blockedDates = useMemo(
    () => blockedByRoom[selectedRoomId] || [],
    [blockedByRoom, selectedRoomId]
  );

  useEffect(() => {
    let active = true;
    getBlockedDatesAction(selectedRoomId)
      .then((dates) => {
        if (active && Array.isArray(dates)) {
          setBlockedByRoom((prev) => ({ ...prev, [selectedRoomId]: dates }));
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [selectedRoomId]);

  const blockedSet = useMemo(() => new Set(blockedDates), [blockedDates]);

  const maxCheckOut = useMemo(() => {
    const nextBlocked = blockedDates.find((d) => d > checkIn);
    return nextBlocked;
  }, [blockedDates, checkIn]);

  const minCheckOut = useMemo(() => {
    if (!checkIn) return todayStr;
    const [y, m, d] = checkIn.split("-").map(Number);
    const nextDay = new Date(y, m - 1, d + 1);
    return toDateKey(nextDay);
  }, [checkIn, todayStr]);

  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    const [y1, m1, d1] = checkIn.split("-").map(Number);
    const [y2, m2, d2] = checkOut.split("-").map(Number);
    const diff =
      new Date(y2, m2 - 1, d2).getTime() - new Date(y1, m1 - 1, d1).getTime();
    return Math.max(0, Math.round(diff / (1000 * 60 * 60 * 24)));
  }, [checkIn, checkOut]);

  const handleCheckInChange = (newCheckIn: string) => {
    setCheckIn(newCheckIn);
    if (checkOut <= newCheckIn) {
      const [y, m, d] = newCheckIn.split("-").map(Number);
      const next = new Date(y, m - 1, d + 1);
      setCheckOut(toDateKey(next));
    }
  };

  const handleRoomSelect = (roomId: string) => {
    setSelectedRoomId(roomId);
    const room = ROOMS.find((r) => r.id === roomId);
    if (room && guests > room.maxGuests) {
      setGuests(room.maxGuests);
    }
  };

  const whatsappMessage = useMemo(() => {
    const addons = [
      monitorRequested ? "Workspace Monitor Setup" : null,
      laptopRentalRequested ? "Laptop Rental (fee + deposit)" : null,
    ]
      .filter(Boolean)
      .join(", ");

    return [
      `Hello ${PROPERTY_INFO.hostName}! I would like to book *Tidal Heaven @ Mount Lavinia*:`,
      `• Option: ${selectedRoom.name} ($${selectedRoom.priceUsd} USD/night)`,
      `• Check-In: ${formatReadableDate(checkIn)}`,
      `• Check-Out: ${formatReadableDate(checkOut)} (${nights} night${
        nights === 1 ? "" : "s"
      })`,
      nights > 0
        ? (() => {
            const base = selectedRoom.priceUsd * nights;
            const discount = getLongStayDiscount(nights);
            const finalUsd = discount
              ? Math.round(base * (1 - discount.percent / 100))
              : base;
            return discount
              ? `• Estimated Total: $${finalUsd} USD (${formatLkr(finalUsd)}) — includes ${discount.percent}% ${discount.label} discount`
              : `• Estimated Total: $${finalUsd} USD (${formatLkr(finalUsd)})`;
          })()
        : null,
      `• Guests: ${guests}`,
      guestName ? `• Name: ${guestName}` : null,
      guestPhone ? `• Phone/WhatsApp: ${guestPhone}` : null,
      guestEmail ? `• Email: ${guestEmail}` : null,
      addons ? `• Workspace Add-ons: ${addons}` : null,
      specialNotes ? `• Notes: ${specialNotes}` : null,
    ]
      .filter(Boolean)
      .join("\n");
  }, [
    selectedRoom.name,
    selectedRoom.priceUsd,
    checkIn,
    checkOut,
    nights,
    guests,
    guestName,
    guestPhone,
    guestEmail,
    monitorRequested,
    laptopRentalRequested,
    specialNotes,
    formatLkr,
    getLongStayDiscount,
  ]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBookingError("");
    setSubmitting(true);
    try {
      const data = await createDirectBookingAction({
        roomId: selectedRoom.id,
        checkIn,
        checkOut,
        guests,
        guestName,
        guestPhone,
        guestEmail,
        monitorRequested,
        laptopRentalRequested,
        specialNotes,
      });
      if (!data.ok) {
        setBookingError(data.error || "Unable to complete booking.");
        return;
      }
      setSubmitted(true);
    } catch {
      setBookingError("Network error. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-[#156173] hover:text-[#0D3B52]"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Tidal Heaven Home
        </Link>
        <h1 className="font-serif-display text-3xl sm:text-5xl font-semibold text-[#0D3B52] mt-3">
          Book Your Stay
        </h1>
        <p className="text-[#566970] mt-2 max-w-xl text-sm sm:text-base">
          Choose your room or full apartment, pick your Check In and Check Out
          dates on the two calendars below and send your request to{" "}
          {PROPERTY_INFO.hostName}.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* LEFT COLUMN: Suite + Dual Calendars + Guest Details */}
        <div className="lg:col-span-8 space-y-8">
          {/* Step 1: Select Room */}
          <div className="space-y-4">
            <h2 className="font-serif-display text-2xl font-semibold text-[#0D3B52] flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-[#0D3B52] text-white text-xs font-sans flex items-center justify-center">
                1
              </span>
              Choose Your Stay Option
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {rooms.map((room) => {
                const active = room.id === selectedRoomId;
                return (
                  <button
                    key={room.id}
                    type="button"
                    onClick={() => handleRoomSelect(room.id)}
                    className={`text-left rounded-2xl overflow-hidden border-2 transition-all bg-[#F8EFE0] flex flex-col ${
                      active
                        ? "border-[#0D3B52] shadow-md ring-2 ring-[#0D3B52]/10"
                        : "border-[#D6BE99] hover:border-[#B69156]"
                    }`}
                  >
                    <div className="relative h-36 w-full">
                      <Image
                        src={room.image}
                        alt={room.name}
                        fill
                        className="object-cover"
                      />
                      <span className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full bg-[#B69156] text-white text-xs font-bold shadow-sm">
                        ${room.priceUsd} / night
                      </span>
                    </div>
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-serif-display text-xl font-semibold text-[#0D3B52] leading-snug">
                            {room.name}
                          </h3>
                          {active && (
                            <CheckCircle2 className="w-5 h-5 text-[#B69156] shrink-0" />
                          )}
                        </div>
                        <p className="text-[11px] uppercase tracking-wider font-semibold text-[#B69156] mt-1">
                          {room.accessLabel}
                        </p>
                      </div>
                      <div className="mt-3 space-y-1 text-xs text-[#566970]">
                        <div className="flex items-center gap-1.5">
                          <BedDouble className="w-3.5 h-3.5 text-[#B69156] shrink-0" />
                          <span>
                            {room.id === "two-bedroom-full-apartment"
                              ? "2 Super King Beds"
                              : "1 Super King Bed"}
                          </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Users className="w-3.5 h-3.5 text-[#B69156] shrink-0" />
                          <span>Max {room.maxGuests} Guests</span>
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Two Calendars (Check-In & Check-Out) */}
          <div className="space-y-4">
            <h2 className="font-serif-display text-2xl font-semibold text-[#0D3B52] flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-[#0D3B52] text-white text-xs font-sans flex items-center justify-center">
                2
              </span>
              Select Check-In &amp; Check-Out Dates
            </h2>

            {/* Mobile: Single Range Calendar */}
            <div className="md:hidden">
              <MobileRangeCalendar
                checkIn={checkIn}
                checkOut={checkOut}
                minDate={todayStr}
                blockedSet={blockedSet}
                onSelectRange={(newIn, newOut) => {
                  handleCheckInChange(newIn);
                  if (newOut) setCheckOut(newOut);
                }}
              />
            </div>

            {/* Desktop: Two Side-by-Side Calendars */}
            <div className="hidden md:grid md:grid-cols-2 gap-6">
              <SingleCalendar
                title="Check-In Date"
                subtitle="Arrival Calendar"
                selectedDate={checkIn}
                minDate={todayStr}
                blockedSet={blockedSet}
                onSelect={handleCheckInChange}
                accentColor="ocean"
              />
              <SingleCalendar
                title="Check-Out Date"
                subtitle="Departure Calendar (By 11:00 AM)"
                selectedDate={checkOut}
                minDate={minCheckOut}
                maxDate={maxCheckOut}
                blockedSet={blockedSet}
                onSelect={setCheckOut}
                accentColor="sand"
              />
            </div>

            <div className="flex flex-wrap items-center gap-4 text-xs text-[#4E4337]">
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded bg-red-100 border border-red-300 inline-block" />
                Booked / Unavailable (Red)
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded bg-[#0D3B52] inline-block" />
                Check-In
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-3.5 h-3.5 rounded bg-[#B69156] inline-block" />
                Check-Out
              </span>
            </div>
          </div>

          {/* Step 3: Guest Details & Workspace Options */}
          <div className="bg-[#F8EFE0] rounded-2xl border border-[#D6BE99] p-6 sm:p-8 space-y-5">
            <h2 className="font-serif-display text-2xl font-semibold text-[#0D3B52] flex items-center gap-2">
              <span className="w-7 h-7 rounded-full bg-[#0D3B52] text-white text-xs font-sans flex items-center justify-center">
                3
              </span>
              Guest Information &amp; Preferences
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4B6875] mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  placeholder="e.g., Kasun Perera"
                  className="w-full px-4 py-3 rounded-xl border border-[#D6BE99] bg-[#EFE2CC] text-sm focus:outline-none focus:border-[#0D3B52]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4B6875] mb-1.5">
                  WhatsApp / Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={guestPhone}
                  onChange={(e) => setGuestPhone(e.target.value)}
                  placeholder="+94 77 123 4567"
                  className="w-full px-4 py-3 rounded-xl border border-[#D6BE99] bg-[#EFE2CC] text-sm focus:outline-none focus:border-[#0D3B52]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4B6875] mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  placeholder="guest@example.com"
                  className="w-full px-4 py-3 rounded-xl border border-[#D6BE99] bg-[#EFE2CC] text-sm focus:outline-none focus:border-[#0D3B52]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#4B6875] mb-1.5">
                  Number of Guests (Max {selectedRoom.maxGuests})
                </label>
                <select
                  value={guests}
                  onChange={(e) => setGuests(Number(e.target.value))}
                  className="w-full px-4 py-3 rounded-xl border border-[#D6BE99] bg-[#EFE2CC] text-sm focus:outline-none focus:border-[#0D3B52]"
                >
                  {Array.from(
                    { length: selectedRoom.maxGuests },
                    (_, i) => i + 1
                  ).map((num) => (
                    <option key={num} value={num}>
                      {num} {num === 1 ? "Guest" : "Guests"}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Remote Work Add-ons */}
            <div className="pt-2 space-y-2.5">
              <span className="block text-xs font-semibold uppercase tracking-wider text-[#4B6875]">
                Remote Work Setup (Optional)
              </span>
              <label className="flex items-center gap-3 p-3.5 rounded-xl bg-[#EFE2CC] border border-[#D6BE99] cursor-pointer">
                <input
                  type="checkbox"
                  checked={monitorRequested}
                  onChange={(e) => setMonitorRequested(e.target.checked)}
                  className="w-4 h-4 accent-[#0D3B52]"
                />
                <Laptop className="w-4 h-4 text-[#156173]" />
                <span className="text-sm text-[#0D3B52]">
                  Request external monitor connection for laptop
                </span>
              </label>

              <label className="flex items-center gap-3 p-3.5 rounded-xl bg-[#EFE2CC] border border-[#D6BE99] cursor-pointer">
                <input
                  type="checkbox"
                  checked={laptopRentalRequested}
                  onChange={(e) => setLaptopRentalRequested(e.target.checked)}
                  className="w-4 h-4 accent-[#0D3B52]"
                />
                <Laptop className="w-4 h-4 text-[#B69156]" />
                <span className="text-sm text-[#0D3B52]">
                  Inquire about laptop rental (additional fee &amp; security
                  deposit applies)
                </span>
              </label>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#4B6875] mb-1.5">
                Arrival Time / Special Requests
              </label>
              <textarea
                rows={3}
                value={specialNotes}
                onChange={(e) => setSpecialNotes(e.target.value)}
                placeholder="Share your estimated arrival time, parking needs, or any questions..."
                className="w-full px-4 py-3 rounded-xl border border-[#D6BE99] bg-[#EFE2CC] text-sm focus:outline-none focus:border-[#0D3B52]"
              />
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Sticky Booking Summary */}
        <div className="lg:col-span-4">
          <div className="sticky top-28 bg-[#0D3B52] text-white rounded-3xl p-6 sm:p-7 shadow-xl space-y-6">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-[#DFC89F] font-semibold">
                Booking Summary
              </span>
              <h3 className="font-serif-display text-3xl font-semibold mt-1">
                {selectedRoom.name}
              </h3>
              <p className="text-xs text-white/75 mt-1">
                {PROPERTY_INFO.address}
              </p>
            </div>

            <div className="bg-white/10 rounded-2xl p-4 space-y-3 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-white/70 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#DFC89F]" />
                  Check-In
                </span>
                <span className="font-semibold">
                  {formatReadableDate(checkIn)}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white/70 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-[#DFC89F]" />
                  Check-Out
                </span>
                <span className="font-semibold">
                  {formatReadableDate(checkOut)}
                </span>
              </div>
              <div className="border-t border-white/15 pt-2.5 flex items-center justify-between">
                <span className="text-white/70">Rate</span>
                <div className="text-right">
                  <span className="font-semibold block">
                    ${selectedRoom.priceUsd} USD / night
                  </span>
                  <span className="text-xs text-[#DFC89F]">
                    {formatLkr(selectedRoom.priceUsd)} / night
                  </span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white/70">Duration</span>
                <span className="font-semibold text-[#DFC89F]">
                  {nights} {nights === 1 ? "Night" : "Nights"}
                </span>
              </div>
              {nights > 0 && (() => {
                const baseUsd = selectedRoom.priceUsd * nights;
                const discount = getLongStayDiscount(nights);
                const finalUsd = discount
                  ? Math.round(baseUsd * (1 - discount.percent / 100))
                  : baseUsd;
                return (
                  <>
                    {discount && (
                      <div className="flex items-center justify-between text-emerald-300 text-xs">
                        <span>{discount.label}</span>
                        <span className="font-semibold">-{discount.percent}% OFF</span>
                      </div>
                    )}
                    <div className="flex items-center justify-between">
                      <span className="text-white/70">Estimated Total</span>
                      <div className="text-right">
                        <span className="font-bold text-base text-[#DFC89F] block">
                          ${finalUsd} USD
                        </span>
                        <span className="text-xs text-white/80">
                          {formatLkr(finalUsd)}
                        </span>
                      </div>
                    </div>
                  </>
                );
              })()}
              <div className="flex items-center justify-between">
                <span className="text-white/70">Guests</span>
                <span className="font-semibold">
                  {guests} {guests === 1 ? "Guest" : "Guests"}
                </span>
              </div>
            </div>

            <div className="space-y-2 text-xs text-white/80">
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-[#DFC89F] shrink-0 mt-0.5" />
                <span>Check-out strictly by 11:00 AM (Key Box drop-off).</span>
              </div>
              <div className="flex items-start gap-2">
                <ShieldCheck className="w-4 h-4 text-[#DFC89F] shrink-0 mt-0.5" />
                <span>
                  Includes SLT Fiber 5G, free on-site parking &amp; starter
                  toiletries. Bath towels are not provided.
                </span>
              </div>
            </div>

            {bookingError && (
              <div className="p-3 rounded-xl bg-red-500/20 border border-red-300/40 text-xs text-red-100">
                {bookingError}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full py-3.5 px-6 rounded-xl bg-[#B69156] hover:bg-[#a37f46] disabled:opacity-60 text-white font-semibold text-sm transition-colors shadow-lg"
            >
              {submitting ? "Checking Availability..." : "Confirm Booking Request"}
            </button>

            <a
              href={`https://wa.me/${PROPERTY_INFO.phones[0].raw}?text=${encodeURIComponent(
                whatsappMessage
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 rounded-xl bg-[#156173] hover:bg-[#1b798f] text-white font-semibold text-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-[#DFC89F]" />
              Send via WhatsApp to {PROPERTY_INFO.hostName}
            </a>

            {submitted && (
              <div className="p-4 rounded-2xl bg-emerald-500/20 border border-emerald-300/40 text-xs leading-relaxed space-y-2">
                <p className="font-semibold text-emerald-200 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" />
                  Booking Request Prepared!
                </p>
                <p className="text-white/90">
                  Thank you{guestName ? `, ${guestName}` : ""}! Click{" "}
                  <strong>Send via WhatsApp to {PROPERTY_INFO.hostName}</strong>{" "}
                  above for instant confirmation, or call{" "}
                  <strong>+94 77 944 9555 / +94 77 369 9555</strong>.
                </p>
              </div>
            )}
          </div>
        </div>
      </form>
    </div>
  );
}

export default function BookingClient({
  initialData,
  initialBlockedByRoom,
}: {
  initialData: Awaited<ReturnType<typeof getSiteDataAction>>;
  initialBlockedByRoom: Record<string, string[]>;
}) {
  return (
    <div className="min-h-screen flex flex-col bg-[#F2E5D0]">
      <Navbar initialLogo={initialData?.settings?.logoImage} />
      <main className="flex-1">
        <Suspense
          fallback={
            <div className="max-w-7xl mx-auto px-4 py-20 text-center text-[#0D3B52]">
              Loading booking calendars...
            </div>
          }
        >
          <BookingContent
            initialData={initialData}
            initialBlockedByRoom={initialBlockedByRoom}
          />
        </Suspense>
      </main>
      <Footer
        initialLogo={initialData?.settings?.logoImage}
        initialInfo={initialData?.settings?.propertyInfo}
      />
    </div>
  );
}
