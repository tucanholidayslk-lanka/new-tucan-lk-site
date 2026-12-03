import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { readAdminStore, writeAdminStore, type EnquiryStatus } from "@/lib/adminStore";

interface Context {
  params: Promise<{ id: string }>;
}

export async function PATCH(request: Request, context: Context) {
  try {
    const { id } = await context.params;
    const body = await request.json();
    const { status, adminNotes } = body as { status?: EnquiryStatus; adminNotes?: string };

    const store = await readAdminStore();
    const idx = store.enquiries.findIndex((e) => e.id === id);
    if (idx === -1) {
      return NextResponse.json({ error: "Enquiry not found." }, { status: 404 });
    }

    store.enquiries[idx] = {
      ...store.enquiries[idx],
      ...(status ? { status } : {}),
      ...(adminNotes !== undefined ? { adminNotes } : {}),
    };

    await writeAdminStore(store);
    revalidatePath("/admin");
    revalidatePath("/admin/enquiries");

    return NextResponse.json({ ok: true, enquiry: store.enquiries[idx] });
  } catch {
    return NextResponse.json({ error: "Failed to update enquiry." }, { status: 400 });
  }
}

export async function DELETE(_request: Request, context: Context) {
  const { id } = await context.params;
  const store = await readAdminStore();
  store.enquiries = store.enquiries.filter((e) => e.id !== id);
  await writeAdminStore(store);
  revalidatePath("/admin");
  revalidatePath("/admin/enquiries");
  return NextResponse.json({ ok: true });
}
