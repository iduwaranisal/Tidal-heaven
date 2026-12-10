"use client";

import { DollarSign, BedDouble } from "lucide-react";
import { Room, SiteSettings } from "./AdminTypes";
import ImageUploadButton from "./ImageUploadButton";
import { uploadImage, errorMessage } from "./uploadImage";
import { saveRoomAction } from "@/app/actions/admin";

interface RoomsPricingTabProps {
  rooms: Room[];
  setRooms: (r: Room[]) => void;
  settings: SiteSettings;
  setSettings: (s: SiteSettings) => void;
  onSaveSettings: () => Promise<void>;
  flash: (msg: string) => void;
}

export default function RoomsPricingTab({
  rooms,
  setRooms,
  settings,
  setSettings,
  onSaveSettings,
  flash,
}: RoomsPricingTabProps) {
  const saveRoom = async (room: Room) => {
    await saveRoomAction(room as unknown as Record<string, unknown>);
    flash(`Saved ${room.name}!`);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-[#E5D7C3] rounded-2xl p-6 shadow-xs space-y-5">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#F5EFE6] text-[#9E7334] flex items-center justify-center">
            <DollarSign className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-serif-display text-xl font-semibold text-[#0D3B52]">
              Currency, Long-Stay Discounts &amp; Host Email
            </h2>
            <p className="text-xs text-[#5B727D]">
              Rates automatically sync across the home page and booking calculator.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold text-[#4B6875] mb-1.5">
              USD to LKR Exchange Rate
            </label>
            <input
              type="number"
              value={settings.usdToLkrRate}
              onChange={(e) =>
                setSettings({ ...settings, usdToLkrRate: Number(e.target.value) })
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCCBB2] bg-[#FAF6F0] text-sm focus:outline-none focus:border-[#0D3B52]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#4B6875] mb-1.5">
              Host Notification Gmail
            </label>
            <input
              type="email"
              value={settings.hostEmail || ""}
              onChange={(e) =>
                setSettings({ ...settings, hostEmail: e.target.value })
              }
              placeholder="tidalheaven@gmail.com"
              className="w-full px-3.5 py-2.5 rounded-xl border border-[#DCCBB2] bg-[#FAF6F0] text-sm focus:outline-none focus:border-[#0D3B52]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {settings.longStayDiscounts.map((tier, idx) => (
            <div
              key={tier.minNights}
              className="p-3.5 rounded-xl bg-[#FAF6F0] border border-[#E5D7C3]"
            >
              <div className="text-xs font-semibold text-[#0D3B52]">
                {tier.minNights}+ Nights (% OFF)
              </div>
              <input
                type="number"
                value={tier.percent}
                onChange={(e) => {
                  const next = [...settings.longStayDiscounts];
                  next[idx] = { ...tier, percent: Number(e.target.value) };
                  setSettings({ ...settings, longStayDiscounts: next });
                }}
                className="mt-1.5 w-full px-3 py-1.5 rounded-lg bg-white border border-[#DCCBB2] text-sm focus:outline-none focus:border-[#0D3B52]"
              />
            </div>
          ))}
        </div>

        <button
          onClick={onSaveSettings}
          className="px-5 py-2.5 rounded-xl bg-[#0D3B52] hover:bg-[#156173] text-white text-sm font-semibold transition-colors"
        >
          Save Pricing &amp; Settings
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {rooms.map((room, idx) => (
          <div
            key={room.id}
            className="bg-white border border-[#E5D7C3] rounded-2xl overflow-hidden shadow-xs flex flex-col"
          >
            {room.image && (
              <div className="relative h-40 bg-[#FAF6F0]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={room.image}
                  alt={room.name}
                  className="w-full h-full object-cover"
                />
                <ImageUploadButton
                  variant="overlay"
                  title="Upload new room image"
                  onFileSelect={async (file) => {
                    try {
                      const updated = { ...room, image: await uploadImage(file) };
                      const next = [...rooms];
                      next[idx] = updated;
                      setRooms(next);
                      await saveRoom(updated);
                    } catch (err) {
                      flash(errorMessage(err));
                    }
                  }}
                />
              </div>
            )}

            <div className="p-5 space-y-3 flex-1 flex flex-col">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#9E7334]">
                <BedDouble className="w-3.5 h-3.5" />
                Room Settings
              </div>
              <input
                type="text"
                value={room.name}
                onChange={(e) => {
                  const next = [...rooms];
                  next[idx] = { ...room, name: e.target.value };
                  setRooms(next);
                }}
                className="w-full px-3 py-2 rounded-xl border border-[#DCCBB2] bg-[#FAF6F0] text-sm font-semibold text-[#0D3B52] focus:outline-none focus:border-[#0D3B52]"
              />

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="text-[11px] font-semibold text-[#4B6875]">
                    Price (USD)
                  </label>
                  <input
                    type="number"
                    value={room.priceUsd}
                    onChange={(e) => {
                      const next = [...rooms];
                      next[idx] = { ...room, priceUsd: Number(e.target.value) };
                      setRooms(next);
                    }}
                    className="mt-1 w-full px-3 py-2 rounded-xl border border-[#DCCBB2] bg-[#FAF6F0] text-sm"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-[#4B6875]">
                    Max Guests
                  </label>
                  <input
                    type="number"
                    value={room.maxGuests}
                    onChange={(e) => {
                      const next = [...rooms];
                      next[idx] = { ...room, maxGuests: Number(e.target.value) };
                      setRooms(next);
                    }}
                    className="mt-1 w-full px-3 py-2 rounded-xl border border-[#DCCBB2] bg-[#FAF6F0] text-sm"
                  />
                </div>
              </div>

              <div className="flex-1 space-y-2.5">
                <div>
                  <label className="text-[11px] font-semibold text-[#4B6875]">
                    Description
                  </label>
                  <textarea
                    rows={3}
                    value={room.description}
                    onChange={(e) => {
                      const next = [...rooms];
                      next[idx] = { ...room, description: e.target.value };
                      setRooms(next);
                    }}
                    className="mt-1 w-full px-3 py-2 rounded-xl border border-[#DCCBB2] bg-[#FAF6F0] text-xs leading-relaxed"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-semibold text-[#4B6875]">
                    Highlights (one per line)
                  </label>
                  <textarea
                    rows={3}
                    value={(room.highlights || []).join("\n")}
                    onChange={(e) => {
                      const next = [...rooms];
                      next[idx] = {
                        ...room,
                        highlights: e.target.value.split("\n"),
                      };
                      setRooms(next);
                    }}
                    className="mt-1 w-full px-3 py-2 rounded-xl border border-[#DCCBB2] bg-[#FAF6F0] text-xs leading-relaxed"
                  />
                </div>
              </div>

              <button
                onClick={() => saveRoom(rooms[idx])}
                className="w-full py-2.5 rounded-xl bg-[#B69156] hover:bg-[#a37f46] text-white text-xs font-semibold transition-colors"
              >
                Save Room Changes
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
