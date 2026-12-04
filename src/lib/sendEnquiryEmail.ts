import { Resend } from "resend";
import { CONTACT_INFO } from "./siteConfig";

export interface SendEnquiryEmailInput {
  referenceId: string;
  name: string;
  email?: string;
  phone?: string;
  destination: string;
  travelMonth?: string;
  pax?: string;
  notes?: string;
  source?: string;
}

export const DEFAULT_FROM_EMAIL = "Tucan Holidays <enquiries@tucanholidays.lk>";
export const DEFAULT_RECIPIENTS = ["tucanholidayslk@gmail.com"];

export function getResendClient(): Resend | null {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) return null;
  return new Resend(apiKey);
}

export function getFromAddress(): string {
  return process.env.RESEND_FROM_EMAIL?.trim() || DEFAULT_FROM_EMAIL;
}

export function getEnquiryRecipients(): string[] {
  const raw = process.env.ENQUIRY_RECIPIENTS || process.env.NOTIFICATION_EMAILS;
  if (raw) {
    const parsed = raw
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (parsed.length > 0) return parsed;
  }
  return DEFAULT_RECIPIENTS;
}

export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function buildWhatsappReplyUrl(name: string, phone: string, referenceId: string, destination: string): string | null {
  const digits = phone.replace(/[^0-9]/g, "");
  if (!digits) return null;
  const normalized = digits.startsWith("0") ? `94${digits.slice(1)}` : digits;
  const msg = `Ayubowan ${name}! This is Tucan Holidays Colombo Desk regarding your enquiry (${referenceId}) for ${destination}.`;
  return `https://wa.me/${normalized}?text=${encodeURIComponent(msg)}`;
}

