import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getMergedPackages, readAdminStore, writeAdminStore } from "@/lib/adminStore";
import type { PackageDetail } from "@/lib/packages";

export const dynamic = "force-dynamic";

export async function GET() {
  const [packages, store] = await Promise.all([getMergedPackages(), readAdminStore()]);
  const customSlugs = new Set(store.customPackages.map((p) => p.slug));
  const overriddenSlugs = Object.keys(store.packageOverrides);

  return NextResponse.json({
    packages,
    customSlugs: Array.from(customSlugs),
    overriddenSlugs,
  });
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<PackageDetail>;
    const rawSlug = (body.slug || body.name || "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    if (!rawSlug || !body.name) {
      return NextResponse.json(
        { error: "Package name and valid URL slug are required." },
        { status: 400 }
      );
    }

    const existing = await getMergedPackages();
    if (existing.some((p) => p.slug === rawSlug)) {
      return NextResponse.json(
        { error: `A package with slug "${rawSlug}" already exists.` },
        { status: 409 }
      );
    }

    const numericPrice =
      Number(body.numericPriceLkr) ||
      Number(String(body.startingPriceLkr || "0").replace(/[^0-9]/g, "")) ||
      200000;

    const newPackage: PackageDetail = {
      slug: rawSlug,
      name: body.name.trim(),
      tagline: body.tagline || "Handcrafted outbound holiday from Colombo (CMB)",
      destinationSlug: body.destinationSlug || "thailand-tours-from-sri-lanka",
      destinationName: body.destinationName || "Thailand",
      duration: body.duration || "5 Days / 4 Nights",
      startingPriceLkr: body.startingPriceLkr || `LKR ${numericPrice.toLocaleString("en-US")}`,
      numericPriceLkr: numericPrice,
      lkrBracket: body.lkrBracket || "150k-250k",
      depositLkr: body.depositLkr || "LKR 40,000 pp",
      rating: Number(body.rating) || 4.9,
      reviewsCount: Number(body.reviewsCount) || 24,
      hotelCategory: body.hotelCategory || "4★ Central Hotel",
      boardBasis: body.boardBasis || "Daily Breakfast",
      cmbFlightSummary: body.cmbFlightSummary || "Return Flights from Colombo (CMB)",
      visaBadge: body.visaBadge || "Visa Assistance Included",
      styles:
        body.styles && body.styles.length > 0
          ? body.styles
          : ["tailor-made-private-holidays", "family-and-kids-holidays"],
      heroImage:
        body.heroImage ||
        "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?q=80&w=1600&auto=format&fit=crop",
      galleryImages:
        body.galleryImages && body.galleryImages.length > 0
          ? body.galleryImages
          : [
              {
                url:
                  body.heroImage ||
                  "https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?q=80&w=1200&auto=format&fit=crop",
                caption: body.name.trim(),
                location: body.destinationName || "Featured",
              },
            ],
      overview:
        body.overview ||
        "Experience a seamless outbound holiday departing Colombo (CMB) with transparent LKR pricing and full visa support.",
      highlights:
        body.highlights && body.highlights.length > 0
          ? body.highlights
          : ["Return flights from Colombo (CMB)", "4★ accommodation with breakfast", "Airport transfers & guided sightseeing"],
      fiveCs: body.fiveCs || {
        culture: "Authentic cultural landmarks and local heritage sites.",
        cuisine: "Daily breakfast and curated dining recommendations.",
        community: "Licensed local guides and Colombo concierge support.",
        content: "Iconic viewpoints and memorable travel photography spots.",
        customisation: "Flexible dates, hotel upgrades, and private transfers.",
      },
      itinerary:
        body.itinerary && body.itinerary.length > 0
          ? body.itinerary
          : [
              {
                day: 1,
                title: `Fly Colombo (CMB) to ${body.destinationName || "Destination"}`,
                location: body.destinationName || "Arrival",
                mealsIncluded: "In-flight",
                description: "Arrive, meet your airport representative, and check into your hotel.",
                hotel: body.hotelCategory || "4★ Hotel",
              },
            ],
      inclusions:
        body.inclusions && body.inclusions.length > 0
          ? body.inclusions
          : ["Return economy flights from CMB", "Hotel stay with breakfast", "Airport transfers"],
      exclusions:
        body.exclusions && body.exclusions.length > 0
          ? body.exclusions
          : ["Personal expenses", "Travel insurance"],
      faqs: body.faqs || [],
      targetKeywords: body.targetKeywords || [body.name.trim()],
      isFeatured: Boolean(body.isFeatured),
      isNewYearSpecial: Boolean(body.isNewYearSpecial),
    };

    const store = await readAdminStore();
    store.customPackages = [newPackage, ...store.customPackages];
    store.deletedPackageSlugs = store.deletedPackageSlugs.filter((s) => s !== rawSlug);
    await writeAdminStore(store);

    revalidatePath("/");
    revalidatePath("/packages");
    revalidatePath(`/packages/${rawSlug}`);
    revalidatePath(`/destinations/${newPackage.destinationSlug}`);
    revalidatePath("/outbound-tours-from-sri-lanka");

    return NextResponse.json({ ok: true, package: newPackage });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Failed to create package.";
    return NextResponse.json({ error: msg }, { status: 400 });
  }
}
