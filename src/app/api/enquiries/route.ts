import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { readAdminStore, writeAdminStore, type EnquiryRecord } from "@/lib/adminStore";

export const dynamic = "force-dynamic";

export async function GET() {
  const store = await readAdminStore();
  return NextResponse.json({ enquiries: store.enquiries });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, email, destination, travelMonth, pax, notes, source } = body ?? {};

    if (!name || (!phone && !email)) {
      return NextResponse.json(
        { error: "Please provide your name and a WhatsApp/phone number or email." },
        { status: 400 }
      );
    }

    const referenceId = `THLK-${Date.now().toString().slice(-6)}`;
    const newEnquiry: EnquiryRecord = {
      id: `enq_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      referenceId,
      name: String(name).trim(),
      phone: String(phone || "").trim(),
      email: String(email || "").trim(),
      destination: String(destination || "Outbound Holiday from Colombo").trim(),
      travelMonth: travelMonth ? String(travelMonth).trim() : "",
      pax: pax ? String(pax).trim() : "",
      notes: notes ? String(notes).trim() : "",
      source: source ? String(source).trim() : "Website Form",
      status: "new",
      adminNotes: "",
      createdAt: new Date().toISOString(),
    };

    const store = await readAdminStore();
    store.enquiries = [newEnquiry, ...store.enquiries];
    await writeAdminStore(store);
    revalidatePath("/admin");
    revalidatePath("/admin/enquiries");

    return NextResponse.json({
      ok: true,
      referenceId,
      enquiry: newEnquiry,
      message: `Enquiry received for ${newEnquiry.destination}. Reference: ${referenceId}`,
    });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
