import fs from "fs/promises";
import path from "path";
import os from "os";
import { put, list, del } from "@vercel/blob";
import { packages as basePackages, type PackageDetail } from "./packages";
import { destinations as baseDestinations, type DestinationHub } from "./destinations";
import { fixedDepartureCalendar as baseDepartures, type FixedDepartureRow } from "./collections";

export type EnquiryStatus = "new" | "contacted" | "quoted" | "booked" | "archived";

export interface EnquiryRecord {
  id: string;
  referenceId: string;
  name: string;
  phone: string;
  email: string;
  destination: string;
  travelMonth?: string;
  pax?: string;
  notes?: string;
  source?: string;
  status: EnquiryStatus;
  adminNotes?: string;
  createdAt: string;
}

export interface MediaItem {
  id: string;
  url: string;
  filename: string;
  category: "package" | "destination" | "general";
  sizeBytes?: number;
  uploadedAt: string;
}

export interface AdminStoreState {
  packageOverrides: Record<string, Partial<PackageDetail> & { updatedAt?: string }>;
  customPackages: PackageDetail[];
  deletedPackageSlugs: string[];
  destinationOverrides: Record<string, Partial<DestinationHub> & { updatedAt?: string }>;
  enquiries: EnquiryRecord[];
  mediaLibrary: MediaItem[];
  departuresOverride: FixedDepartureRow[] | null;
}

const EMPTY_STATE: AdminStoreState = {
  packageOverrides: {},
  customPackages: [],
  deletedPackageSlugs: [],
  destinationOverrides: {},
  enquiries: [],
  mediaLibrary: [],
  departuresOverride: null,
};

declare global {
  var __tucanLkAdminStore: AdminStoreState | undefined;
}

const LOCAL_STORE_PATH = path.join(process.cwd(), ".data", "admin-store.json");
const TMP_STORE_PATH = path.join(os.tmpdir(), "tucan-lk-admin-store.json");
const BLOB_STATE_KEY = "tucan-lk-admin/store-state.json";

function normalizeState(raw: Partial<AdminStoreState> | null | undefined): AdminStoreState {
  return {
    packageOverrides: raw?.packageOverrides ?? {},
    customPackages: Array.isArray(raw?.customPackages) ? raw.customPackages : [],
    deletedPackageSlugs: Array.isArray(raw?.deletedPackageSlugs) ? raw.deletedPackageSlugs : [],
    destinationOverrides: raw?.destinationOverrides ?? {},
    enquiries: Array.isArray(raw?.enquiries) ? raw.enquiries : [],
    mediaLibrary: Array.isArray(raw?.mediaLibrary) ? raw.mediaLibrary : [],
    departuresOverride: Array.isArray(raw?.departuresOverride) ? raw.departuresOverride : null,
  };
}

export function isBlobConfigured(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);
}

export function isPersistentStorageConfigured(): boolean {
  return Boolean(isBlobConfigured() || !process.env.VERCEL);
}

