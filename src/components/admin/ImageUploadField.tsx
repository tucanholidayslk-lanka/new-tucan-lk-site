"use client";

import { useRef, useState } from "react";
import { compressImageForUpload, safeParseJsonResponse } from "@/lib/compressImageClient";

interface ImageUploadFieldProps {
  label: string;
  value: string;
  onChange: (newUrl: string) => void;
  category?: "package" | "destination" | "general";
  compact?: boolean;
}

export default function ImageUploadField({
  label,
  value,
  onChange,
  category = "general",
  compact = false,
}: ImageUploadFieldProps) {
  const fileRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = async (file: File | null) => {
    if (!file) return;
    setUploading(true);
    setError(null);
    try {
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
        throw new Error(String(data.error || "Upload failed."));
      }
      onChange(String(data.url || ""));
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const isInlineBase64 = value.startsWith("data:image/");

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <label className="text-xs font-extrabold uppercase tracking-wider text-gray-600">
          {label}
        </label>
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          disabled={uploading}
          className="px-3 py-1.5 rounded-xl bg-toucan-yellow hover:bg-toucan-yellow-hover text-toucan-charcoal font-extrabold text-xs cursor-pointer disabled:opacity-50"
        >
          {uploading ? "Optimizing & Uploading..." : "⬆ Upload Image File"}
        </button>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          onChange={(e) => handleFileChange(e.target.files?.[0] || null)}
          className="hidden"
        />
      </div>

      <div className={`flex flex-col ${compact ? "" : "sm:flex-row"} gap-3 items-stretch`}>
        {value && (
          <div
            className={`${
              compact ? "h-32 w-full" : "h-24 sm:w-40 shrink-0"
            } rounded-2xl overflow-hidden bg-gray-900 border border-gray-200`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={value} alt={label} className="w-full h-full object-cover" />
          </div>
        )}
        <div className="flex-1 flex flex-col justify-center gap-1.5">
          <input
            type="text"
            value={isInlineBase64 ? "[Uploaded Optimized WebP Image]" : value}
            readOnly={isInlineBase64}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Paste image URL or click 'Upload Image File'..."
            className="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-toucan-yellow"
          />
          {isInlineBase64 && (
            <button
              type="button"
              onClick={() => onChange("")}
              className="text-[11px] font-bold text-gray-500 hover:text-red-600 self-start cursor-pointer"
            >
              Clear uploaded image &amp; paste URL instead
            </button>
          )}
          {error && <p className="text-xs font-bold text-red-600">{error}</p>}
        </div>
      </div>
    </div>
  );
}
