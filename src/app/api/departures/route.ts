import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { getMergedDepartures, readAdminStore, writeAdminStore } from "@/lib/adminStore";
import type { FixedDepartureRow } from "@/lib/collections";

export const dynamic = "force-dynamic";

export async function GET() {
  const departures = await getMergedDepartures();
  return NextResponse.json({ departures });
}

export async function PUT(request: Request) {
  try {
    const body = (await request.json()) as { departures?: FixedDepartureRow[] };
    if (!Array.isArray(body.departures)) {
      return NextResponse.json({ error: "departures array required." }, { status: 400 });
    }
    const store = await readAdminStore();
    store.departuresOverride = body.departures;
    await writeAdminStore(store);

    revalidatePath("/outbound-tours-from-sri-lanka");
    revalidatePath("/collections/fixed-departure-group-tours");

    return NextResponse.json({ ok: true, departures: store.departuresOverride });
  } catch {
    return NextResponse.json({ error: "Failed to save departures." }, { status: 400 });
  }
}

export async function DELETE() {
  const store = await readAdminStore();
  store.departuresOverride = null;
  await writeAdminStore(store);
  revalidatePath("/outbound-tours-from-sri-lanka");
  revalidatePath("/collections/fixed-departure-group-tours");
  const departures = await getMergedDepartures();
  return NextResponse.json({ ok: true, departures });
}
