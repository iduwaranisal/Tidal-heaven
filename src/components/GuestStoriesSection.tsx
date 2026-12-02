"use client";

import { useState, useEffect } from "react";
import { Star, Send, CheckCircle2 } from "lucide-react";
import { GUEST_TESTIMONIALS } from "@/data/property";
import {
  getApprovedReviewsAction,
  submitGuestReviewAction,
} from "@/app/actions/public";

interface ReviewItem {
  _id?: string;
  name: string;
  location: string;
  rating: number;
  quote: string;
  source?: string;
}

export default function GuestStoriesSection({
  initialReviews,
}: {
  initialReviews?: ReviewItem[];
} = {}) {
  const [reviews, setReviews] = useState<ReviewItem[]>(() =>
    initialReviews && initialReviews.length > 0
      ? initialReviews
      : GUEST_TESTIMONIALS.map((t) => ({
          name: t.author,
          location: t.origin,
          rating: 5,
          quote: t.quote,
        }))
  );
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [location, setLocation] = useState("");
  const [rating, setRating] = useState(5);
  const [quote, setQuote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (initialReviews && initialReviews.length > 0) return;
    getApprovedReviewsAction()
      .then((list) => {
        if (Array.isArray(list) && list.length > 0) {
          setReviews(list);
        }
      })
      .catch(() => {});
  }, [initialReviews]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const res = await submitGuestReviewAction({ name, location, rating, quote });
      if (res.ok) {
        setSubmitted(true);
        setName("");
        setLocation("");
        setQuote("");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="py-16 sm:py-24 bg-[#EFE2CC]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <span className="text-xs uppercase tracking-[0.22em] text-[#9E7334] font-semibold">
              Guest Stories &amp; Google Reviews
            </span>
            <h2 className="font-serif-display text-3xl sm:text-5xl font-semibold text-[#0D3B52] mt-1.5">
              Loved by Guests Worldwide
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setShowForm((v) => !v);
              setSubmitted(false);
            }}
            className="self-start sm:self-auto px-5 py-2.5 rounded-xl bg-[#0D3B52] hover:bg-[#156173] text-white text-sm font-semibold transition-colors"
          >
            {showForm ? "Close Form" : "Write a Review"}
          </button>
        </div>

        {showForm && (
          <form
            onSubmit={handleSubmit}
            className="mb-10 bg-[#F8EFE0] border border-[#D6BE99] rounded-2xl p-6 space-y-4 max-w-2xl"
          >
            {submitted ? (
              <div className="flex items-center gap-2 text-emerald-800 text-sm font-medium">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                Thank you! Your review has been submitted and will appear once approved by the host.
              </div>
            ) : (
              <>
                <h3 className="font-serif-display text-xl font-semibold text-[#0D3B52]">
                  Share Your Stay Experience
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <input
                    type="text"
                    required
                    placeholder="Your Name *"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="px-3.5 py-2.5 rounded-xl border border-[#D6BE99] bg-[#EFE2CC] text-sm"
                  />
                  <input
                    type="text"
                    placeholder="Country / City (e.g. UK)"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="px-3.5 py-2.5 rounded-xl border border-[#D6BE99] bg-[#EFE2CC] text-sm"
                  />
                  <select
                    value={rating}
                    onChange={(e) => setRating(Number(e.target.value))}
                    className="px-3.5 py-2.5 rounded-xl border border-[#D6BE99] bg-[#EFE2CC] text-sm"
                  >
                    {[5, 4, 3, 2, 1].map((r) => (
                      <option key={r} value={r}>
                        {r} Star{r > 1 ? "s" : ""}
                      </option>
                    ))}
                  </select>
                </div>
                <textarea
                  rows={3}
                  required
                  placeholder="Write your review here..."
                  value={quote}
                  onChange={(e) => setQuote(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-[#D6BE99] bg-[#EFE2CC] text-sm"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#B69156] hover:bg-[#a37f46] text-white text-sm font-semibold"
                >
                  <Send className="w-4 h-4" />
                  {submitting ? "Submitting..." : "Submit Review"}
                </button>
              </>
            )}
          </form>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {reviews.map((item, idx) => (
            <div
              key={item._id || `${item.name}-${idx}`}
              className="bg-[#F8EFE0] border border-[#D6BE99] rounded-2xl p-6 flex flex-col justify-between shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <div className="flex items-center gap-1">
                    {Array.from({ length: item.rating || 5 }).map((_, s) => (
                      <Star
                        key={s}
                        className="w-4 h-4 fill-[#B69156] text-[#B69156]"
                      />
                    ))}
                  </div>
                  {item.source === "google" && (
                    <span className="text-[10px] uppercase tracking-wider font-semibold px-2 py-0.5 rounded-full bg-[#0D3B52]/10 text-[#0D3B52]">
                      Google
                    </span>
                  )}
                </div>
                <p className="text-sm text-[#4E4337] leading-relaxed italic">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#E2CEAD]">
                <div className="font-semibold text-sm text-[#0D3B52]">
                  {item.name}
                </div>
                <div className="text-xs text-[#9E7334]">{item.location}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
