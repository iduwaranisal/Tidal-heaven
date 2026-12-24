"use client";

import { useState } from "react";
import { FileText, HelpCircle, Plus, Trash2 } from "lucide-react";
import {
  SiteSettings,
  PropertyInfoSettings,
  FaqEntry,
} from "./AdminTypes";
import { PROPERTY_INFO, FAQ_ITEMS } from "@/data/property";

interface SiteContentTabProps {
  settings: SiteSettings;
  setSettings: (s: SiteSettings) => void;
  onSaveSettings: () => Promise<void>;
}

const DEFAULT_INFO: PropertyInfoSettings = {
  name: PROPERTY_INFO.name,
  subtitle: PROPERTY_INFO.subtitle,
  tagline: PROPERTY_INFO.tagline,
  shortAddress: PROPERTY_INFO.shortAddress,
  address: PROPERTY_INFO.address,
  heroDescription:
    "A warm, quiet coastal home just a 3 minute walk from Mount Lavinia Beach. Wake up to soft sea breezes, cosy rooms and golden sunsets by the shore.",
  hostName: PROPERTY_INFO.hostName,
  hostBio: PROPERTY_INFO.hostBio,
  hostLanguages: PROPERTY_INFO.hostLanguages,
  hostBackground: PROPERTY_INFO.hostBackground,
  phone1: PROPERTY_INFO.phones[0].display,
  phone2: PROPERTY_INFO.phones[1]?.display || "",
  wifiName: PROPERTY_INFO.wifiName,
  checkOutTime: PROPERTY_INFO.checkOutTime,
};

