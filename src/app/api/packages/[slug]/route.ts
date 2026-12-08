import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import {
  getMergedPackageBySlug,
  isPersistentStorageConfigured,
  readAdminStore,
  writeAdminStore,
} from "@/lib/adminStore";
import { getPackageBySlug as getBasePackageBySlug, type PackageDetail } from "@/lib/packages";

export const dynamic = "force-dynamic";

interface Context {
  params: Promise<{ slug: string }>;
}

export async function GET(_request: Request, context: Context) {
  const { slug } = await context.params;
  const [pkg, store] = await Promise.all([getMergedPackageBySlug(slug), readAdminStore()]);
  if (!pkg) {
    return NextResponse.json({ error: "Package not found." }, { status: 404 });
  }
  const isCustom = store.customPackages.some((p) => p.slug === slug);
  const hasOverride = Boolean(store.packageOverrides[slug]);
  return NextResponse.json({
    package: pkg,
    isCustom,
    hasOverride,
    persistentStorage: isPersistentStorageConfigured(),
  });
}

export async function PUT(request: Request, context: Context) {
  try {
    const { slug } = await context.params;
    const body = (await request.json()) as Partial<PackageDetail>;

    const store = await readAdminStore();
    const customIdx = store.customPackages.findIndex((p) => p.slug === slug);

    if (customIdx >= 0) {
      store.customPackages[customIdx] = {
        ...store.customPackages[customIdx],
        ...body,
        slug,
      };
    } else {
      store.packageOverrides[slug] = {
        ...(store.packageOverrides[slug] || {}),
        ...body,
        slug,
        updatedAt: new Date().toISOString(),
      };
    }

    await writeAdminStore(store);
    const updated = await getMergedPackageBySlug(slug);

    revalidatePath("/");
    revalidatePath("/packages");
    revalidatePath(`/packages/${slug}`);
    if (updated?.destinationSlug) {
      revalidatePath(`/destinations/${updated.destinationSlug}`);
    }
    revalidatePath("/outbound-tours-from-sri-lanka");

    return NextResponse.json({
      ok: true,
      package: updated,
      persistentStorage: isPersistentStorageConfigured(),
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Failed to update package.";
    return NextResponse.json({ error: msg }, { status: 400 });
  }
}

export async function DELETE(request: Request, context: Context) {
  const { slug } = await context.params;
  const url = new URL(request.url);
  const mode = url.searchParams.get("mode") || "reset";

  const store = await readAdminStore();
  const isBase = Boolean(getBasePackageBySlug(slug));

  if (mode === "delete" || !isBase) {
    store.customPackages = store.customPackages.filter((p) => p.slug !== slug);
    delete store.packageOverrides[slug];
    if (isBase && !store.deletedPackageSlugs.includes(slug)) {
      store.deletedPackageSlugs.push(slug);
    }
  } else {
    delete store.packageOverrides[slug];
  }

  await writeAdminStore(store);
  revalidatePath("/");
  revalidatePath("/packages");
  revalidatePath(`/packages/${slug}`);
  revalidatePath("/outbound-tours-from-sri-lanka");

  const restored = await getMergedPackageBySlug(slug);
  return NextResponse.json({ ok: true, package: restored || null });
}
