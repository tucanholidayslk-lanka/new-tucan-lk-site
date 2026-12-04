"use client";

import { useState, useEffect, useRef } from "react";
import type { MediaItem } from "@/lib/adminStore";
import { compressImageForUpload, safeParseJsonResponse } from "@/lib/compressImageClient";

export default function AdminMediaLibraryPage() {
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [storageMode, setStorageMode] = useState("local-hybrid");
  const [category, setCategory] = useState<MediaItem["category"]>("general");
  const [uploading, setUploading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    fetch("/api/upload", { cache: "no-store" })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d) {
          setMedia(d.media || []);
          setStorageMode(d.storageMode || "local-hybrid");
        }
      });
  }, []);

  const handleFilesSelected = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    setUploading(true);
    setError(null);

    try {
      const uploadedItems: MediaItem[] = [];
      for (const file of Array.from(files)) {
        const optimized = await compressImageForUpload(file, 1600, 0.82);
        const formData = new FormData();
        formData.append("file", optimized);
        formData.append("category", category);

        const res = await fetch("/api/upload", {
          method: "POST",
          body: formData,
        });
        const data = await safeParseJsonResponse(res);
        if (!res.ok) {
          throw new Error(String(data.error || `Failed uploading ${file.name}`));
        }
        if (data.mediaItem) uploadedItems.push(data.mediaItem as MediaItem);
      }
      setMedia((prev) => [...uploadedItems, ...prev]);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Remove this image from the media library?")) return;
    const res = await fetch(`/api/upload?id=${encodeURIComponent(id)}`, { method: "DELETE" });
    if (res.ok) {
      setMedia((prev) => prev.filter((m) => m.id !== id));
    }
  };

  const handleCopy = async (item: MediaItem) => {
    await navigator.clipboard.writeText(item.url);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-toucan-charcoal">
            Media &amp; Image Uploader ({media.length})
          </h1>
          <p className="text-xs sm:text-sm text-gray-600 mt-1">
            Upload photos for tour packages and destination hubs, then copy URLs with one click.
          </p>
        </div>
        <span className="text-xs font-extrabold uppercase tracking-wider px-3.5 py-2 rounded-xl bg-white border border-gray-200 text-toucan-charcoal self-start">
          Storage: {storageMode === "vercel-blob" ? "☁️ Vercel Blob Connected" : "💾 Local / Hybrid Active"}
        </span>
      </div>

      {/* Upload Drop Card */}
      <div className="bg-white rounded-3xl border-2 border-dashed border-toucan-yellow p-8 text-center space-y-4">
        <div className="flex justify-center gap-2">
          {(["package", "destination", "general"] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold uppercase cursor-pointer ${
                category === cat
                  ? "bg-toucan-charcoal text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              Tag: {cat}
            </button>
          ))}
        </div>

        <p className="text-sm font-bold text-toucan-charcoal">
          Select one or multiple JPEG, PNG, or WebP photos to upload
        </p>

        <div>
          <button
            type="button"
            disabled={uploading}
            onClick={() => fileRef.current?.click()}
            className="px-6 py-3.5 rounded-xl bg-toucan-yellow hover:bg-toucan-yellow-hover text-toucan-charcoal font-black text-sm cursor-pointer disabled:opacity-50"
          >
            {uploading ? "Uploading Images..." : "⬆ Choose Image Files"}
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            multiple
            onChange={(e) => handleFilesSelected(e.target.files)}
            className="hidden"
          />
        </div>

        {error && <p className="text-xs font-bold text-red-600">{error}</p>}
      </div>

      {/* Gallery Grid */}
      {media.length === 0 ? (
        <div className="bg-white rounded-3xl border border-gray-200 p-12 text-center text-sm text-gray-500">
          No uploaded media yet. Upload images here or directly inside any Package / Destination editor.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {media.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-3xl border border-gray-200 overflow-hidden shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="h-44 bg-gray-900 relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={item.url}
                    alt={item.filename}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-3 left-3 text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full bg-black/60 text-white">
                    {item.category}
                  </span>
                </div>
                <div className="p-4 space-y-1">
                  <p className="text-xs font-bold text-toucan-charcoal truncate">{item.filename}</p>
                  <p className="text-[11px] text-gray-400">
                    {new Date(item.uploadedAt).toLocaleString("en-GB")}
                  </p>
                </div>
              </div>

              <div className="p-3 border-t border-gray-100 flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopy(item)}
                  className="flex-1 py-2 px-3 rounded-xl bg-toucan-charcoal hover:bg-black text-white font-bold text-xs cursor-pointer"
                >
                  {copiedId === item.id ? "✓ Copied URL!" : "Copy Image URL"}
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(item.id)}
                  className="py-2 px-3 rounded-xl border border-red-200 text-red-600 hover:bg-red-50 font-bold text-xs cursor-pointer"
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
