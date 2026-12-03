"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { destinations } from "@/lib/destinations";
import { LKR_BRACKETS, type LkrBracket } from "@/lib/siteConfig";
import ImageUploadField from "@/components/admin/ImageUploadField";

export default function AdminNewPackagePage() {
  const router = useRouter();
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [destSlug, setDestSlug] = useState(destinations[0].slug);
  const [duration, setDuration] = useState("5 Days / 4 Nights");
  const [numericPriceLkr, setNumericPriceLkr] = useState("225000");
  const [lkrBracket, setLkrBracket] = useState<Exclude<LkrBracket["id"], "all">>("150k-250k");
  const [depositLkr, setDepositLkr] = useState("LKR 45,000 pp");
  const [tagline, setTagline] = useState("");
  const [heroImage, setHeroImage] = useState(destinations[0].heroImage);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleNameChange = (val: string) => {
    setName(val);
    setSlug(
      val
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/(^-|-$)/g, "")
    );
  };

  const handleDestChange = (nextSlug: string) => {
    setDestSlug(nextSlug);
    const found = destinations.find((d) => d.slug === nextSlug);
    if (found) setHeroImage(found.heroImage);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    setError(null);
    try {
      const destObj = destinations.find((d) => d.slug === destSlug);
      const num = Number(numericPriceLkr.replace(/[^0-9]/g, "")) || 200000;
      const res = await fetch("/api/packages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          slug,
          tagline,
          destinationSlug: destSlug,
          destinationName: destObj?.shortName || "Outbound",
          duration,
          numericPriceLkr: num,
          startingPriceLkr: `LKR ${num.toLocaleString("en-US")}`,
          lkrBracket,
          depositLkr,
          heroImage,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not create package.");
      } else {
        router.push(`/admin/packages/${data.package.slug}`);
      }
    } catch {
      setError("Network error while creating package.");
    } finally {
      setCreating(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <Link href="/admin/packages" className="text-xs font-bold text-toucan-green hover:underline">
            ← Back to Tour Packages
          </Link>
          <h1 className="text-2xl sm:text-3xl font-black text-toucan-charcoal mt-1">
            Create New Outbound Tour Package
          </h1>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 shadow-sm space-y-5">
        {error && (
          <div className="p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs font-bold text-red-700">
            {error}
          </div>
        )}

        <div>
          <label className="block text-xs font-bold text-gray-700 mb-1">Package Title *</label>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => handleNameChange(e.target.value)}
            placeholder="e.g. Phuket & Krabi 6-Day Island Escape"
            className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">URL Slug *</label>
            <input
              type="text"
              required
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm font-mono"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Destination Hub</label>
            <select
              value={destSlug}
              onChange={(e) => handleDestChange(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm bg-white"
            >
              {destinations.map((d) => (
                <option key={d.slug} value={d.slug}>
                  {d.shortName}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">
              Starting Price (Numbers in LKR)
            </label>
            <input
              type="number"
              required
              value={numericPriceLkr}
              onChange={(e) => setNumericPriceLkr(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">LKR Bracket</label>
            <select
              value={lkrBracket}
              onChange={(e) => setLkrBracket(e.target.value as Exclude<LkrBracket["id"], "all">)}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm bg-white"
            >
              {LKR_BRACKETS.filter((b) => b.id !== "all").map((b) => (
                <option key={b.id} value={b.id}>
                  {b.shortLabel}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Duration</label>
            <input
              type="text"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Deposit Text</label>
            <input
              type="text"
              value={depositLkr}
              onChange={(e) => setDepositLkr(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-700 mb-1">Short Tagline</label>
            <input
              type="text"
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              placeholder="Direct CMB flights, island hopping & 4★ beach resort"
              className="w-full px-4 py-2.5 rounded-xl border border-gray-300 text-sm"
            />
          </div>
        </div>

        <ImageUploadField
          label="Hero Banner Image"
          value={heroImage}
          onChange={setHeroImage}
          category="package"
        />

        <button
          type="submit"
          disabled={creating}
          className="w-full py-3.5 px-6 rounded-xl bg-toucan-yellow hover:bg-toucan-yellow-hover text-toucan-charcoal font-black text-sm cursor-pointer"
        >
          {creating ? "Creating Package..." : "Create Package & Continue to Full Itinerary Editor →"}
        </button>
      </form>
    </div>
  );
}
