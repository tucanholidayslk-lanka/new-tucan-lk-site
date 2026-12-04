"use client";

import { useState, useEffect } from "react";
import type { EnquiryRecord, EnquiryStatus } from "@/lib/adminStore";

const STATUS_OPTIONS: EnquiryStatus[] = ["new", "contacted", "quoted", "booked", "archived"];

const STATUS_BADGE: Record<EnquiryStatus, string> = {
  new: "bg-amber-100 text-amber-900 border-amber-300",
  contacted: "bg-blue-100 text-blue-900 border-blue-300",
  quoted: "bg-purple-100 text-purple-900 border-purple-300",
  booked: "bg-emerald-100 text-emerald-900 border-emerald-300",
  archived: "bg-gray-100 text-gray-600 border-gray-300",
};

export default function AdminEnquiriesPage() {
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState<"all" | EnquiryStatus>("all");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<EnquiryRecord | null>(null);
  const [notesDraft, setNotesDraft] = useState("");
  const [saving, setSaving] = useState(false);
  const [resendActive, setResendActive] = useState(false);
  const [emailReplyBody, setEmailReplyBody] = useState("");
  const [sendingEmail, setSendingEmail] = useState(false);
  const [emailStatusMsg, setEmailStatusMsg] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/email", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d) setResendActive(Boolean(d.configured));
      })
      .catch(() => {});

    fetch("/api/enquiries", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (Array.isArray(d?.enquiries)) {
          setEnquiries(d.enquiries);
          if (d.enquiries.length > 0) {
            setSelected(d.enquiries[0]);
            setNotesDraft(d.enquiries[0].adminNotes || "");
          }
        }
      })
      .finally(() => setLoading(false));
  }, []);

  const filtered = enquiries.filter((e) => {
    const matchStatus = statusFilter === "all" || e.status === statusFilter;
    const q = search.trim().toLowerCase();
    const matchQ =
      !q ||
      e.name.toLowerCase().includes(q) ||
      e.phone.toLowerCase().includes(q) ||
      e.email.toLowerCase().includes(q) ||
      e.destination.toLowerCase().includes(q) ||
      e.referenceId.toLowerCase().includes(q);
    return matchStatus && matchQ;
  });

  const handleUpdate = async (id: string, patch: { status?: EnquiryStatus; adminNotes?: string }) => {
    setSaving(true);
    try {
      const res = await fetch(`/api/enquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(patch),
      });
      if (res.ok) {
        const data = await res.json();
        const updated = data.enquiry as EnquiryRecord;
        setEnquiries((prev) => prev.map((item) => (item.id === id ? updated : item)));
        if (selected?.id === id) setSelected(updated);
      }
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Permanently delete this enquiry?")) return;
    const res = await fetch(`/api/enquiries/${id}`, { method: "DELETE" });
    if (res.ok) {
      const remaining = enquiries.filter((e) => e.id !== id);
      setEnquiries(remaining);
      if (selected?.id === id) {
        setSelected(remaining[0] || null);
        setNotesDraft(remaining[0]?.adminNotes || "");
      }
    }
  };

  const handleExportCsv = () => {
    const headers = [
      "Reference",
      "Created At",
      "Name",
      "Phone",
      "Email",
      "Destination",
      "Travel Month",
      "Pax",
      "Source",
      "Status",
      "Customer Notes",
      "Admin Notes",
    ];
    const rows = filtered.map((e) =>
      [
        e.referenceId,
        e.createdAt,
        e.name,
        e.phone,
        e.email,
        e.destination,
        e.travelMonth || "",
        e.pax || "",
        e.source || "",
        e.status,
        e.notes || "",
        e.adminNotes || "",
      ]
        .map((cell) => `"${String(cell).replace(/"/g, '""')}"`)
        .join(",")
    );
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `tucan-lk-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const buildCustomerWhatsapp = (enq: EnquiryRecord) => {
    const digits = enq.phone.replace(/[^0-9]/g, "");
    const normalized = digits.startsWith("0") ? `94${digits.slice(1)}` : digits;
    const text = `Ayubowan ${enq.name}! This is Tucan Holidays Colombo Desk regarding your enquiry (${enq.referenceId}) for ${enq.destination}.`;
    return `https://wa.me/${normalized}?text=${encodeURIComponent(text)}`;
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-toucan-charcoal">
            Customer Enquiries CRM
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 mt-1">
            Review quote requests, update booking pipeline status, record agent notes, and message leads on WhatsApp.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <span
            className={`px-3 py-2 rounded-xl text-xs font-extrabold border ${
              resendActive
                ? "bg-emerald-50 text-emerald-800 border-emerald-200"
                : "bg-amber-50 text-amber-800 border-amber-200"
            }`}
          >
            {resendActive ? "📧 Resend Connected" : "⚠️ Set RESEND_API_KEY"}
          </span>
          <button
            type="button"
            onClick={handleExportCsv}
            disabled={filtered.length === 0}
            className="px-4 py-2.5 rounded-xl bg-toucan-charcoal hover:bg-black text-white font-bold text-xs cursor-pointer disabled:opacity-40"
          >
            ⬇ Export CSV ({filtered.length})
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white p-4 rounded-3xl border border-gray-200 shadow-xs flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search name, phone, reference ID, or destination..."
          className="flex-1 px-4 py-2.5 rounded-xl border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-toucan-yellow"
        />
        <div className="flex flex-wrap gap-1.5">
          {(["all", ...STATUS_OPTIONS] as const).map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setStatusFilter(st)}
              className={`px-3 py-2 rounded-xl text-xs font-extrabold uppercase tracking-wider cursor-pointer transition-colors ${
                statusFilter === st
                  ? "bg-toucan-charcoal text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {/* Master-Detail Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-xs">
          {loading ? (
            <div className="p-12 text-center text-xs font-bold text-gray-400">
              Loading leads...
            </div>
          ) : filtered.length === 0 ? (
            <div className="p-12 text-center text-sm text-gray-500">
              No enquiries match the current filter.
            </div>
          ) : (
            <div className="divide-y divide-gray-100 max-h-[650px] overflow-y-auto">
              {filtered.map((item) => {
                const isSelected = selected?.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setSelected(item);
                      setNotesDraft(item.adminNotes || "");
                    }}
                    className={`w-full text-left p-4 sm:p-5 transition-colors flex items-start justify-between gap-4 cursor-pointer ${
                      isSelected ? "bg-toucan-cream" : "hover:bg-gray-50"
                    }`}
                  >
                    <div className="space-y-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-extrabold text-sm text-toucan-charcoal">
                          {item.name}
                        </span>
                        <span className="text-[11px] font-mono text-gray-500">
                          {item.referenceId}
                        </span>
                        {item.source && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white border border-gray-200 text-gray-600">
                            {item.source}
                          </span>
                        )}
                      </div>
                      <p className="text-xs font-bold text-toucan-green truncate">
                        {item.destination}
                      </p>
                      <p className="text-xs text-gray-500">
                        {item.phone || item.email} • {item.pax || "Pax TBD"} •{" "}
                        {new Date(item.createdAt).toLocaleString("en-GB")}
                      </p>
                    </div>
                    <span
                      className={`text-[10px] font-black uppercase px-2.5 py-1 rounded-full border shrink-0 ${
                        STATUS_BADGE[item.status]
                      }`}
                    >
                      {item.status}
                    </span>
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right Detail Panel */}
        <div className="lg:col-span-5 bg-white rounded-3xl border border-gray-200 p-6 sm:p-7 shadow-xs">
          {!selected ? (
            <p className="text-sm text-gray-500 text-center py-10">
              Select an enquiry on the left to inspect and update.
            </p>
          ) : (
            <div className="space-y-5">
              <div className="flex items-start justify-between gap-3 border-b border-gray-100 pb-4">
                <div>
                  <span className="text-xs font-mono text-gray-500">{selected.referenceId}</span>
                  <h2 className="text-xl font-black text-toucan-charcoal">{selected.name}</h2>
                  <p className="text-xs text-gray-500 mt-0.5">
                    Submitted {new Date(selected.createdAt).toLocaleString("en-GB")}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleDelete(selected.id)}
                  className="text-xs font-bold text-red-600 hover:underline cursor-pointer"
                >
                  Delete
                </button>
              </div>

              <div className="space-y-2 text-xs sm:text-sm bg-toucan-cream/70 p-4 rounded-2xl border border-gray-200/80">
                <p>
                  <strong className="text-toucan-charcoal">Trip / Enquiry:</strong>{" "}
                  {selected.destination}
                </p>
                <p>
                  <strong className="text-toucan-charcoal">Phone / WhatsApp:</strong>{" "}
                  {selected.phone || "—"}
                </p>
                <p>
                  <strong className="text-toucan-charcoal">Email:</strong> {selected.email || "—"}
                </p>
                <p>
                  <strong className="text-toucan-charcoal">Travellers:</strong>{" "}
                  {selected.pax || "—"}
                </p>
                <p>
                  <strong className="text-toucan-charcoal">Preferred Dates:</strong>{" "}
                  {selected.travelMonth || "Flexible"}
                </p>
                {selected.notes && (
                  <p className="pt-2 border-t border-gray-200/80">
                    <strong className="text-toucan-charcoal block mb-0.5">Customer Notes:</strong>
                    <span className="text-gray-700">{selected.notes}</span>
                  </p>
                )}
              </div>

              {selected.phone && (
                <a
                  href={buildCustomerWhatsapp(selected)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-extrabold text-xs sm:text-sm text-center transition-colors"
                >
                  💬 Reply to {selected.name} on WhatsApp
                </a>
              )}

              {selected.email && (
                <div className="space-y-2 p-4 rounded-2xl bg-gray-50 border border-gray-200">
                  <label className="block text-xs font-extrabold uppercase tracking-wider text-toucan-charcoal">
                    📧 Send Email Quote via Resend ({selected.email})
                  </label>
                  <textarea
                    rows={3}
                    value={emailReplyBody}
                    onChange={(e) => setEmailReplyBody(e.target.value)}
                    placeholder={`Write your LKR quote or follow-up message for ${selected.name}...`}
                    className="w-full px-3 py-2 rounded-xl border border-gray-300 text-xs bg-white focus:outline-none focus:ring-2 focus:ring-toucan-yellow"
                  />
                  {emailStatusMsg && (
                    <p className="text-xs font-bold text-emerald-700">{emailStatusMsg}</p>
                  )}
                  <button
                    type="button"
                    disabled={sendingEmail || !emailReplyBody.trim()}
                    onClick={async () => {
                      setSendingEmail(true);
                      setEmailStatusMsg(null);
                      try {
                        const res = await fetch("/api/email", {
                          method: "POST",
                          headers: { "Content-Type": "application/json" },
                          body: JSON.stringify({
                            to: selected.email,
                            customerName: selected.name,
                            referenceId: selected.referenceId,
                            subject: `Tucan Holidays Quote (${selected.referenceId}) — ${selected.destination}`,
                            message: emailReplyBody,
                          }),
                        });
                        const data = await res.json();
                        if (!res.ok) {
                          setEmailStatusMsg(`Error: ${data.error || "Failed to send"}`);
                        } else {
                          setEmailStatusMsg("✓ Email sent via Resend!");
                          setEmailReplyBody("");
                          if (selected.status === "new") {
                            handleUpdate(selected.id, { status: "quoted" });
                          }
                        }
                      } finally {
                        setSendingEmail(false);
                      }
                    }}
                    className="w-full py-2 px-4 rounded-xl bg-toucan-charcoal hover:bg-black text-white font-bold text-xs cursor-pointer disabled:opacity-40"
                  >
                    {sendingEmail ? "Sending Email..." : "Send Branded Email Reply →"}
                  </button>
                </div>
              )}

              <div>
                <label className="block text-xs font-extrabold uppercase tracking-wider text-gray-500 mb-2">
                  Pipeline Status
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {STATUS_OPTIONS.map((st) => (
                    <button
                      key={st}
                      type="button"
                      disabled={saving}
                      onClick={() => handleUpdate(selected.id, { status: st })}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold uppercase cursor-pointer border transition-colors ${
                        selected.status === st
                          ? "bg-toucan-charcoal text-white border-toucan-charcoal"
                          : "bg-white text-gray-700 border-gray-200 hover:bg-gray-50"
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2 pt-2 border-t border-gray-100">
                <label className="block text-xs font-extrabold uppercase tracking-wider text-gray-500">
                  Internal Colombo / London Agent Notes
                </label>
                <textarea
                  rows={3}
                  value={notesDraft}
                  onChange={(e) => setNotesDraft(e.target.value)}
                  placeholder="Record quoted LKR fare, flight PNR hold, visa status..."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-toucan-yellow"
                />
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => handleUpdate(selected.id, { adminNotes: notesDraft })}
                  className="w-full py-2.5 px-4 rounded-xl bg-toucan-yellow hover:bg-toucan-yellow-hover text-toucan-charcoal font-extrabold text-xs cursor-pointer"
                >
                  {saving ? "Saving..." : "Save Agent Notes"}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
