"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import type { PackageDetail, TravelStyleSlug } from "@/lib/packages";
import { destinations } from "@/lib/destinations";
import { collections } from "@/lib/collections";
import { LKR_BRACKETS, type LkrBracket } from "@/lib/siteConfig";
import ImageUploadField from "@/components/admin/ImageUploadField";
import { safeParseJsonResponse } from "@/lib/compressImageClient";

export default function PackageEditorClient({ slug }: { slug: string }) {
  const router = useRouter();
  const [pkg, setPkg] = useState<PackageDetail | null>(null);
  const [isCustom, setIsCustom] = useState(false);
  const [hasOverride, setHasOverride] = useState(false);
  const [persistentStorage, setPersistentStorage] = useState(true);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch(`/api/packages/${slug}`, { cache: "no-store" })
      .then((r) => r.json())
      .then((d) => {
        if (d.package) {
          setPkg(d.package);
          setIsCustom(Boolean(d.isCustom));
          setHasOverride(Boolean(d.hasOverride));
          if (typeof d.persistentStorage === "boolean") {
            setPersistentStorage(d.persistentStorage);
          }
        } else {
          setError(d.error || "Package not found.");
        }
      })
      .catch(() => setError("Failed to load package."))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="py-20 text-center text-sm font-bold text-gray-400">
        Loading package editor...
      </div>
    );
  }

  if (!pkg) {
    return (
      <div className="max-w-3xl mx-auto p-10 text-center space-y-4">
        <p className="text-red-600 font-bold">{error || "Package not found."}</p>
        <Link href="/admin/packages" className="text-xs font-bold underline">
          ← Back to Packages
        </Link>
      </div>
    );
  }

  const updateField = <K extends keyof PackageDetail>(key: K, val: PackageDetail[K]) => {
    setPkg((prev) => (prev ? { ...prev, [key]: val } : prev));
  };

  const handleSave = async () => {
    if (!pkg) return;
    setSaving(true);
    setSavedNotice(null);
    setError(null);
    try {
      const res = await fetch(`/api/packages/${slug}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(pkg),
      });
      const data = await safeParseJsonResponse(res);
      if (!res.ok) {
        setError(String(data.error || "Failed to save changes."));
      } else {
        setPkg((data.package as PackageDetail) || pkg);
        setHasOverride(true);
        const isPersistent =
          typeof data.persistentStorage === "boolean" ? data.persistentStorage : persistentStorage;
        setPersistentStorage(isPersistent);
        setSavedNotice(
          isPersistent
            ? "Saved! Public package page updated immediately."
            : "Saved to temporary serverless memory only — connect Vercel Blob in Vercel Dashboard → Storage so public pages receive your uploads permanently."
        );
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Network error while saving.");
    } finally {
      setSaving(false);
    }
  };

  const handleResetOrDelete = async (mode: "reset" | "delete") => {
    const confirmMsg =
      mode === "delete"
        ? "Remove this package from the public website?"
        : "Revert all edits on this package back to original defaults?";
    if (!confirm(confirmMsg)) return;

    const res = await fetch(`/api/packages/${slug}?mode=${mode}`, { method: "DELETE" });
    const data = await res.json();
    if (res.ok) {
      if (mode === "delete" || !data.package) {
        router.push("/admin/packages");
      } else {
        setPkg(data.package);
        setHasOverride(false);
        setSavedNotice("Reverted to default package content.");
      }
    }
  };

  const toggleStyle = (st: TravelStyleSlug) => {
    const exists = pkg.styles.includes(st);
    updateField(
      "styles",
      exists ? pkg.styles.filter((s) => s !== st) : [...pkg.styles, st]
    );
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Sticky Action Header */}
      <div className="bg-white rounded-3xl border border-gray-200 p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 sticky top-20 z-30">
        <div>
          <Link href="/admin/packages" className="text-xs font-bold text-toucan-green hover:underline">
            ← All Tour Packages
          </Link>
          <h1 className="text-lg sm:text-2xl font-black text-toucan-charcoal leading-tight mt-0.5">
            {pkg.name}
          </h1>
          <div className="flex flex-wrap items-center gap-2 mt-1 text-xs text-gray-500">
            <span className="font-mono">/packages/{pkg.slug}</span>
            {isCustom && (
              <span className="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 font-bold text-[10px]">
                Custom Package
              </span>
            )}
            {!isCustom && hasOverride && (
              <span className="px-2 py-0.5 rounded-full bg-blue-100 text-blue-800 font-bold text-[10px]">
                Customized
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Link
            href={`/packages/${pkg.slug}`}
            target="_blank"
            className="px-3.5 py-2.5 rounded-xl bg-gray-100 hover:bg-gray-200 text-toucan-charcoal font-bold text-xs"
          >
            View Live ↗
          </Link>
          {!isCustom && hasOverride && (
            <button
              type="button"
              onClick={() => handleResetOrDelete("reset")}
              className="px-3.5 py-2.5 rounded-xl border border-gray-300 hover:bg-gray-50 text-gray-700 font-bold text-xs cursor-pointer"
            >
              Reset Default
            </button>
          )}
          <button
            type="button"
            onClick={() => handleResetOrDelete("delete")}
            className="px-3.5 py-2.5 rounded-xl border border-red-200 hover:bg-red-50 text-red-600 font-bold text-xs cursor-pointer"
          >
            Delete
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="px-5 py-2.5 rounded-xl bg-toucan-yellow hover:bg-toucan-yellow-hover text-toucan-charcoal font-black text-xs sm:text-sm shadow-xs cursor-pointer disabled:opacity-50"
          >
            {saving ? "Saving..." : "💾 Save Package"}
          </button>
        </div>
      </div>

      {!persistentStorage && (
        <div className="p-4 sm:p-5 rounded-2xl bg-amber-50 border-2 border-amber-300 text-amber-950 text-xs sm:text-sm space-y-1.5">
          <p className="font-black">
            ⚠️ Connect Vercel Blob Storage so Admin Uploads Show on Live Public Pages
          </p>
          <p className="leading-relaxed">
            Right now <code className="font-mono bg-amber-100 px-1.5 py-0.5 rounded">BLOB_READ_WRITE_TOKEN</code> is not set in Vercel. Because Vercel runs the Admin API and Public Pages in separate serverless containers, changes saved without Vercel Blob only stay inside temporary <code className="font-mono">/tmp</code> memory and cannot be read by public pages.
          </p>
          <p className="font-bold">
            30-Second Fix: Open Vercel Dashboard → <code className="font-mono">new-tucan-lk-site</code> → Storage → Connect Store → select/create your Vercel Blob store, then click Redeploy.
          </p>
        </div>
      )}

      {savedNotice && (
        <div
          className={`p-4 rounded-2xl text-xs sm:text-sm font-bold ${
            persistentStorage
              ? "bg-emerald-50 border border-emerald-200 text-emerald-800"
              : "bg-amber-50 border border-amber-300 text-amber-900"
          }`}
        >
          {persistentStorage ? "✓ " : "⚠️ "}
          {savedNotice}
        </div>
      )}
      {error && (
        <div className="p-4 rounded-2xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm font-bold">
          {error}
        </div>
      )}

      {/* 1. Core Details & LKR Pricing */}
      <section className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 space-y-5 shadow-xs">
        <h2 className="text-lg font-black text-toucan-charcoal border-b border-gray-100 pb-3">
          1. Core Details, LKR Pricing &amp; CMB Flight Info
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-gray-700 mb-1">Package Title</label>
            <input
              type="text"
              value={pkg.name}
              onChange={(e) => updateField("name", e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-gray-700 mb-1">Tagline</label>
            <input
              type="text"
              value={pkg.tagline}
              onChange={(e) => updateField("tagline", e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Destination Hub</label>
            <select
              value={pkg.destinationSlug}
              onChange={(e) => {
                const slugVal = e.target.value;
                const d = destinations.find((item) => item.slug === slugVal);
                updateField("destinationSlug", slugVal);
                if (d) updateField("destinationName", d.shortName);
              }}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm bg-white"
            >
              {destinations.map((d) => (
                <option key={d.slug} value={d.slug}>
                  {d.shortName}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Duration</label>
            <input
              type="text"
              value={pkg.duration}
              onChange={(e) => updateField("duration", e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              Display Starting Price (LKR)
            </label>
            <input
              type="text"
              value={pkg.startingPriceLkr}
              onChange={(e) => {
                const val = e.target.value;
                const num = Number(val.replace(/[^0-9]/g, ""));
                updateField("startingPriceLkr", val);
                if (num > 0) updateField("numericPriceLkr", num);
              }}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm font-bold"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">LKR Filter Bracket</label>
            <select
              value={pkg.lkrBracket}
              onChange={(e) =>
                updateField("lkrBracket", e.target.value as Exclude<LkrBracket["id"], "all">)
              }
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm bg-white"
            >
              {LKR_BRACKETS.filter((b) => b.id !== "all").map((b) => (
                <option key={b.id} value={b.id}>
                  {b.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Deposit (LKR)</label>
            <input
              type="text"
              value={pkg.depositLkr}
              onChange={(e) => updateField("depositLkr", e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Visa Badge</label>
            <input
              type="text"
              value={pkg.visaBadge}
              onChange={(e) => updateField("visaBadge", e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Hotel Category</label>
            <input
              type="text"
              value={pkg.hotelCategory}
              onChange={(e) => updateField("hotelCategory", e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Board Basis</label>
            <input
              type="text"
              value={pkg.boardBasis}
              onChange={(e) => updateField("boardBasis", e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-bold text-gray-700 mb-1">
              Colombo (CMB) Flight Summary
            </label>
            <input
              type="text"
              value={pkg.cmbFlightSummary}
              onChange={(e) => updateField("cmbFlightSummary", e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm"
            />
          </div>
        </div>

        <div className="flex flex-wrap gap-5 pt-2">
          <label className="inline-flex items-center gap-2 text-xs font-bold cursor-pointer">
            <input
              type="checkbox"
              checked={Boolean(pkg.isFeatured)}
              onChange={(e) => updateField("isFeatured", e.target.checked)}
              className="w-4 h-4 accent-toucan-green"
            />
            <span>Featured Deal</span>
          </label>
          <label className="inline-flex items-center gap-2 text-xs font-bold cursor-pointer">
            <input
              type="checkbox"
              checked={Boolean(pkg.isNewYearSpecial)}
              onChange={(e) => updateField("isNewYearSpecial", e.target.checked)}
              className="w-4 h-4 accent-toucan-green"
            />
            <span>Avurudu / December Peak Badge</span>
          </label>
        </div>

        <div className="pt-2">
          <span className="block text-xs font-bold text-gray-700 mb-2">
            Travel Style Collections
          </span>
          <div className="flex flex-wrap gap-2">
            {collections.map((col) => {
              const active = pkg.styles.includes(col.slug);
              return (
                <button
                  key={col.slug}
                  type="button"
                  onClick={() => toggleStyle(col.slug)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                    active
                      ? "bg-toucan-charcoal text-white border-toucan-charcoal"
                      : "bg-gray-50 text-gray-700 border-gray-200"
                  }`}
                >
                  {active ? "✓ " : ""}
                  {col.badge}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. Hero & Gallery Photos */}
      <section className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 space-y-6 shadow-xs">
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <h2 className="text-lg font-black text-toucan-charcoal">
            2. Hero Banner &amp; Bento Gallery Photos
          </h2>
          <button
            type="button"
            onClick={() =>
              updateField("galleryImages", [
                ...pkg.galleryImages,
                { url: pkg.heroImage, caption: "New Itinerary Highlight", location: pkg.destinationName },
              ])
            }
            className="px-3.5 py-1.5 rounded-xl bg-toucan-charcoal text-white font-bold text-xs cursor-pointer"
          >
            + Add Gallery Photo
          </button>
        </div>

        <ImageUploadField
          label="Primary Hero Banner & Destination Card Thumbnail"
          value={pkg.heroImage}
          onChange={(url) => updateField("heroImage", url)}
          category="package"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
          {pkg.galleryImages.map((img, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-gray-50 border border-gray-200 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold text-toucan-charcoal">
                  Gallery Photo #{idx + 1} {idx === 0 ? "(Featured Large Tile)" : ""}
                </span>
                <div className="flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => updateField("heroImage", img.url)}
                    className="text-[11px] font-bold text-toucan-green hover:underline cursor-pointer"
                  >
                    Use as Card Thumbnail
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      updateField(
                        "galleryImages",
                        pkg.galleryImages.filter((_, i) => i !== idx)
                      )
                    }
                    className="text-xs font-bold text-red-600 hover:underline cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              </div>
              <ImageUploadField
                label="Image"
                value={img.url}
                onChange={(url) => {
                  const next = [...pkg.galleryImages];
                  next[idx] = { ...next[idx], url };
                  updateField("galleryImages", next);
                }}
                category="package"
                compact
              />
              <input
                type="text"
                value={img.location || ""}
                onChange={(e) => {
                  const next = [...pkg.galleryImages];
                  next[idx] = { ...next[idx], location: e.target.value };
                  updateField("galleryImages", next);
                }}
                placeholder="Location badge (e.g. Bangkok, Thailand)"
                className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs bg-white"
              />
              <input
                type="text"
                value={img.caption}
                onChange={(e) => {
                  const next = [...pkg.galleryImages];
                  next[idx] = { ...next[idx], caption: e.target.value };
                  updateField("galleryImages", next);
                }}
                placeholder="Photo caption"
                className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs bg-white"
              />
            </div>
          ))}
        </div>
      </section>

      {/* 3. Overview, Highlights & The 5 Cs */}
      <section className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 space-y-5 shadow-xs">
        <h2 className="text-lg font-black text-toucan-charcoal border-b border-gray-100 pb-3">
          3. Overview, Key Highlights &amp; The 5 Cs
        </h2>

        <div>
          <label className="block text-xs font-bold text-gray-700 mb-1">Overview Paragraph</label>
          <textarea
            rows={4}
            value={pkg.overview}
            onChange={(e) => updateField("overview", e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm"
          />
        </div>

        <div>
          <label className="block text-xs font-bold text-gray-700 mb-1">
            Key Highlights (one per line)
          </label>
          <textarea
            rows={5}
            value={pkg.highlights.join("\n")}
            onChange={(e) =>
              updateField(
                "highlights",
                e.target.value.split("\n").filter((line) => line.trim().length > 0)
              )
            }
            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-sm"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          {(["culture", "cuisine", "community", "content", "customisation"] as const).map((cKey) => (
            <div key={cKey} className={cKey === "customisation" ? "sm:col-span-2" : ""}>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-gray-600 mb-1">
                5 Cs — {cKey}
              </label>
              <input
                type="text"
                value={pkg.fiveCs[cKey]}
                onChange={(e) =>
                  updateField("fiveCs", { ...pkg.fiveCs, [cKey]: e.target.value })
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs sm:text-sm"
              />
            </div>
          ))}
        </div>
      </section>

      {/* 4. Day-by-Day Itinerary */}
      <section className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 space-y-5 shadow-xs">
        <div className="flex items-center justify-between border-b border-gray-100 pb-3">
          <h2 className="text-lg font-black text-toucan-charcoal">
            4. Day-by-Day Itinerary ({pkg.itinerary.length} Entries)
          </h2>
          <button
            type="button"
            onClick={() =>
              updateField("itinerary", [
                ...pkg.itinerary,
                {
                  day: pkg.itinerary.length + 1,
                  title: "New Day Title",
                  location: pkg.destinationName,
                  mealsIncluded: "Breakfast",
                  hotel: pkg.hotelCategory,
                  description: "Describe the day's guided tours and leisure time.",
                },
              ])
            }
            className="px-3.5 py-1.5 rounded-xl bg-toucan-charcoal text-white font-bold text-xs cursor-pointer"
          >
            + Add Day
          </button>
        </div>

        <div className="space-y-4">
          {pkg.itinerary.map((dayItem, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-gray-50 border border-gray-200 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-black uppercase text-toucan-charcoal">
                  Stop #{idx + 1}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    updateField(
                      "itinerary",
                      pkg.itinerary.filter((_, i) => i !== idx)
                    )
                  }
                  className="text-xs font-bold text-red-600 hover:underline cursor-pointer"
                >
                  Remove Day
                </button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
                <input
                  type="text"
                  value={String(dayItem.day)}
                  onChange={(e) => {
                    const next = [...pkg.itinerary];
                    next[idx] = { ...next[idx], day: e.target.value };
                    updateField("itinerary", next);
                  }}
                  placeholder="Day (e.g. 1 or 2-3)"
                  className="px-3 py-2 rounded-xl border border-gray-300 text-xs bg-white font-bold"
                />
                <input
                  type="text"
                  value={dayItem.title}
                  onChange={(e) => {
                    const next = [...pkg.itinerary];
                    next[idx] = { ...next[idx], title: e.target.value };
                    updateField("itinerary", next);
                  }}
                  placeholder="Day Title"
                  className="sm:col-span-3 px-3 py-2 rounded-xl border border-gray-300 text-xs bg-white font-bold"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <input
                  type="text"
                  value={dayItem.location}
                  onChange={(e) => {
                    const next = [...pkg.itinerary];
                    next[idx] = { ...next[idx], location: e.target.value };
                    updateField("itinerary", next);
                  }}
                  placeholder="Location"
                  className="px-3 py-2 rounded-xl border border-gray-300 text-xs bg-white"
                />
                <input
                  type="text"
                  value={dayItem.mealsIncluded}
                  onChange={(e) => {
                    const next = [...pkg.itinerary];
                    next[idx] = { ...next[idx], mealsIncluded: e.target.value };
                    updateField("itinerary", next);
                  }}
                  placeholder="Meals (e.g. Breakfast)"
                  className="px-3 py-2 rounded-xl border border-gray-300 text-xs bg-white"
                />
                <input
                  type="text"
                  value={dayItem.hotel}
                  onChange={(e) => {
                    const next = [...pkg.itinerary];
                    next[idx] = { ...next[idx], hotel: e.target.value };
                    updateField("itinerary", next);
                  }}
                  placeholder="Hotel"
                  className="px-3 py-2 rounded-xl border border-gray-300 text-xs bg-white"
                />
              </div>
              <textarea
                rows={2}
                value={dayItem.description}
                onChange={(e) => {
                  const next = [...pkg.itinerary];
                  next[idx] = { ...next[idx], description: e.target.value };
                  updateField("itinerary", next);
                }}
                className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs bg-white"
              />
            </div>
          ))}
        </div>
      </section>

      {/* 5. Inclusions & Exclusions */}
      <section className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-6 shadow-xs">
        <div>
          <label className="block text-xs font-extrabold uppercase tracking-wider text-toucan-green mb-2">
            What&apos;s Included (one per line)
          </label>
          <textarea
            rows={6}
            value={pkg.inclusions.join("\n")}
            onChange={(e) =>
              updateField(
                "inclusions",
                e.target.value.split("\n").filter((l) => l.trim().length > 0)
              )
            }
            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs sm:text-sm"
          />
        </div>
        <div>
          <label className="block text-xs font-extrabold uppercase tracking-wider text-gray-500 mb-2">
            What&apos;s Excluded (one per line)
          </label>
          <textarea
            rows={6}
            value={pkg.exclusions.join("\n")}
            onChange={(e) =>
              updateField(
                "exclusions",
                e.target.value.split("\n").filter((l) => l.trim().length > 0)
              )
            }
            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs sm:text-sm"
          />
        </div>
      </section>
    </div>
  );
}
