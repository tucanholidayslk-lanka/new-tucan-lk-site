import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import {
  getMergedDestinationBySlug,
  isPersistentStorageConfigured,
  readAdminStore,
  writeAdminStore,
} from "@/lib/adminStore";
import type { DestinationHub } from "@/lib/destinations";

export const dynamic = "force-dynamic";

interface Context {
  params: Promise<{ slug: string }>;
}

export async function GET(_request: Request, context: Context) {
  const { slug } = await context.params;
  const [dest, store] = await Promise.all([
    getMergedDestinationBySlug(slug),
    readAdminStore(),
  ]);
  if (!dest) {
    return NextResponse.json({ error: "Destination not found." }, { status: 404 });
  }
  const hasOverride = Boolean(store.destinationOverrides[slug]);
  return NextResponse.json({
    destination: dest,
    hasOverride,
    persistentStorage: isPersistentStorageConfigured(),
  });
}

export async function PUT(request: Request, context: Context) {
  try {
    const { slug } = await context.params;
    const body = (await request.json()) as Partial<DestinationHub>;

    const store = await readAdminStore();
    store.destinationOverrides[slug] = {
      ...(store.destinationOverrides[slug] || {}),
      ...body,
      slug,
      updatedAt: new Date().toISOString(),
    };
    await writeAdminStore(store);

    const updated = await getMergedDestinationBySlug(slug);
    revalidatePath("/");
    revalidatePath("/outbound-tours-from-sri-lanka");
    revalidatePath(`/destinations/${slug}`);

    return NextResponse.json({
      ok: true,
      destination: updated,
      persistentStorage: isPersistentStorageConfigured(),
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Failed to update destination.";
    return NextResponse.json({ error: msg }, { status: 400 });
  }
}

export async function DELETE(_request: Request, context: Context) {
  const { slug } = await context.params;
  const store = await readAdminStore();
  delete store.destinationOverrides[slug];
  await writeAdminStore(store);

  revalidatePath("/");
  revalidatePath("/outbound-tours-from-sri-lanka");
  revalidatePath(`/destinations/${slug}`);

  const restored = await getMergedDestinationBySlug(slug);
  return NextResponse.json({ ok: true, destination: restored });
}
