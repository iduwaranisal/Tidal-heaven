"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  Calendar,
  RefreshCw,
  Image as ImageIcon,
  Settings,
  MapPin,
  LogOut,
  ArrowLeft,
  ShieldCheck,
  FileText,
  CalendarOff,
} from "lucide-react";
import {
  AdminTab,
  Booking,
  Room,
  SiteSettings,
  GalleryItem,
  DestinationItem,
  ReviewItem,
  Closure,
} from "@/components/admin/AdminTypes";
import BookingsTab from "@/components/admin/BookingsTab";
import AvailabilityTab from "@/components/admin/AvailabilityTab";
import IcalSyncTab from "@/components/admin/IcalSyncTab";
import RoomsPricingTab from "@/components/admin/RoomsPricingTab";
import ImagesGalleryTab from "@/components/admin/ImagesGalleryTab";
import PlacesReviewsTab from "@/components/admin/PlacesReviewsTab";
import SiteContentTab from "@/components/admin/SiteContentTab";
import {
  checkAdminAuthAction,
  loginAdminAction,
  logoutAdminAction,
  getAdminDashboardDataAction,
  saveSettingsAction,
} from "@/app/actions/admin";

export default function AdminPage() {
  const [authed, setAuthed] = useState<boolean | null>(null);
  const [password, setPassword] = useState("");
  const [authError, setAuthError] = useState("");
  const [tab, setTab] = useState<AdminTab>("bookings");
  const [toast, setToast] = useState("");

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [rooms, setRooms] = useState<Room[]>([]);
  const [settings, setSettings] = useState<SiteSettings | null>(null);
  const [gallery, setGallery] = useState<GalleryItem[]>([]);
  const [destinations, setDestinations] = useState<DestinationItem[]>([]);
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [closures, setClosures] = useState<Closure[]>([]);

  const flash = (msg: string) => {
    setToast(msg);
    setTimeout(() => setToast(""), 4000);
  };

  const loadAll = useCallback(async () => {
    try {
      const data = await getAdminDashboardDataAction();
      setBookings(data.bookings || []);
      setRooms(data.rooms || []);
      setSettings(data.settings || null);
      setGallery(data.gallery || []);
      setDestinations(data.destinations || []);
      setReviews(data.reviews || []);
      setClosures(data.blocks || []);
    } catch {
      flash("Error: Failed to load dashboard data");
    }
  }, []);

  useEffect(() => {
    checkAdminAuthAction().then((ok) => {
      setAuthed(ok);
      if (ok) loadAll();
    });
  }, [loadAll]);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError("");
    const res = await loginAdminAction(password);
    if (res.ok) {
      setAuthed(true);
      loadAll();
    } else {
      setAuthError(res.error || "Invalid admin password");
    }
  };

  const handleLogout = async () => {
    await logoutAdminAction();
    setAuthed(false);
  };

  const saveSettings = async () => {
    if (!settings) return;
    try {
      await saveSettingsAction(settings as unknown as Record<string, unknown>);
      flash("Settings saved!");
    } catch {
      flash("Error: Failed to save settings");
    }
  };

  if (authed === null) {
    return (
      <div className="min-h-screen bg-[#F5EFE6] flex items-center justify-center text-[#0D3B52] font-medium">
        Loading Admin Studio...
      </div>
    );
  }

  if (!authed) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0D3B52] via-[#124963] to-[#1A5E75] flex items-center justify-center p-4">
        <form
          onSubmit={handleLogin}
          className="w-full max-w-md bg-white/95 backdrop-blur-md border border-white/30 rounded-3xl p-8 shadow-2xl space-y-6"
        >
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-[#0D3B52] text-[#DFC89F] flex items-center justify-center shadow-sm">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#9E7334] font-semibold block">
                Tidal Heaven
              </span>
              <h1 className="font-serif-display text-2xl font-semibold text-[#0D3B52]">
                Admin Studio
              </h1>
            </div>
          </div>

          {authError && (
            <p className="text-xs font-medium text-red-700 bg-red-50 border border-red-200 px-3.5 py-2.5 rounded-xl">
              {authError}
            </p>
          )}

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-[#4B6875] mb-1.5">
              Admin Password
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="w-full px-4 py-3 rounded-xl border border-[#DCCBB2] bg-[#FAF6F0] text-sm focus:outline-none focus:ring-2 focus:ring-[#0D3B52]/20 focus:border-[#0D3B52]"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 rounded-xl bg-[#0D3B52] hover:bg-[#156173] text-white font-semibold text-sm shadow-md transition-all"
          >
            Sign In to Dashboard
          </button>

          <Link
            href="/"
            className="block text-center text-xs text-[#4B6875] hover:text-[#0D3B52] font-medium"
          >
            ← Back to Website
          </Link>
        </form>
      </div>
    );
  }

  const navItems: Array<[AdminTab, string, typeof Calendar]> = [
    ["bookings", "Bookings", Calendar],
    ["calendar", "Calendar & Closures", CalendarOff],
    ["ical", "iCal Sync", RefreshCw],
    ["rooms", "Rooms & Pricing", Settings],
    ["gallery", "Images & Gallery", ImageIcon],
    ["places", "Places & Reviews", MapPin],
    ["content", "Site Content & FAQs", FileText],
  ];

  return (
    <div className="min-h-screen bg-[#F5EFE6] text-[#123342]">
      <header className="bg-[#0D3B52] text-white px-4 sm:px-8 py-3.5 flex items-center justify-between sticky top-0 z-30 shadow-md">
        <div className="flex items-center gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium bg-white/10 hover:bg-white/20 text-[#DFC89F] hover:text-white px-3 py-1.5 rounded-lg transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Live Site
          </Link>
          <div>
            <h1 className="font-serif-display text-xl sm:text-2xl font-semibold leading-none">
              Tidal Heaven
            </h1>
            <span className="text-[10px] uppercase tracking-[0.2em] text-[#DFC89F]/85">
              Management Studio
            </span>
          </div>
        </div>
        <button
          onClick={handleLogout}
          className="inline-flex items-center gap-1.5 text-xs font-semibold bg-white/10 hover:bg-red-500/80 px-3.5 py-2 rounded-xl transition-colors"
        >
          <LogOut className="w-3.5 h-3.5" />
          Logout
        </button>
      </header>

      {toast && (
        <div
          className={`fixed bottom-5 right-5 z-50 px-5 py-3 rounded-2xl shadow-xl text-sm font-semibold text-white transition-all ${
            toast.startsWith("Error")
              ? "bg-red-600"
              : "bg-[#0D3B52] border border-[#DFC89F]/40"
          }`}
        >
          {toast}
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 grid grid-cols-1 lg:grid-cols-12 gap-6">
        <aside className="lg:col-span-3">
          <nav className="bg-white border border-[#E5D7C3] rounded-2xl p-2.5 shadow-xs flex lg:flex-col gap-1.5 overflow-x-auto lg:sticky lg:top-24">
            {navItems.map(([id, label, Icon]) => (
              <button
                key={id}
                onClick={() => setTab(id)}
                className={`inline-flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all whitespace-nowrap text-left ${
                  tab === id
                    ? "bg-[#0D3B52] text-white shadow-sm"
                    : "text-[#3D5763] hover:bg-[#F5EFE6] hover:text-[#0D3B52]"
                }`}
              >
                <Icon
                  className={`w-4 h-4 shrink-0 ${
                    tab === id ? "text-[#DFC89F]" : "text-[#9E7334]"
                  }`}
                />
                {label}
              </button>
            ))}
          </nav>
        </aside>

        <main className="lg:col-span-9">
          {tab === "bookings" && (
            <BookingsTab bookings={bookings} onRefresh={loadAll} flash={flash} />
          )}
          {tab === "calendar" && (
            <AvailabilityTab
              bookings={bookings}
              closures={closures}
              onRefresh={loadAll}
              flash={flash}
            />
          )}
          {tab === "ical" && settings && (
            <IcalSyncTab
              settings={settings}
              setSettings={setSettings}
              onSaveSettings={saveSettings}
              onRefresh={loadAll}
              flash={flash}
            />
          )}
          {tab === "rooms" && settings && (
            <RoomsPricingTab
              rooms={rooms}
              setRooms={setRooms}
              settings={settings}
              setSettings={setSettings}
              onSaveSettings={saveSettings}
              flash={flash}
            />
          )}
          {tab === "gallery" && (
            <ImagesGalleryTab
              settings={settings}
              setSettings={setSettings}
              gallery={gallery}
              setGallery={setGallery}
              onRefresh={loadAll}
              flash={flash}
            />
          )}
          {tab === "places" && (
            <PlacesReviewsTab
              destinations={destinations}
              setDestinations={setDestinations}
              reviews={reviews}
              onRefresh={loadAll}
              flash={flash}
            />
          )}
          {tab === "content" && settings && (
            <SiteContentTab
              settings={settings}
              setSettings={setSettings}
              onSaveSettings={saveSettings}
            />
          )}
        </main>
      </div>
    </div>
  );
}
