"use client";

import { useState } from "react";
import { Copy, RefreshCw, Trash2, Link2 } from "lucide-react";
import { SiteSettings } from "./AdminTypes";

interface IcalSyncTabProps {
  settings: SiteSettings;
  setSettings: (s: SiteSettings) => void;
  onSaveSettings: () => Promise<void>;
  onRefresh: () => void;
  flash: (msg: string) => void;
}

export default function IcalSyncTab({
  settings,
  setSettings,
  onSaveSettings,
  onRefresh,
  flash,
}: IcalSyncTabProps) {
  const [icalDraft, setIcalDraft] = useState<Record<string, string>>({});
  const origin = typeof window !== "undefined" ? window.location.origin : "";

  const syncAll = async () => {
    await onSaveSettings();
    const res = await fetch("/api/admin/ical/sync", { method: "POST" });
    const data = await res.json();
    flash(`iCal Sync complete (${JSON.stringify(data.summary)})`);
    onRefresh();
  };

  return (
    <div className="bg-white border border-[#E5D7C3] rounded-2xl p-6 shadow-xs space-y-6">
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-xl bg-[#F5EFE6] text-[#9E7334] flex items-center justify-center shrink-0">
          <Link2 className="w-4 h-4" />
        </div>
        <div>
          <h2 className="font-serif-display text-2xl font-semibold text-[#0D3B52]">
            Two-Way iCal Synchronization
          </h2>
          <p className="text-sm text-[#5B727D] mt-0.5">
            Copy these `.ics` export links into Booking.com, Airbnb, or Agoda, and
            add their calendar links below.
          </p>
        </div>
      </div>

      {[
        ["two-bedroom-full-apartment", "2 Bedroom Full Apartment"],
        ["superior-king-room-1", "Superior King Room 1"],
        ["superior-king-room-2", "Superior King Room 2"],
      ].map(([id, label]) => {
        const exportUrl = `${origin}/api/ical/${id}.ics`;
        const existing = settings.icalImports?.[id];
        const list = Array.isArray(existing)
          ? existing
          : existing
          ? [existing]
          : [];

        return (
          <div
            key={id}
            className="p-4 rounded-2xl bg-[#FAF6F0] border border-[#E5D7C3] space-y-3"
          >
            <div className="font-semibold text-[#0D3B52]">{label}</div>
            <div className="flex items-center gap-2">
              <input
                type="text"
                readOnly
                value={exportUrl}
                className="flex-1 px-3 py-2 rounded-xl bg-white border border-[#DCCBB2] text-xs text-[#2A4A58]"
              />
              <button
                type="button"
                onClick={() => {
                  navigator.clipboard.writeText(exportUrl);
                  flash("Copied export URL!");
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0D3B52] hover:bg-[#156173] text-white text-xs font-semibold transition-colors"
              >
                <Copy className="w-3.5 h-3.5" />
                Copy
              </button>
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#4B6875] mb-1.5">
                External iCal Import URLs (Booking.com / Airbnb / Agoda)
              </label>
              <div className="flex gap-2">
                <input
                  type="url"
                  placeholder="Paste iCal URL & click Add..."
                  value={icalDraft[id] || ""}
                  onChange={(e) =>
                    setIcalDraft({ ...icalDraft, [id]: e.target.value })
                  }
                  className="flex-1 px-3 py-2 rounded-xl bg-white border border-[#DCCBB2] text-xs focus:outline-none focus:border-[#0D3B52]"
                />
                <button
                  type="button"
                  onClick={() => {
                    const url = (icalDraft[id] || "").trim();
                    if (!url) return;
                    if (!list.includes(url)) {
                      setSettings({
                        ...settings,
                        icalImports: {
                          ...settings.icalImports,
                          [id]: [...list, url],
                        },
                      });
                    }
                    setIcalDraft({ ...icalDraft, [id]: "" });
                  }}
                  className="px-4 py-2 rounded-xl bg-[#B69156] hover:bg-[#a37f46] text-white text-xs font-semibold shrink-0 transition-colors"
                >
                  Add
                </button>
              </div>
              {list.length > 0 && (
                <ul className="mt-2.5 space-y-1.5">
                  {list.map((u) => (
                    <li
                      key={u}
                      className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white border border-[#E5D7C3] text-[11px]"
                    >
                      <span className="truncate text-[#2A4A58]">{u}</span>
                      <button
                        type="button"
                        onClick={() =>
                          setSettings({
                            ...settings,
                            icalImports: {
                              ...settings.icalImports,
                              [id]: list.filter((x) => x !== u),
                            },
                          })
                        }
                        className="text-red-600 hover:text-red-800 shrink-0"
                        title="Remove"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        );
      })}

      <button
        onClick={syncAll}
        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0D3B52] hover:bg-[#156173] text-white font-semibold text-sm shadow-sm transition-colors"
      >
        <RefreshCw className="w-4 h-4 text-[#DFC89F]" />
        Save &amp; Sync All iCal Feeds Now
      </button>
    </div>
  );
}
