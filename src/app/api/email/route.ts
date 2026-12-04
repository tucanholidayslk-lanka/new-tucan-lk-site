import { NextResponse } from "next/server";
import {
  escapeHtml,
  getEnquiryRecipients,
  getFromAddress,
  getResendClient,
} from "@/lib/sendEnquiryEmail";

export const dynamic = "force-dynamic";

export async function GET() {
  const configured = Boolean(process.env.RESEND_API_KEY?.trim());
  return NextResponse.json({
    configured,
    from: getFromAddress(),
    recipients: getEnquiryRecipients(),
  });
}

export async function POST(request: Request) {
  try {
    const resend = getResendClient();
    if (!resend) {
      return NextResponse.json(
        { error: "RESEND_API_KEY is not set in environment variables." },
        { status: 503 }
      );
    }

    const body = await request.json();
    const toEmail = String(body.to || "").trim();
    const customerName = String(body.customerName || "Traveller").trim();
    const subject = String(body.subject || "Your Tucan Holidays Sri Lanka Quote").trim();
    const message = String(body.message || "").trim();
    const referenceId = String(body.referenceId || "").trim();

    if (!toEmail || !message) {
      return NextResponse.json(
        { error: "Recipient email and message body are required." },
        { status: 400 }
      );
    }

    const html = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><title>${escapeHtml(subject)}</title></head>
<body style="margin:0;padding:24px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;background-color:#F8F5ED;color:#073B3A;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:18px;overflow:hidden;border:1px solid #e5dec9;">
    <tr>
      <td style="background:#073B3A;padding:24px 32px;border-bottom:4px solid #F2A900;">
        <div style="font-size:11px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:#F2A900;">
          Tucan Holidays • Colombo &amp; London ${referenceId ? `• ${escapeHtml(referenceId)}` : ""}
        </div>
        <h1 style="margin:6px 0 0;color:#ffffff;font-size:20px;font-weight:900;">
          ${escapeHtml(subject)}
        </h1>
      </td>
    </tr>
    <tr>
      <td style="padding:28px 32px;font-size:14px;line-height:1.65;color:#1f2937;">
        <p style="margin-top:0;">Dear <strong>${escapeHtml(customerName)}</strong>,</p>
        <div style="white-space:pre-wrap;margin:16px 0;">${escapeHtml(message)}</div>
        <p style="margin-top:24px;margin-bottom:0;color:#4b5563;font-size:13px;">
          Warm regards,<br>
          <strong>Tucan Holidays Colombo Outbound Desk</strong>
        </p>
      </td>
    </tr>
  </table>
</body>
</html>`.trim();

    const { data, error } = await resend.emails.send({
      from: getFromAddress(),
      to: [toEmail],
      replyTo: getEnquiryRecipients()[0],
      subject,
      text: `Dear ${customerName},\n\n${message}\n\nWarm regards,\nTucan Holidays Colombo Outbound Desk`,
      html,
    });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    return NextResponse.json({ ok: true, id: data?.id });
  } catch (err) {
    const msg = err instanceof Error ? err.message : "Failed to send email.";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}
