export async function compressImageForUpload(
  file: File,
  maxDimension = 1600,
  quality = 0.82
): Promise<File> {
  if (typeof window === "undefined" || !file.type.startsWith("image/")) {
    return file;
  }
  // Skip tiny files (< 180 KB) or SVGs
  if (file.size < 180 * 1024 || file.type === "image/svg+xml") {
    return file;
  }

  return new Promise((resolve) => {
    const img = new Image();
    const objectUrl = URL.createObjectURL(file);

    img.onload = () => {
      URL.revokeObjectURL(objectUrl);
      let { width, height } = img;

      if (width > maxDimension || height > maxDimension) {
        if (width >= height) {
          height = Math.round((height * maxDimension) / width);
          width = maxDimension;
        } else {
          width = Math.round((width * maxDimension) / height);
          height = maxDimension;
        }
      }

      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      if (!ctx) {
        resolve(file);
        return;
      }

      ctx.drawImage(img, 0, 0, width, height);
      canvas.toBlob(
        (blob) => {
          if (!blob || blob.size >= file.size) {
            resolve(file);
            return;
          }
          const baseName = file.name.replace(/\.[^.]+$/, "");
          const compressedFile = new File([blob], `${baseName}.webp`, {
            type: "image/webp",
          });
          resolve(compressedFile);
        },
        "image/webp",
        quality
      );
    };

    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      resolve(file);
    };

    img.src = objectUrl;
  });
}

export async function safeParseJsonResponse(res: Response): Promise<Record<string, unknown>> {
  const rawText = await res.text();
  try {
    return JSON.parse(rawText) as Record<string, unknown>;
  } catch {
    if (res.status === 413 || /entity too large|payload too large/i.test(rawText)) {
      return {
        error:
          "Payload exceeded serverless size limit (4.5MB). Connect Vercel Blob (BLOB_READ_WRITE_TOKEN) in Vercel Storage or re-upload the image so it auto-compresses to WebP.",
      };
    }
    return {
      error: rawText.slice(0, 180) || `Server returned HTTP ${res.status}`,
    };
  }
}
