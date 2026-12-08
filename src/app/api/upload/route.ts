import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import { put } from "@vercel/blob";
import { isBlobConfigured, readAdminStore, writeAdminStore, type MediaItem } from "@/lib/adminStore";

export const dynamic = "force-dynamic";

export async function GET() {
  const store = await readAdminStore();
  return NextResponse.json({
    media: store.mediaLibrary,
    storageMode: isBlobConfigured() ? "vercel-blob" : "local-hybrid",
  });
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file") as File | null;
    const rawCategory = String(formData.get("category") || "general");
    const category: MediaItem["category"] =
      rawCategory === "package" || rawCategory === "destination" ? rawCategory : "general";

    if (!file) {
      return NextResponse.json({ error: "No image file provided." }, { status: 400 });
    }

    const safeName = file.name
      .toLowerCase()
      .replace(/[^a-z0-9.\-_]+/g, "-")
      .replace(/-+/g, "-");
    const uniqueFilename = `${Date.now()}-${safeName}`;

    let uploadedUrl = "";
    const blobToken = process.env.BLOB_READ_WRITE_TOKEN;

    if (isBlobConfigured()) {
      const blob = await put(`uploads/${uniqueFilename}`, file, {
        access: "public",
        ...(blobToken ? { token: blobToken } : {}),
      });
      uploadedUrl = blob.url;
    } else {
      const buffer = Buffer.from(await file.arrayBuffer());
      try {
        const uploadsDir = path.join(process.cwd(), "public", "uploads");
        await fs.mkdir(/*turbopackIgnore: true*/ uploadsDir, { recursive: true });
        await fs.writeFile(/*turbopackIgnore: true*/ path.join(uploadsDir, uniqueFilename), buffer);
        uploadedUrl = `/uploads/${uniqueFilename}`;
      } catch {
        // Read-only serverless filesystem without BLOB_READ_WRITE_TOKEN: inline data URL for images <= 2.5MB
        if (buffer.byteLength > 2.5 * 1024 * 1024) {
          return NextResponse.json(
            {
              error:
                "File exceeds 2.5MB on read-only serverless storage. Add BLOB_READ_WRITE_TOKEN in Vercel or upload an optimized JPEG/WebP under 2.5MB.",
            },
            { status: 413 }
          );
        }
        const mime = file.type || "image/jpeg";
        uploadedUrl = `data:${mime};base64,${buffer.toString("base64")}`;
      }
    }

    const mediaItem: MediaItem = {
      id: `media_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      url: uploadedUrl,
      filename: file.name,
      category,
      sizeBytes: file.size,
      uploadedAt: new Date().toISOString(),
    };

    const store = await readAdminStore();
    store.mediaLibrary = [mediaItem, ...store.mediaLibrary];
    await writeAdminStore(store);

    return NextResponse.json({
      ok: true,
      url: uploadedUrl,
      mediaItem,
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Image upload failed.";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  const url = new URL(request.url);
  const id = url.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Media id required." }, { status: 400 });
  }

  const store = await readAdminStore();
  store.mediaLibrary = store.mediaLibrary.filter((m) => m.id !== id);
  await writeAdminStore(store);

  return NextResponse.json({ ok: true });
}