export default function SiteContentTab({
  settings,
  setSettings,
  onSaveSettings,
}: SiteContentTabProps) {
  const info: PropertyInfoSettings = settings.propertyInfo || DEFAULT_INFO;
  const faqs: FaqEntry[] = settings.faqs || FAQ_ITEMS;

  const [newQ, setNewQ] = useState("");
  const [newA, setNewA] = useState("");

  const updateInfo = (patch: Partial<PropertyInfoSettings>) => {
    setSettings({
      ...settings,
      propertyInfo: { ...info, ...patch },
    });
  };

  const updateFaq = (idx: number, patch: Partial<FaqEntry>) => {
    const next = [...faqs];
    next[idx] = { ...next[idx], ...patch };
    setSettings({ ...settings, faqs: next });
  };

  const addFaq = () => {
    if (!newQ.trim() || !newA.trim()) return;
    setSettings({
      ...settings,
      faqs: [...faqs, { question: newQ.trim(), answer: newA.trim() }],
    });
    setNewQ("");
    setNewA("");
  };

  const deleteFaq = (idx: number) => {
    if (!window.confirm("Delete this FAQ item?")) return;
    setSettings({
      ...settings,
      faqs: faqs.filter((_, i) => i !== idx),
    });
  };

  return (
    <div className="space-y-6">
      <div className="bg-white border border-[#E5D7C3] rounded-2xl p-6 shadow-xs space-y-5">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#F5EFE6] text-[#9E7334] flex items-center justify-center">
            <FileText className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-serif-display text-xl font-semibold text-[#0D3B52]">
              Brand, Hero, Host &amp; Contact Info
            </h2>
            <p className="text-xs text-[#5B727D]">
              Customize all property text, phone numbers, and host bio shown on the website.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-semibold text-[#4B6875]">Brand Name</label>
            <input
              type="text"
              value={info.name}
              onChange={(e) => updateInfo({ name: e.target.value })}
              className="mt-1 w-full px-3.5 py-2.5 rounded-xl border border-[#DCCBB2] bg-[#FAF6F0] text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#4B6875]">Tagline</label>
            <input
              type="text"
              value={info.tagline}
              onChange={(e) => updateInfo({ tagline: e.target.value })}
              className="mt-1 w-full px-3.5 py-2.5 rounded-xl border border-[#DCCBB2] bg-[#FAF6F0] text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#4B6875]">Short Address</label>
            <input
              type="text"
              value={info.shortAddress}
              onChange={(e) => updateInfo({ shortAddress: e.target.value })}
              className="mt-1 w-full px-3.5 py-2.5 rounded-xl border border-[#DCCBB2] bg-[#FAF6F0] text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#4B6875]">Full Address</label>
            <input
              type="text"
              value={info.address}
              onChange={(e) => updateInfo({ address: e.target.value })}
              className="mt-1 w-full px-3.5 py-2.5 rounded-xl border border-[#DCCBB2] bg-[#FAF6F0] text-sm"
            />
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold text-[#4B6875]">
            Hero Subtitle / Description
          </label>
          <textarea
            rows={2}
            value={info.heroDescription}
            onChange={(e) => updateInfo({ heroDescription: e.target.value })}
            className="mt-1 w-full px-3.5 py-2.5 rounded-xl border border-[#DCCBB2] bg-[#FAF6F0] text-sm"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="text-xs font-semibold text-[#4B6875]">Host Name</label>
            <input
              type="text"
              value={info.hostName}
              onChange={(e) => updateInfo({ hostName: e.target.value })}
              className="mt-1 w-full px-3.5 py-2.5 rounded-xl border border-[#DCCBB2] bg-[#FAF6F0] text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#4B6875]">Languages</label>
            <input
              type="text"
              value={info.hostLanguages}
              onChange={(e) => updateInfo({ hostLanguages: e.target.value })}
              className="mt-1 w-full px-3.5 py-2.5 rounded-xl border border-[#DCCBB2] bg-[#FAF6F0] text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#4B6875]">Phone 1</label>
            <input
              type="text"
              value={info.phone1}
              onChange={(e) => updateInfo({ phone1: e.target.value })}
              className="mt-1 w-full px-3.5 py-2.5 rounded-xl border border-[#DCCBB2] bg-[#FAF6F0] text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#4B6875]">Phone 2</label>
            <input
              type="text"
              value={info.phone2}
              onChange={(e) => updateInfo({ phone2: e.target.value })}
              className="mt-1 w-full px-3.5 py-2.5 rounded-xl border border-[#DCCBB2] bg-[#FAF6F0] text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#4B6875]">Wi-Fi Name</label>
            <input
              type="text"
              value={info.wifiName}
              onChange={(e) => updateInfo({ wifiName: e.target.value })}
              className="mt-1 w-full px-3.5 py-2.5 rounded-xl border border-[#DCCBB2] bg-[#FAF6F0] text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-[#4B6875]">Check-Out Time</label>
            <input
              type="text"
              value={info.checkOutTime}
              onChange={(e) => updateInfo({ checkOutTime: e.target.value })}
              className="mt-1 w-full px-3.5 py-2.5 rounded-xl border border-[#DCCBB2] bg-[#FAF6F0] text-sm"
            />
          </div>
        </div>

        <div>
          <label className="text-xs font-semibold text-[#4B6875]">
            Host Background / Short Description
          </label>
          <input
            type="text"
            value={info.hostBackground || ""}
            onChange={(e) => updateInfo({ hostBackground: e.target.value })}
            placeholder="World traveler who lived in the US and Australia"
            className="mt-1 w-full px-3.5 py-2.5 rounded-xl border border-[#DCCBB2] bg-[#FAF6F0] text-sm"
          />
        </div>

        <div>
          <label className="text-xs font-semibold text-[#4B6875]">Host Bio</label>
          <textarea
            rows={3}
            value={info.hostBio}
            onChange={(e) => updateInfo({ hostBio: e.target.value })}
            className="mt-1 w-full px-3.5 py-2.5 rounded-xl border border-[#DCCBB2] bg-[#FAF6F0] text-sm"
          />
        </div>

        <button
          type="button"
          onClick={onSaveSettings}
          className="px-5 py-2.5 rounded-xl bg-[#0D3B52] hover:bg-[#156173] text-white text-sm font-semibold transition-colors"
        >
          Save Site Content
        </button>
      </div>

      <div className="bg-white border border-[#E5D7C3] rounded-2xl p-6 shadow-xs space-y-5">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#F5EFE6] text-[#9E7334] flex items-center justify-center">
            <HelpCircle className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-serif-display text-xl font-semibold text-[#0D3B52]">
              FAQs Manager ({faqs.length})
            </h2>
            <p className="text-xs text-[#5B727D]">
              Add, edit, or remove frequently asked questions.
            </p>
          </div>
        </div>

        <div className="p-4 rounded-2xl bg-[#FAF6F0] border border-[#E5D7C3] space-y-2.5">
          <div className="text-xs font-semibold text-[#9E7334] uppercase tracking-wider">
            Add New FAQ
          </div>
          <input
            type="text"
            placeholder="Question..."
            value={newQ}
            onChange={(e) => setNewQ(e.target.value)}
            className="w-full px-3.5 py-2 rounded-xl bg-white border border-[#DCCBB2] text-sm"
          />
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Answer..."
              value={newA}
              onChange={(e) => setNewA(e.target.value)}
              className="flex-1 px-3.5 py-2 rounded-xl bg-white border border-[#DCCBB2] text-sm"
            />
            <button
              type="button"
              onClick={addFaq}
              className="inline-flex items-center gap-1 px-4 py-2 rounded-xl bg-[#B69156] hover:bg-[#a37f46] text-white text-xs font-semibold shrink-0"
            >
              <Plus className="w-3.5 h-3.5" />
              Add
            </button>
          </div>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="p-4 rounded-2xl bg-[#FAF6F0] border border-[#E5D7C3] space-y-2"
            >
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  value={faq.question}
                  onChange={(e) => updateFaq(idx, { question: e.target.value })}
                  className="flex-1 px-3 py-1.5 rounded-xl bg-white border border-[#DCCBB2] text-sm font-semibold text-[#0D3B52]"
                />
                <button
                  type="button"
                  onClick={() => deleteFaq(idx)}
                  className="p-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 border border-red-200"
                  title="Delete FAQ"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
              <textarea
                rows={2}
                value={faq.answer}
                onChange={(e) => updateFaq(idx, { answer: e.target.value })}
                className="w-full px-3 py-1.5 rounded-xl bg-white border border-[#DCCBB2] text-xs"
              />
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={onSaveSettings}
          className="px-5 py-2.5 rounded-xl bg-[#0D3B52] hover:bg-[#156173] text-white text-sm font-semibold transition-colors"
        >
          Save All FAQs
        </button>
      </div>
    </div>
  );
}
