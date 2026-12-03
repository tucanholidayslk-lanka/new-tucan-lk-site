"use client";

import { useState, useEffect } from "react";
import type { FixedDepartureRow } from "@/lib/collections";
import type { PackageDetail } from "@/lib/packages";

export default function AdminDeparturesPage() {
  const [rows, setRows] = useState<FixedDepartureRow[]>([]);
  const [packages, setPackages] = useState<PackageDetail[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    Promise.all([
      fetch("/api/departures", { cache: "no-store" }).then((r) => r.json()),
      fetch("/api/packages", { cache: "no-store" }).then((r) => r.json()),
    ])
      .then(([depData, pkgData]) => {
        if (Array.isArray(depData?.departures)) setRows(depData.departures);
        if (Array.isArray(pkgData?.packages)) setPackages(pkgData.packages);
      })
      .finally(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    setNotice(null);
    try {
      const res = await fetch("/api/departures", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ departures: rows }),
      });
      if (res.ok) {
        setNotice("Group departure calendar saved live!");
      }
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (!confirm("Reset departure calendar to default 2026/2027 schedule?")) return;
    const res = await fetch("/api/departures", { method: "DELETE" });
    const data = await res.json();
    if (res.ok && Array.isArray(data.departures)) {
      setRows(data.departures);
      setNotice("Reverted to default calendar.");
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-toucan-charcoal">
            Group Departure Calendar (2026 / 2027)
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 mt-1">
            Manage escorted Colombo (CMB) group departure dates, LKR fares, and seat availability badges.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() =>
              setRows([
                ...rows,
                {
                  month: "April 2027 (Avurudu)",
                  departureDate: "14 Apr 2027",
                  tourName: packages[0]?.name || "Bangkok & Pattaya 5-Day Escape",
                  packageSlug: packages[0]?.slug || "bangkok-pattaya-5-day-shopping-escape",
                  duration: "5D / 4N",
                  priceLkr: "LKR 239,000",
                  tourLeader: "Sri Lankan Tour Manager",
                  status: "Available",
                },
              ])
            }
            className="px-4 py-2.5 rounded-xl bg-toucan-charcoal text-white font-bold text-xs cursor-pointer"
          >
            + Add Departure Row
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="px-4 py-2.5 rounded-xl border border-gray-300 bg-white text-gray-700 font-bold text-xs cursor-pointer"
          >
            Reset Default
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="px-5 py-2.5 rounded-xl bg-toucan-yellow hover:bg-toucan-yellow-hover text-toucan-charcoal font-black text-xs sm:text-sm cursor-pointer"
          >
            {saving ? "Saving..." : "💾 Save Calendar"}
          </button>
        </div>
      </div>

      {notice && (
        <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs sm:text-sm font-bold">
          ✓ {notice}
        </div>
      )}

      {loading ? (
        <div className="py-12 text-center text-xs font-bold text-gray-400">Loading calendar...</div>
      ) : (
        <div className="space-y-4">
          {rows.map((row, idx) => (
            <div
              key={idx}
              className="bg-white rounded-2xl border border-gray-200 p-4 sm:p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3 items-center shadow-xs"
            >
              <input
                type="text"
                value={row.departureDate}
                onChange={(e) => {
                  const next = [...rows];
                  next[idx] = { ...next[idx], departureDate: e.target.value };
                  setRows(next);
                }}
                placeholder="Date (e.g. 19 Dec 2026)"
                className="px-3 py-2 rounded-xl border border-gray-300 text-xs font-bold"
              />
              <input
                type="text"
                value={row.month}
                onChange={(e) => {
                  const next = [...rows];
                  next[idx] = { ...next[idx], month: e.target.value };
                  setRows(next);
                }}
                placeholder="Season / Month"
                className="px-3 py-2 rounded-xl border border-gray-300 text-xs"
              />
              <select
                value={row.packageSlug}
                onChange={(e) => {
                  const found = packages.find((p) => p.slug === e.target.value);
                  const next = [...rows];
                  next[idx] = {
                    ...next[idx],
                    packageSlug: e.target.value,
                    tourName: found?.name || next[idx].tourName,
                  };
                  setRows(next);
                }}
                className="lg:col-span-2 px-3 py-2 rounded-xl border border-gray-300 text-xs bg-white font-semibold"
              >
                {packages.map((p) => (
                  <option key={p.slug} value={p.slug}>
                    {p.name}
                  </option>
                ))}
              </select>
              <input
                type="text"
                value={row.priceLkr}
                onChange={(e) => {
                  const next = [...rows];
                  next[idx] = { ...next[idx], priceLkr: e.target.value };
                  setRows(next);
                }}
                placeholder="LKR 249,000"
                className="px-3 py-2 rounded-xl border border-gray-300 text-xs font-bold"
              />
              <select
                value={row.status}
                onChange={(e) => {
                  const next = [...rows];
                  next[idx] = {
                    ...next[idx],
                    status: e.target.value as FixedDepartureRow["status"],
                  };
                  setRows(next);
                }}
                className="px-3 py-2 rounded-xl border border-gray-300 text-xs bg-white font-bold"
              >
                <option value="Available">Available</option>
                <option value="Filling Fast">Filling Fast</option>
                <option value="Last 4 Seats">Last 4 Seats</option>
              </select>
              <div className="flex items-center justify-between gap-2">
                <input
                  type="text"
                  value={row.duration}
                  onChange={(e) => {
                    const next = [...rows];
                    next[idx] = { ...next[idx], duration: e.target.value };
                    setRows(next);
                  }}
                  placeholder="5D / 4N"
                  className="w-20 px-2.5 py-2 rounded-xl border border-gray-300 text-xs"
                />
                <button
                  type="button"
                  onClick={() => setRows(rows.filter((_, i) => i !== idx))}
                  className="text-xs font-bold text-red-600 hover:underline cursor-pointer"
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
