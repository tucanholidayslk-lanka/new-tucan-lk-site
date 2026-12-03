"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import type { EnquiryRecord, MediaItem } from "@/lib/adminStore";
import type { PackageDetail } from "@/lib/packages";
import type { DestinationHub } from "@/lib/destinations";

export default function AdminDashboardPage() {
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [packages, setPackages] = useState<PackageDetail[]>([]);
  const [destinations, setDestinations] = useState<DestinationHub[]>([]);
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [overriddenPkgCount, setOverriddenPkgCount] = useState(0);
  const [overriddenDestCount, setOverriddenDestCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const [enqRes, pkgRes, destRes, mediaRes] = await Promise.all([
          fetch("/api/enquiries", { cache: "no-store" }).catch(() => null),
          fetch("/api/packages", { cache: "no-store" }).catch(() => null),
          fetch("/api/destinations", { cache: "no-store" }).catch(() => null),
          fetch("/api/upload", { cache: "no-store" }).catch(() => null),
        ]);

        if (enqRes?.ok) {
          const d = await enqRes.json();
          if (Array.isArray(d.enquiries)) setEnquiries(d.enquiries);
        }
        if (pkgRes?.ok) {
          const d = await pkgRes.json();
          if (Array.isArray(d.packages)) setPackages(d.packages);
          setOverriddenPkgCount(
            (d.overriddenSlugs?.length || 0) + (d.customSlugs?.length || 0)
          );
        }
        if (destRes?.ok) {
          const d = await destRes.json();
          if (Array.isArray(d.destinations)) setDestinations(d.destinations);
          setOverriddenDestCount(d.overriddenSlugs?.length || 0);
        }
        if (mediaRes?.ok) {
          const d = await mediaRes.json();
          if (Array.isArray(d.media)) setMedia(d.media);
        }
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  const countNew = enquiries.filter((e) => e.status === "new").length;
  const countContacted = enquiries.filter((e) => e.status === "contacted").length;
  const countQuoted = enquiries.filter((e) => e.status === "quoted").length;
  const countBooked = enquiries.filter((e) => e.status === "booked").length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10 space-y-10">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-toucan-charcoal via-toucan-charcoal to-[#042625] text-white p-6 sm:p-10 rounded-3xl shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-6 border-b-4 border-toucan-yellow">
        <div>
          <span className="text-xs font-black uppercase tracking-wider text-toucan-yellow px-3 py-1 rounded-full bg-white/10 inline-block mb-3 border border-white/15">
            Tucan Holidays Sri Lanka CMS
          </span>
          <h1 className="text-2xl sm:text-4xl font-black tracking-tight text-white">
            Colombo Outbound Operations Portal
          </h1>
          <p className="mt-2 text-xs sm:text-sm text-gray-300 max-w-2xl leading-relaxed">
            Edit LKR tour packages, itineraries, and photos; upload destination hub images; update group tour departure dates; and manage customer enquiries in real time.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 shrink-0">
          <Link
            href="/admin/packages/new"
            className="px-5 py-3 rounded-xl bg-toucan-yellow hover:bg-toucan-yellow-hover text-toucan-charcoal font-black text-xs uppercase tracking-wider shadow-lg transition-all text-center"
          >
            + Add New Package
          </Link>
          <Link
            href="/admin/media"
            className="px-5 py-3 rounded-xl bg-white/15 hover:bg-white/25 text-white font-extrabold text-xs uppercase tracking-wider shadow-lg transition-all text-center border border-white/20"
          >
            🖼️ Upload Images
          </Link>
        </div>
      </div>

      {/* 4 Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
        <Link
          href="/admin/packages"
          className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm hover:shadow-lg transition-all group"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
              Tour Packages
            </span>
            <span className="text-2xl">📦</span>
          </div>
          <span className="text-3xl sm:text-4xl font-black text-toucan-charcoal block group-hover:text-toucan-green">
            {packages.length || 12}
          </span>
          <span className="text-[11px] text-gray-500 mt-1 block">
            {overriddenPkgCount > 0
              ? `${overriddenPkgCount} customized in CMS →`
              : "All LKR packages active →"}
          </span>
        </Link>

        <Link
          href="/admin/destinations"
          className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm hover:shadow-lg transition-all group"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
              Destination Hubs
            </span>
            <span className="text-2xl">🌏</span>
          </div>
          <span className="text-3xl sm:text-4xl font-black text-toucan-charcoal block group-hover:text-toucan-green">
            {destinations.length || 10}
          </span>
          <span className="text-[11px] text-gray-500 mt-1 block">
            {overriddenDestCount > 0
              ? `${overriddenDestCount} hubs updated →`
              : "Hero & gallery photos →"}
          </span>
        </Link>

        <Link
          href="/admin/media"
          className="bg-white p-6 rounded-3xl border border-gray-200 shadow-sm hover:shadow-lg transition-all group"
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold uppercase tracking-wider text-gray-500">
              Uploaded Media
            </span>
            <span className="text-2xl">🖼️</span>
          </div>
          <span className="text-3xl sm:text-4xl font-black text-toucan-charcoal block group-hover:text-toucan-green">
            {media.length}
          </span>
          <span className="text-[11px] text-gray-500 mt-1 block">
            Upload &amp; copy image URLs →
          </span>
        </Link>

        <Link
          href="/admin/enquiries"
          className={`p-6 rounded-3xl border shadow-sm hover:shadow-lg transition-all ${
            countNew > 0
              ? "bg-amber-50 border-amber-300 ring-2 ring-amber-400"
              : "bg-white border-gray-200"
          }`}
        >
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-extrabold uppercase tracking-wider text-amber-800">
              New Enquiries
            </span>
            <span className="text-2xl">📬</span>
          </div>
          <span className="text-3xl sm:text-4xl font-black text-amber-900 block">
            {countNew}
          </span>
          <span className="text-[11px] text-amber-700 mt-1 block font-semibold">
            {countContacted} contacted • {countQuoted} quoted • {countBooked} booked
          </span>
        </Link>
      </div>

      {/* Quick Management Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 sm:p-7 rounded-3xl border border-gray-200 shadow-sm flex flex-col justify-between space-y-4">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-toucan-cream border border-gray-200 flex items-center justify-center text-2xl mb-4">
              📦
            </div>
            <h2 className="text-xl font-black text-toucan-charcoal">
              Tour Packages &amp; Itineraries
            </h2>
            <p className="text-xs text-gray-600 mt-1 leading-relaxed">
              Update LKR prices, deposits, CMB flight notes, The 5 Cs, day-by-day expandable schedules, inclusions/exclusions, and upload hero/gallery images.
            </p>
          </div>
          <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
            <Link href="/admin/packages/new" className="text-xs font-bold text-toucan-green hover:underline">
              + Create Package
            </Link>
            <Link
              href="/admin/packages"
              className="px-4 py-2 rounded-xl bg-toucan-charcoal hover:bg-black text-white text-xs font-bold transition-colors"
            >
              Manage Packages →
            </Link>
          </div>
        </div>

        <div className="bg-white p-6 sm:p-7 rounded-3xl border border-gray-200 shadow-sm flex flex-col justify-between space-y-4">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-toucan-cream border border-gray-200 flex items-center justify-center text-2xl mb-4">
              🌏
            </div>
            <h2 className="text-xl font-black text-toucan-charcoal">
              Destination Page Photos &amp; Info
            </h2>
            <p className="text-xs text-gray-600 mt-1 leading-relaxed">
              Upload new hero banners and highlight gallery photos for Thailand, Malaysia, Singapore, Dubai, Maldives, Vietnam, Bali, India, Baku &amp; Europe.
            </p>
          </div>
          <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
            <span className="text-xs font-bold text-gray-400">10 Hubs</span>
            <Link
              href="/admin/destinations"
              className="px-4 py-2 rounded-xl bg-toucan-yellow hover:bg-toucan-yellow-hover text-toucan-charcoal text-xs font-black transition-colors"
            >
              Edit Destinations →
            </Link>
          </div>
        </div>

        <div className="bg-white p-6 sm:p-7 rounded-3xl border border-gray-200 shadow-sm flex flex-col justify-between space-y-4">
          <div>
            <div className="w-12 h-12 rounded-2xl bg-toucan-cream border border-gray-200 flex items-center justify-center text-2xl mb-4">
              🗓️
            </div>
            <h2 className="text-xl font-black text-toucan-charcoal">
              Group Calendar &amp; Leads CRM
            </h2>
            <p className="text-xs text-gray-600 mt-1 leading-relaxed">
              Update Avurudu &amp; December escorted group tour seats, track incoming Colombo quote requests, add internal agent notes, and reply on WhatsApp.
            </p>
          </div>
          <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
            <Link href="/admin/departures" className="text-xs font-bold text-toucan-green hover:underline">
              Edit Calendar
            </Link>
            <Link
              href="/admin/enquiries"
              className="px-4 py-2 rounded-xl bg-toucan-charcoal hover:bg-black text-white text-xs font-bold transition-colors"
            >
              Open CRM →
            </Link>
          </div>
        </div>
      </div>

      {/* Quick Destination Image Shortcuts */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-200 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-100 pb-4">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-toucan-green">
              Quick Destination Editor
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-toucan-charcoal">
              Upload Destination Hub Images
            </h2>
          </div>
          <Link href="/admin/destinations" className="text-xs font-extrabold text-toucan-green hover:underline">
            View All 10 Destinations →
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {destinations.slice(0, 5).map((dest) => (
            <Link
              key={dest.slug}
              href={`/admin/destinations/${dest.slug}`}
              className="group rounded-2xl overflow-hidden border border-gray-200 bg-gray-50 hover:shadow-md transition-all"
            >
              <div className="h-28 bg-gray-900 relative overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={dest.heroImage}
                  alt={dest.shortName}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-3">
                <p className="font-extrabold text-xs text-toucan-charcoal">{dest.shortName}</p>
                <p className="text-[11px] text-toucan-green font-bold mt-0.5">Edit Photos &amp; Info →</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Enquiries Preview */}
      <div className="bg-white p-6 sm:p-8 rounded-3xl border border-gray-200 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-gray-100 pb-4">
          <div>
            <span className="text-xs font-black uppercase tracking-wider text-amber-800 px-2.5 py-0.5 rounded-full bg-amber-100 inline-block mb-1">
              Recent Leads
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-toucan-charcoal">
              Latest Customer Enquiries ({enquiries.length})
            </h2>
          </div>
          <Link href="/admin/enquiries" className="text-xs font-extrabold text-toucan-green hover:underline">
            Open Full Enquiries CRM →
          </Link>
        </div>

        {loading ? (
          <div className="py-10 text-center text-xs font-bold text-gray-400">
            Loading enquiries...
          </div>
        ) : enquiries.length === 0 ? (
          <div className="py-10 text-center text-xs text-gray-500">
            No enquiries submitted yet. Test any quote form on the website and leads will appear here immediately!
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-gray-50 text-gray-500 uppercase text-[10px] font-black tracking-wider">
                <tr>
                  <th className="py-3 px-4">Ref &amp; Date</th>
                  <th className="py-3 px-4">Customer</th>
                  <th className="py-3 px-4">Trip / Subject</th>
                  <th className="py-3 px-4">Pax &amp; Dates</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {enquiries.slice(0, 6).map((e) => (
                  <tr key={e.id} className="hover:bg-gray-50/70">
                    <td className="py-3.5 px-4 whitespace-nowrap">
                      <span className="font-bold text-toucan-charcoal block">{e.referenceId}</span>
                      <span className="text-[11px] text-gray-400">
                        {new Date(e.createdAt).toLocaleDateString("en-GB")}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-bold text-toucan-charcoal">
                      {e.name}
                      <span className="block text-[11px] font-normal text-gray-500">{e.phone || e.email}</span>
                    </td>
                    <td className="py-3.5 px-4 font-semibold text-toucan-charcoal">{e.destination}</td>
                    <td className="py-3.5 px-4 text-gray-600">
                      {e.pax || "—"} • {e.travelMonth || "Flexible"}
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="text-[10px] font-black uppercase px-2.5 py-1 rounded-full bg-toucan-cream text-toucan-charcoal border border-gray-200">
                        {e.status}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right">
                      <Link href="/admin/enquiries" className="text-toucan-green font-extrabold hover:underline">
                        Manage →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