export async function sendEnquiryNotifications(input: SendEnquiryEmailInput): Promise<{
  adminEmailId?: string;
  customerEmailId?: string;
  error?: string;
}> {
  const resend = getResendClient();
  if (!resend) {
    return { error: "RESEND_API_KEY is not configured." };
  }

  const from = getFromAddress();
  const recipients = getEnquiryRecipients();
  const customerEmail = (input.email || "").trim();
  const phone = (input.phone || "").trim();
  const whatsappUrl = phone
    ? buildWhatsappReplyUrl(input.name, phone, input.referenceId, input.destination)
    : null;

  const colomboTime = new Date().toLocaleString("en-GB", {
    timeZone: "Asia/Colombo",
    dateStyle: "full",
    timeStyle: "short",
  });

  const adminText = [
    `NEW TUCAN HOLIDAYS SRI LANKA ENQUIRY (${input.referenceId})`,
    "==================================================",
    `Reference:    ${input.referenceId}`,
    `Customer:     ${input.name}`,
    `Phone/WA:     ${phone || "Not provided"}`,
    `Email:        ${customerEmail || "Not provided"}`,
    `Destination:  ${input.destination}`,
    `Travellers:   ${input.pax || "Not specified"}`,
    `Travel Dates: ${input.travelMonth || "Flexible"}`,
    `Form Source:  ${input.source || "Website Form"}`,
    "",
    "Customer Notes / Requirements:",
    input.notes || "None provided.",
    "",
    `Received:     ${colomboTime} (Sri Lanka Time)`,
  ].join("\n");

  const adminHtml = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><title>New Enquiry ${escapeHtml(input.referenceId)}</title></head>
<body style="margin:0;padding:24px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;background-color:#F8F5ED;color:#073B3A;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:620px;margin:0 auto;background:#ffffff;border-radius:18px;overflow:hidden;border:1px solid #e5dec9;box-shadow:0 6px 20px rgba(7,59,58,0.08);">
    <tr>
      <td style="background:#073B3A;padding:26px 32px;border-bottom:4px solid #F2A900;">
        <div style="font-size:11px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:#F2A900;">
          Colombo Outbound Desk • ${escapeHtml(input.referenceId)}
        </div>
        <h1 style="margin:6px 0 0;color:#ffffff;font-size:22px;font-weight:900;">
          New Holiday Enquiry: ${escapeHtml(input.name)}
        </h1>
      </td>
    </tr>
    <tr>
      <td style="padding:28px 32px;">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="font-size:14px;margin-bottom:20px;">
          <tr>
            <td style="padding:9px 0;border-bottom:1px solid #f3f4f6;width:140px;color:#6b7280;font-weight:700;text-transform:uppercase;font-size:12px;">Destination</td>
            <td style="padding:9px 0;border-bottom:1px solid #f3f4f6;font-weight:800;color:#073B3A;">${escapeHtml(input.destination)}</td>
          </tr>
          <tr>
            <td style="padding:9px 0;border-bottom:1px solid #f3f4f6;color:#6b7280;font-weight:700;text-transform:uppercase;font-size:12px;">Customer</td>
            <td style="padding:9px 0;border-bottom:1px solid #f3f4f6;font-weight:700;color:#111827;">${escapeHtml(input.name)}</td>
          </tr>
          <tr>
            <td style="padding:9px 0;border-bottom:1px solid #f3f4f6;color:#6b7280;font-weight:700;text-transform:uppercase;font-size:12px;">WhatsApp / Tel</td>
            <td style="padding:9px 0;border-bottom:1px solid #f3f4f6;font-weight:700;color:#073B3A;">${phone ? escapeHtml(phone) : "Not provided"}</td>
          </tr>
          <tr>
            <td style="padding:9px 0;border-bottom:1px solid #f3f4f6;color:#6b7280;font-weight:700;text-transform:uppercase;font-size:12px;">Email</td>
            <td style="padding:9px 0;border-bottom:1px solid #f3f4f6;color:#073B3A;">${customerEmail ? escapeHtml(customerEmail) : "Not provided"}</td>
          </tr>
          <tr>
            <td style="padding:9px 0;border-bottom:1px solid #f3f4f6;color:#6b7280;font-weight:700;text-transform:uppercase;font-size:12px;">Travellers</td>
            <td style="padding:9px 0;border-bottom:1px solid #f3f4f6;color:#111827;">${escapeHtml(input.pax || "Not specified")}</td>
          </tr>
          <tr>
            <td style="padding:9px 0;border-bottom:1px solid #f3f4f6;color:#6b7280;font-weight:700;text-transform:uppercase;font-size:12px;">Travel Dates</td>
            <td style="padding:9px 0;border-bottom:1px solid #f3f4f6;color:#111827;">${escapeHtml(input.travelMonth || "Flexible")}</td>
          </tr>
          <tr>
            <td style="padding:9px 0;border-bottom:1px solid #f3f4f6;color:#6b7280;font-weight:700;text-transform:uppercase;font-size:12px;">Source</td>
            <td style="padding:9px 0;border-bottom:1px solid #f3f4f6;color:#6b7280;font-size:13px;">${escapeHtml(input.source || "Website Form")}</td>
          </tr>
        </table>

        <div style="background:#F8F5ED;border:1px solid #e5dec9;border-radius:12px;padding:16px 18px;margin-bottom:22px;">
          <div style="font-size:11px;font-weight:800;text-transform:uppercase;color:#073B3A;margin-bottom:6px;">
            Special Requests / Notes
          </div>
          <div style="font-size:14px;line-height:1.55;color:#1f2937;white-space:pre-wrap;">${escapeHtml(input.notes || "No additional notes provided.")}</div>
        </div>

        <div style="text-align:center;">
          ${
            whatsappUrl
              ? `<a href="${whatsappUrl}" style="display:inline-block;background:#059669;color:#ffffff;text-decoration:none;padding:12px 22px;border-radius:10px;font-weight:800;font-size:13px;margin:4px;">Reply on WhatsApp</a>`
              : ""
          }
          ${
            customerEmail
              ? `<a href="mailto:${encodeURIComponent(customerEmail)}?subject=${encodeURIComponent(`Tucan Holidays Quote (${input.referenceId}) — ${input.destination}`)}" style="display:inline-block;background:#F2A900;color:#073B3A;text-decoration:none;padding:12px 22px;border-radius:10px;font-weight:800;font-size:13px;margin:4px;">Reply by Email</a>`
              : ""
          }
        </div>
      </td>
    </tr>
    <tr>
      <td style="background:#f9fafb;padding:14px 32px;border-top:1px solid #e5e7eb;text-align:center;font-size:12px;color:#6b7280;">
        Received ${escapeHtml(colomboTime)} (IST) • Tucan Holidays Sri Lanka CRM
      </td>
    </tr>
  </table>
</body>
</html>`.trim();

  const adminResult = await resend.emails.send({
    from,
    to: recipients,
    replyTo: customerEmail || undefined,
    subject: `[${input.referenceId}] New Enquiry: ${input.name} — ${input.destination}`,
    text: adminText,
    html: adminHtml,
  });

  if (adminResult.error) {
    return { error: adminResult.error.message };
  }

  let customerEmailId: string | undefined;
  if (customerEmail && customerEmail.includes("@")) {
    const custHtml = `
<!DOCTYPE html>
<html>
<head><meta charset="utf-8"><title>We Received Your Holiday Enquiry</title></head>
<body style="margin:0;padding:24px;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;background-color:#F8F5ED;color:#073B3A;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px;margin:0 auto;background:#ffffff;border-radius:18px;overflow:hidden;border:1px solid #e5dec9;">
    <tr>
      <td style="background:#073B3A;padding:26px 32px;border-bottom:4px solid #F2A900;">
        <div style="font-size:11px;font-weight:800;letter-spacing:1px;text-transform:uppercase;color:#F2A900;">
          Tucan Holidays • Colombo &amp; London
        </div>
        <h1 style="margin:6px 0 0;color:#ffffff;font-size:22px;font-weight:900;">
          Thank You, ${escapeHtml(input.name)}! Your Quote Is Underway
        </h1>
      </td>
    </tr>
    <tr>
      <td style="padding:28px 32px;font-size:14px;line-height:1.65;color:#1f2937;">
        <p style="margin-top:0;">Ayubowan <strong>${escapeHtml(input.name)}</strong>,</p>
        <p>We have received your holiday request for <strong>${escapeHtml(input.destination)}</strong> (Reference: <strong>${escapeHtml(input.referenceId)}</strong>).</p>
        <p>One of our Colombo outbound specialists is checking the best flight schedules from Bandaranaike International Airport (CMB), vetted hotel options in LKR, and Sri Lankan passport visa requirements for your trip.</p>
        <div style="background:#F8F5ED;border:1px solid #e5dec9;border-radius:12px;padding:16px 18px;margin:20px 0;">
          <div><strong>Reference ID:</strong> ${escapeHtml(input.referenceId)}</div>
          <div><strong>Trip / Destination:</strong> ${escapeHtml(input.destination)}</div>
          <div><strong>Travellers:</strong> ${escapeHtml(input.pax || "As requested")}</div>
          <div><strong>Preferred Dates:</strong> ${escapeHtml(input.travelMonth || "Flexible")}</div>
        </div>
        <p>Need faster assistance? Message our Colombo desk directly on WhatsApp at <strong>${escapeHtml(CONTACT_INFO.colomboWhatsappDisplay)}</strong> or simply reply to this email.</p>
        <p style="margin-bottom:0;">Warm regards,<br><strong>Tucan Holidays Colombo &amp; London Concierge Team</strong></p>
      </td>
    </tr>
  </table>
</body>
</html>`.trim();

    const custResult = await resend.emails.send({
      from,
      to: [customerEmail],
      replyTo: recipients[0],
      subject: `We've received your Tucan Holidays enquiry (${input.referenceId})`,
      html: custHtml,
      text: `Ayubowan ${input.name},\n\nThank you for your enquiry with Tucan Holidays (${input.referenceId}) for ${input.destination}. Our Colombo outbound specialist will contact you shortly with LKR flight & hotel options.\n\nWhatsApp Priority Desk: ${CONTACT_INFO.colomboWhatsappDisplay}\n\nWarm regards,\nTucan Holidays`,
    });

    if (!custResult.error) {
      customerEmailId = custResult.data?.id;
    }
  }

  return {
    adminEmailId: adminResult.data?.id,
    customerEmailId,
  };
}
