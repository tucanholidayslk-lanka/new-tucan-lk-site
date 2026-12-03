import { NextResponse } from "next/server";
import { getMergedDestinations, readAdminStore } from "@/lib/adminStore";

export const dynamic = "force-dynamic";

export async function GET() {
  const [destinations, store] = await Promise.all([
    getMergedDestinations(),
    readAdminStore(),
  ]);
  const overriddenSlugs = Object.keys(store.destinationOverrides);
  return NextResponse.json({ destinations, overriddenSlugs });
}
