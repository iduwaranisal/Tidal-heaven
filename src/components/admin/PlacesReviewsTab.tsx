"use client";

import { useState } from "react";
import { Trash2, Plus, MapPin, MessageSquareQuote } from "lucide-react";
import { DestinationItem, ReviewItem, uploadSectionImage } from "./AdminTypes";
import ImageUploadButton from "./ImageUploadButton";

interface PlacesReviewsTabProps {
  destinations: DestinationItem[];
  setDestinations: (d: DestinationItem[]) => void;
  reviews: ReviewItem[];
  onRefresh: () => void;
  flash: (msg: string) => void;
}

export default function PlacesReviewsTab({
  destinations,
  setDestinations,
  reviews,
  onRefresh,
  flash,
}: PlacesReviewsTabProps) {
  const [pName, setPName] = useState("");
  const [pDistance, setPDistance] = useState("");
  const [pCategory, setPCategory] = useState("Beach & Sunset");
  const [pDesc, setPDesc] = useState("");
  const [pImageUrl, setPImageUrl] = useState<string>("");
  const [addingPlace, setAddingPlace] = useState(false);

  const [grName, setGrName] = useState("");
  const [grLocation, setGrLocation] = useState("Google Review");
  const [grRating, setGrRating] = useState(5);
  const [grQuote, setGrQuote] = useState("");

  const addPlace = async (e: React.FormEvent) => {
    e.preventDefault();
    setAddingPlace(true);
    try {
      const image =
        pImageUrl ||
        "https://res.cloudinary.com/e45fjydn/image/upload/v1796205779/tidal-heaven/destinations/mount-lavinia-beach.jpg";

      await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "destination",
          data: {
            id: pName.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
            name: pName,
            distance: pDistance,
            category: pCategory,
            description: pDesc,
            image,
            order: destinations.length,
          },
        }),
      });
      setPName("");
      setPDistance("");
      setPDesc("");
      setPImageUrl("");
      flash("Destination added!");
      onRefresh();
    } finally {
      setAddingPlace(false);
    }
  };

  const savePlace = async (dest: DestinationItem) => {
    await fetch("/api/admin/content", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type: "destination", data: dest }),
    });
    flash(`Saved ${dest.name}!`);
    onRefresh();
  };

  const deleteItem = async (type: "destination" | "review", id: string) => {
    if (!window.confirm(`Are you sure you want to delete this ${type}?`)) return;
    await fetch(`/api/admin/content?type=${type}&id=${id}`, { method: "DELETE" });
    flash(`${type} deleted!`);
    onRefresh();
  };

  const addManualGoogleReview = async (e: React.FormEvent) => {
    e.preventDefault();
    await fetch("/api/admin/content", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "add_review",
        data: {
          name: grName,
          location: grLocation,
          rating: grRating,
          quote: grQuote,
          source: "google",
        },
      }),
    });
    setGrName("");
    setGrQuote("");
    flash("Google Review added!");
    onRefresh();
  };

  const approveReview = async (id: string) => {
    await fetch("/api/admin/content", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        type: "approve_review",
        data: { id, status: "approved" },
      }),
    });
    flash("Review approved and published!");
    onRefresh();
  };

  return (
    <div className="space-y-6">
      <form
        onSubmit={addPlace}
        className="bg-white border border-[#E5D7C3] rounded-2xl p-6 shadow-xs space-y-4"
      >
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#F5EFE6] text-[#9E7334] flex items-center justify-center">
            <Plus className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-serif-display text-xl font-semibold text-[#0D3B52]">
              Add New Destination
            </h2>
            <p className="text-xs text-[#5B727D]">
              Upload a photo using the icon button and fill in the details.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <input
            type="text"
            required
            placeholder="Place Name"
            value={pName}
            onChange={(e) => setPName(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl border border-[#DCCBB2] bg-[#FAF6F0] text-sm focus:outline-none focus:border-[#0D3B52]"
          />
          <input
            type="text"
            required
            placeholder="Distance (e.g. 10 min drive)"
            value={pDistance}
            onChange={(e) => setPDistance(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl border border-[#DCCBB2] bg-[#FAF6F0] text-sm focus:outline-none focus:border-[#0D3B52]"
          />
          <input
            type="text"
            required
            placeholder="Category"
            value={pCategory}
            onChange={(e) => setPCategory(e.target.value)}
            className="px-3.5 py-2.5 rounded-xl border border-[#DCCBB2] bg-[#FAF6F0] text-sm focus:outline-none focus:border-[#0D3B52]"
          />
        </div>

        <div className="flex items-center gap-2.5">
          <input
            type="text"
            required
            placeholder="Short description..."
            value={pDesc}
            onChange={(e) => setPDesc(e.target.value)}
            className="flex-1 px-3.5 py-2.5 rounded-xl border border-[#DCCBB2] bg-[#FAF6F0] text-sm focus:outline-none focus:border-[#0D3B52]"
          />
          <ImageUploadButton
            variant="button"
            title="Upload destination photo"
            hasFile={Boolean(pImageUrl)}
            onFileSelect={async (file) => {
              const url = await uploadSectionImage(file, pImageUrl);
              if (url) {
                setPImageUrl(url);
                flash("Destination photo ready!");
              }
            }}
          />
          <button
            type="submit"
            disabled={addingPlace}
            className="px-5 py-2.5 rounded-xl bg-[#0D3B52] hover:bg-[#156173] text-white text-sm font-semibold shrink-0 transition-colors"
          >
            {addingPlace ? "Saving..." : "Add Place"}
          </button>
        </div>
      </form>

      <div className="space-y-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-[#0D3B52]">
          <MapPin className="w-4 h-4 text-[#9E7334]" />
          Manage Destinations ({destinations.length})
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {destinations.map((d, idx) => (
            <div
              key={d._id}
              className="bg-white border border-[#E5D7C3] rounded-2xl overflow-hidden shadow-xs flex flex-col"
            >
              <div className="relative h-36 bg-[#FAF6F0]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={d.image}
                  alt={d.name}
                  className="w-full h-full object-cover"
                />
                <ImageUploadButton
                  variant="overlay"
                  title="Upload new destination image"
                  onFileSelect={async (file) => {
                    const newSrc = await uploadSectionImage(file, d.image);
                    if (newSrc) {
                      await savePlace({ ...d, image: newSrc });
                    }
                  }}
                />
              </div>

              <div className="p-4 space-y-2.5 flex-1 flex flex-col">
                <input
                  type="text"
                  value={d.name}
                  onChange={(e) => {
                    const next = [...destinations];
                    next[idx] = { ...d, name: e.target.value };
                    setDestinations(next);
                  }}
                  className="w-full px-3 py-1.5 rounded-xl bg-[#FAF6F0] border border-[#DCCBB2] text-sm font-semibold text-[#0D3B52]"
                />
                <div className="grid grid-cols-2 gap-2">
                  <input
                    type="text"
                    value={d.category}
                    onChange={(e) => {
                      const next = [...destinations];
                      next[idx] = { ...d, category: e.target.value };
                      setDestinations(next);
                    }}
                    className="px-2.5 py-1.5 rounded-xl bg-[#FAF6F0] border border-[#DCCBB2] text-xs"
                  />
                  <input
                    type="text"
                    value={d.distance}
                    onChange={(e) => {
                      const next = [...destinations];
                      next[idx] = { ...d, distance: e.target.value };
                      setDestinations(next);
                    }}
                    className="px-2.5 py-1.5 rounded-xl bg-[#FAF6F0] border border-[#DCCBB2] text-xs"
                  />
                </div>
                <textarea
                  rows={2}
                  value={d.description}
                  onChange={(e) => {
                    const next = [...destinations];
                    next[idx] = { ...d, description: e.target.value };
                    setDestinations(next);
                  }}
                  className="w-full px-2.5 py-1.5 rounded-xl bg-[#FAF6F0] border border-[#DCCBB2] text-xs flex-1"
                />
                <div className="flex gap-2 pt-1">
                  <button
                    onClick={() => savePlace(destinations[idx])}
                    className="flex-1 py-2 rounded-xl bg-[#B69156] hover:bg-[#a37f46] text-white text-xs font-semibold transition-colors"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => deleteItem("destination", d._id)}
                    className="p-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 border border-red-200"
                    title="Delete destination"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white border border-[#E5D7C3] rounded-2xl p-6 shadow-xs space-y-4">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#F5EFE6] text-[#9E7334] flex items-center justify-center">
            <MessageSquareQuote className="w-4 h-4" />
          </div>
          <h3 className="font-serif-display text-xl font-semibold text-[#0D3B52]">
            Guest &amp; Google Reviews
          </h3>
        </div>

        <form
          onSubmit={addManualGoogleReview}
          className="p-4 rounded-2xl bg-[#FAF6F0] border border-[#E5D7C3] space-y-3"
        >
          <div className="text-xs font-semibold uppercase tracking-wider text-[#9E7334]">
            Add Google Review
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <input
              type="text"
              required
              placeholder="Reviewer Name"
              value={grName}
              onChange={(e) => setGrName(e.target.value)}
              className="px-3 py-2 rounded-xl bg-white border border-[#DCCBB2] text-xs"
            />
            <input
              type="text"
              placeholder="Label (e.g. Google Review)"
              value={grLocation}
              onChange={(e) => setGrLocation(e.target.value)}
              className="px-3 py-2 rounded-xl bg-white border border-[#DCCBB2] text-xs"
            />
            <select
              value={grRating}
              onChange={(e) => setGrRating(Number(e.target.value))}
              className="px-3 py-2 rounded-xl bg-white border border-[#DCCBB2] text-xs"
            >
              {[5, 4, 3, 2, 1].map((r) => (
                <option key={r} value={r}>
                  {r} Stars
                </option>
              ))}
            </select>
          </div>
          <div className="flex gap-2">
            <input
              type="text"
              required
              placeholder="Paste Google review text here..."
              value={grQuote}
              onChange={(e) => setGrQuote(e.target.value)}
              className="flex-1 px-3 py-2 rounded-xl bg-white border border-[#DCCBB2] text-xs"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-[#0D3B52] hover:bg-[#156173] text-white text-xs font-semibold shrink-0"
            >
              Add Review
            </button>
          </div>
        </form>

        <div className="space-y-2.5">
          {reviews.map((r) => (
            <div
              key={r._id}
              className="p-4 rounded-2xl bg-[#FAF6F0] border border-[#E5D7C3] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-sm text-[#0D3B52]">
                    {r.name}
                  </span>
                  <span className="text-xs text-[#9E7334]">({r.location})</span>
                  <span
                    className={`px-2 py-0.5 rounded-full text-[10px] font-semibold uppercase ${
                      r.status === "pending"
                        ? "bg-amber-50 text-amber-700 border border-amber-200"
                        : "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    }`}
                  >
                    {r.status || r.source || "approved"}
                  </span>
                </div>
                <p className="text-xs text-[#4E4337] mt-1">
                  &ldquo;{r.quote}&rdquo;
                </p>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {r.status === "pending" && (
                  <button
                    onClick={() => approveReview(r._id)}
                    className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold"
                  >
                    Approve
                  </button>
                )}
                <button
                  onClick={() => deleteItem("review", r._id)}
                  className="p-2 rounded-xl bg-red-50 text-red-600 hover:bg-red-100 border border-red-200"
                  title="Delete Review"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
