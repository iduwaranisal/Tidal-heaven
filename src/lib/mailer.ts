import nodemailer from "nodemailer";

export interface BookingEmailPayload {
  roomName: string;
  checkIn: string;
  checkOut: string;
  nights: number;
  guests: number;
  guestName: string;
  guestPhone: string;
  guestEmail?: string;
  totalUsd: number;
  totalLkr: number;
  discountPercent?: number;
  monitorRequested?: boolean;
  laptopRentalRequested?: boolean;
  specialNotes?: string;
  source: string;
}

export async function sendBookingEmail(
  payload: BookingEmailPayload,
  hostEmailOverride?: string
): Promise<{ sent: boolean; reason?: string }> {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  const to = hostEmailOverride || process.env.HOST_EMAIL || "tidalheaven@gmail.com";

  if (!user || !pass || !to) {
    console.warn("[Mailer] SMTP_USER, SMTP_PASS, or HOST_EMAIL not configured; skipping email.");
    return { sent: false, reason: "SMTP credentials not configured" };
  }

  const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.gmail.com",
    port: Number(process.env.SMTP_PORT || 587),
    secure: false,
    auth: { user, pass },
  });

  const addons = [
    payload.monitorRequested ? "Workspace Monitor Setup" : null,
    payload.laptopRentalRequested ? "Laptop Rental" : null,
  ]
    .filter(Boolean)
    .join(", ");

  const html = `
    <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; border: 1px solid #d6be99; border-radius: 12px; overflow: hidden;">
      <div style="background: #0D3B52; color: #ffffff; padding: 20px 24px;">
        <h2 style="margin: 0; font-size: 20px;">New Booking Request — Tidal Heaven</h2>
        <p style="margin: 4px 0 0; color: #DFC89F; font-size: 13px;">Source: ${payload.source.toUpperCase()}</p>
      </div>
      <div style="padding: 20px 24px; background: #F8EFE0; color: #123342;">
        <p><strong>Room / Option:</strong> ${payload.roomName}</p>
        <p><strong>Check-In:</strong> ${payload.checkIn}</p>
        <p><strong>Check-Out:</strong> ${payload.checkOut} (${payload.nights} night${payload.nights === 1 ? "" : "s"})</p>
        <p><strong>Guests:</strong> ${payload.guests}</p>
        <p><strong>Estimated Total:</strong> $${payload.totalUsd} USD (LKR ${payload.totalLkr.toLocaleString("en-US")})${payload.discountPercent ? ` — includes ${payload.discountPercent}% long-stay discount` : ""}</p>
        <hr style="border: none; border-top: 1px solid #d6be99; margin: 16px 0;" />
        <p><strong>Guest Name:</strong> ${payload.guestName}</p>
        <p><strong>Phone / WhatsApp:</strong> ${payload.guestPhone}</p>
        ${payload.guestEmail ? `<p><strong>Email:</strong> ${payload.guestEmail}</p>` : ""}
        ${addons ? `<p><strong>Workspace Add-ons:</strong> ${addons}</p>` : ""}
        ${payload.specialNotes ? `<p><strong>Notes:</strong> ${payload.specialNotes}</p>` : ""}
      </div>
    </div>
  `;

  try {
    await transporter.sendMail({
      from: `"Tidal Heaven Bookings" <${user}>`,
      to,
      subject: `New Booking: ${payload.roomName} (${payload.checkIn} to ${payload.checkOut})`,
      html,
    });
    return { sent: true };
  } catch (err) {
    console.error("[Mailer] Failed to send email:", err);
    return { sent: false, reason: String(err) };
  }
}