export async function readAdminStore(): Promise<AdminStoreState> {
  const blobToken = process.env.BLOB_READ_WRITE_TOKEN;

  if (isBlobConfigured()) {
    try {
      const { blobs } = await list({
        prefix: "tucan-lk-admin/store-state",
        limit: 100,
        ...(blobToken ? { token: blobToken } : {}),
      });
      const sorted = [...blobs].sort(
        (a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime()
      );
      const match = sorted[0];
      if (match?.url) {
        const res = await fetch(`${match.url}?t=${Date.now()}`, { cache: "no-store" });
        if (res.ok) {
          const parsed = normalizeState(await res.json());
          globalThis.__tucanLkAdminStore = parsed;
          return parsed;
        }
      }
    } catch (err) {
      console.warn("Vercel Blob read fallback:", err);
    }
  }

  for (const filePath of [LOCAL_STORE_PATH, TMP_STORE_PATH]) {
    try {
      const raw = await fs.readFile(/*turbopackIgnore: true*/ filePath, "utf8");
      const parsed = normalizeState(JSON.parse(raw));
      globalThis.__tucanLkAdminStore = parsed;
      return parsed;
    } catch {
      // Try next fallback
    }
  }

  if (!globalThis.__tucanLkAdminStore) {
    globalThis.__tucanLkAdminStore = structuredClone(EMPTY_STATE);
  }
  return globalThis.__tucanLkAdminStore;
}

export async function writeAdminStore(nextState: AdminStoreState): Promise<void> {
  const normalized = normalizeState(nextState);
  globalThis.__tucanLkAdminStore = normalized;
  const serialized = JSON.stringify(normalized, null, 2);

  const blobToken = process.env.BLOB_READ_WRITE_TOKEN;
  if (isBlobConfigured()) {
    try {
      const { blobs: existing } = await list({
        prefix: "tucan-lk-admin/store-state",
        limit: 100,
        ...(blobToken ? { token: blobToken } : {}),
      });
      const created = await put(BLOB_STATE_KEY, serialized, {
        access: "public",
        ...(blobToken ? { token: blobToken } : {}),
        addRandomSuffix: true,
        cacheControlMaxAge: 0,
      });
      const staleUrls = existing
        .map((b) => b.url)
        .filter((u) => u && u !== created.url);
      if (staleUrls.length > 0) {
        await del(staleUrls, blobToken ? { token: blobToken } : undefined).catch(() => {});
      }
      return;
    } catch (err) {
      console.warn("Vercel Blob write fallback:", err);
    }
  }

  try {
    await fs.mkdir(/*turbopackIgnore: true*/ path.dirname(LOCAL_STORE_PATH), { recursive: true });
    await fs.writeFile(/*turbopackIgnore: true*/ LOCAL_STORE_PATH, serialized, "utf8");
  } catch {
    try {
      await fs.writeFile(/*turbopackIgnore: true*/ TMP_STORE_PATH, serialized, "utf8");
    } catch (err) {
      console.warn("Disk write fallback to memory:", err);
    }
  }
}

// --- Merged Catalog Readers ---

export async function getMergedPackages(): Promise<PackageDetail[]> {
  const store = await readAdminStore();
  const deleted = new Set(store.deletedPackageSlugs);

  const mergedBase = basePackages
    .filter((p) => !deleted.has(p.slug))
    .map((base) => {
      const ov = store.packageOverrides[base.slug];
      if (!ov) return base;
      const nextGallery =
        ov.galleryImages && ov.galleryImages.length > 0 ? ov.galleryImages : base.galleryImages;
      const heroChangedExplicitly = Boolean(ov.heroImage && ov.heroImage !== base.heroImage);
      const gallery0Changed = Boolean(
        nextGallery[0]?.url && nextGallery[0].url !== base.galleryImages[0]?.url
      );
      const resolvedHero = heroChangedExplicitly
        ? ov.heroImage!
        : gallery0Changed
          ? nextGallery[0].url
          : ov.heroImage || base.heroImage;

      return {
        ...base,
        ...ov,
        heroImage: resolvedHero,
        galleryImages: nextGallery,
        fiveCs: ov.fiveCs ? { ...base.fiveCs, ...ov.fiveCs } : base.fiveCs,
        itinerary: ov.itinerary && ov.itinerary.length > 0 ? ov.itinerary : base.itinerary,
        inclusions: ov.inclusions && ov.inclusions.length > 0 ? ov.inclusions : base.inclusions,
        exclusions: ov.exclusions && ov.exclusions.length > 0 ? ov.exclusions : base.exclusions,
        highlights: ov.highlights && ov.highlights.length > 0 ? ov.highlights : base.highlights,
        faqs: ov.faqs && ov.faqs.length > 0 ? ov.faqs : base.faqs,
      };
    });

  const mergedCustom = store.customPackages
    .filter((p) => !deleted.has(p.slug))
    .map((cp) => {
      const ov = store.packageOverrides[cp.slug];
      return ov ? ({ ...cp, ...ov } as PackageDetail) : cp;
    });

  return [...mergedCustom, ...mergedBase];
}

export async function getMergedPackageBySlug(slug: string): Promise<PackageDetail | undefined> {
  const all = await getMergedPackages();
  return all.find((p) => p.slug === slug);
}

export async function getMergedDestinations(): Promise<DestinationHub[]> {
  const store = await readAdminStore();
  return baseDestinations.map((base) => {
    const ov = store.destinationOverrides[base.slug];
    if (!ov) return base;
    return {
      ...base,
      ...ov,
      heroImage: ov.heroImage || base.heroImage,
      highlightsGallery:
        ov.highlightsGallery && ov.highlightsGallery.length > 0
          ? ov.highlightsGallery
          : base.highlightsGallery,
      fiveCs: ov.fiveCs ? { ...base.fiveCs, ...ov.fiveCs } : base.fiveCs,
      whyVisit: ov.whyVisit && ov.whyVisit.length > 0 ? ov.whyVisit : base.whyVisit,
      faqs: ov.faqs && ov.faqs.length > 0 ? ov.faqs : base.faqs,
    };
  });
}

export async function getMergedDestinationBySlug(
  slug: string
): Promise<DestinationHub | undefined> {
  const all = await getMergedDestinations();
  return all.find((d) => d.slug === slug);
}

export async function getMergedDepartures(): Promise<FixedDepartureRow[]> {
  const store = await readAdminStore();
  return store.departuresOverride ?? baseDepartures;
}
