import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, email, destination } = body ?? {};

    if (!name || (!phone && !email)) {
      return NextResponse.json(
        { error: "Please provide your name and a WhatsApp/phone number or email." },
        { status: 400 }
      );
    }

    const referenceId = `THLK-${Date.now().toString().slice(-6)}`;

    return NextResponse.json({
      ok: true,
      referenceId,
      message: `Enquiry received for ${destination || "outbound travel from Colombo"}. Reference: ${referenceId}`,
    });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
