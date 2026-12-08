"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import type { DestinationHub } from "@/lib/destinations";
import ImageUploadField from "@/components/admin/ImageUploadField";
import { safeParseJsonResponse } from "@/lib/compressImageClient";

export default function DestinationEditorClient({ slug }: { slug: string }) {
  const [dest, setDest] = useState<DestinationHub | null>(null);
  const [hasOverride, setHasOverride] = useState(false);
  const [persistentStorage, setPersistentStorage] = useState(true);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`/api/destinations/${slug}`, { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        if (d.destination) {
          setDest(d.destination);
          setHasOverride(Boolean(d.hasOverride));
          if (typeof d.persistentStorage === "boolean") {
            setPersistentStorage(d.persistentStorage);
          }
        } else {
          setError(d.error || "Destination not found.");
        }
      })
      .catch(() => setError("Failed to load destination."))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="py-20 text-center text-sm font-bold text-gray-400">
        Loading destination editor...
      </div>
    );
  }

  if (!dest) {
    return (
      <div className="p-10 text-center text-red-600 font-bold">
        {error || "Destination not found."}
      </div>
    );
  }

  const updateField = <K extends keyof DestinationHub>(key: K, val: DestinationHub[K]) => {
    setDest((prev) => (prev ? { ...prev, [key]: val } : prev));
  };

  const handleSave = async () => {
    if (!dest) return;
    setSaving(true);
    setNotice(null);
    setError(null);
    try {
      const res = await fetch(`/api/destinations/${slug}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dest),
      });
      const data = await safeParseJsonResponse(res);
      if (!res.ok) {
        setError(String(data.error || "Failed to save destination."));
      } else {
        setDest((data.destination as DestinationHub) || dest);
        setHasOverride(true);
        const isPersistent =
          typeof data.persistentStorage === "boolean" ? data.persistentStorage : persistentStorage;
        setPersistentStorage(isPersistent);
        setNotice(
          isPersistent
            ? "Destination images & details updated live!"
            : "Saved to temporary serverless memory only — connect Vercel Blob in Vercel Dashboard → Storage so public pages receive your uploads permanently."
        );
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Network error while saving.");
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (!confirm("Revert this destination hub to original default images and text?")) return;
    const res = await fetch(`/api/destinations/${slug}`, { method: "DELETE" });
    const data = await res.json();
    if (res.ok && data.destination) {
      setDest(data.destination);
      setHasOverride(false);
      setNotice("Reverted to default destination hub.");
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="bg-white rounded-3xl border border-gray-200 p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 sticky top-20 z-30">
        <div>
          <Link href="/admin/destinations" className="text-xs font-bold text-toucan-green hover:underline">
            ← All Destination Hubs
          </Link>
          <h1 className="text-xl sm:text-2xl font-black text-toucan-charcoal mt-0.5">
            {dest.shortName} Hub Editor
          </h1>
          <span className="text-xs font-mono text-gray-500">/destinations/{dest.slug}</span>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <Link
            href={`/destinations/${dest.slug}`}
            target="_blank"
            className="px-3.5 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-toucan-charcoal font-bold text-xs"
          >
            View Live ↗
          </Link>
          {hasOverride && (
            <button
              type="button"
              onClick={handleReset}
              className="px-3.5 py-2.5 rounded-xl border border-gray-300 hover:bg-gray-50 text-gray-700 font-bold text-xs cursor-pointer"
            >
              Reset Default
            </button>
          )}
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="px-5 py-2.5 rounded-xl bg-toucan-yellow hover:bg-toucan-yellow-hover text-toucan-charcoal font-black text-xs sm:text-sm cursor-pointer disabled:opacity-50"
          >
            {saving ? "Saving..." : "💾 Save Destination"}
          </button>
        </div>
      </div>

      {!persistentStorage && (
        <div className="p-4 sm:p-5 rounded-2xl bg-amber-50 border-2 border-amber-300 text-amber-950 text-xs sm:text-sm space-y-1.5">
          <p className="font-black">
            ⚠️ Connect Vercel Blob Storage so Admin Uploads Show on Live Public Pages
          </p>
          <p className="leading-relaxed">
            Open Vercel Dashboard → <code className="font-mono">new-tucan-lk-site</code> → Storage → Connect Store → select/create your Vercel Blob store (which sets <code className="font-mono bg-amber-100 px-1.5 py-0.5 rounded">BLOB_READ_WRITE_TOKEN</code>), then click Redeploy.
          </p>
        </div>
      )}

      {notice && (
        <div
          className={`p-4 rounded-2xl text-xs sm:text-sm font-bold ${
            persistentStorage
              ? "bg-emerald-50 border border-emerald-200 text-emerald-800"
              : "bg-amber-50 border border-amber-300 text-amber-900"
          }`}
        >
          {persistentStorage ? "✓ " : "⚠️ "}
          {notice}
        </div>
      )}
      {error && (
        <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm font-bold">
          {error}
        </div>
      )}

      {/* 1. Hero Banner & Highlight Gallery Uploads */}
      <section className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 space-y-6 shadow-xs">
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <h2 className="text-lg font-black text-toucan-charcoal">
            1. Destination Hero Image &amp; Highlight Cards
          </h2>
          <button
            type="button"
            onClick={() =>
              updateField("highlightsGallery", [
                ...dest.highlightsGallery,
                {
                  title: "New Destination Highlight",
                  tag: "Featured Sight",
                  image: dest.heroImage,
                  description: "Describe this landmark or experience.",
                },
              ])
            }
            className="px-3.5 py-1.5 rounded-xl bg-toucan-charcoal text-white font-bold text-xs cursor-pointer"
          >
            + Add Highlight Card
          </button>
        </div>

        <ImageUploadField
          label="Destination Hero Banner Image"
          value={dest.heroImage}
          onChange={(url) => updateField("heroImage", url)}
          category="destination"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-2">
          {dest.highlightsGallery.map((h, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-gray-50 border border-gray-200 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-extrabold text-toucan-charcoal">
                  Highlight #{idx + 1}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    updateField(
                      "highlightsGallery",
                      dest.highlightsGallery.filter((_, i) => i !== idx)
                    )
                  }
                  className="text-xs font-bold text-red-600 hover:underline cursor-pointer"
                >
                  Remove
                </button>
              </div>
              <ImageUploadField
                label="Card Photo"
                value={h.image}
                onChange={(url) => {
                  const next = [...dest.highlightsGallery];
                  next[idx] = { ...next[idx], image: url };
                  updateField("highlightsGallery", next);
                }}
                category="destination"
                compact
              />
              <input
                type="text"
                value={h.tag}
                onChange={(e) => {
                  const next = [...dest.highlightsGallery];
                  next[idx] = { ...next[idx], tag: e.target.value };
                  updateField("highlightsGallery", next);
                }}
                placeholder="Badge tag"
                className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs bg-white"
              />
              <input
                type="text"
                value={h.title}
                onChange={(e) => {
                  const next = [...dest.highlightsGallery];
                  next[idx] = { ...next[idx], title: e.target.value };
                  updateField("highlightsGallery", next);
                }}
                placeholder="Highlight Title"
                className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs bg-white font-bold"
              />
              <textarea
                rows={2}
                value={h.description}
                onChange={(e) => {
                  const next = [...dest.highlightsGallery];
                  next[idx] = { ...next[idx], description: e.target.value };
                  updateField("highlightsGallery", next);
                }}
                className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs bg-white"
              />
            </div>
          ))}
        </div>
      </section>

      {/* 2. Hub Text, CMB Flights & Visa Summary */}
      <section className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 space-y-5 shadow-xs">
        <h2 className="text-lg font-black text-toucan-charcoal border-b border-gray-100 pb-3">
          2. Hub Headlines, Starting LKR Price &amp; Visa Summary
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-gray-700 mb-1">Page H1 Title</label>
            <input
              type="text"
              value={dest.title}
              onChange={(e) => updateField("title", e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm"
            />
          </div>
          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-gray-700 mb-1">Tagline</label>
            <input
              type="text"
              value={dest.tagline}
              onChange={(e) => updateField("tagline", e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              Starting Price Display (LKR)
            </label>
            <input
              type="text"
              value={dest.startingPriceLkr}
              onChange={(e) => updateField("startingPriceLkr", e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm font-bold"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              Flight Time from Colombo (CMB)
            </label>
            <input
              type="text"
              value={dest.flightTimeFromCmb}
              onChange={(e) => updateField("flightTimeFromCmb", e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Visa Badge</label>
            <input
              type="text"
              value={dest.visaBadge}
              onChange={(e) => updateField("visaBadge", e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Best Time to Visit</label>
            <input
              type="text"
              value={dest.bestTimeToVisit}
              onChange={(e) => updateField("bestTimeToVisit", e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-gray-700 mb-1">
              Sri Lankan Passport Visa Summary
            </label>
            <textarea
              rows={3}
              value={dest.visaSummaryForSriLankans}
              onChange={(e) => updateField("visaSummaryForSriLankans", e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
