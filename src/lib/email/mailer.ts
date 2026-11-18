import nodemailer from "nodemailer";

interface LeadNotification {
  referenceCode: string;
  name: string;
  email: string;
  interest: string;
  project: string;
}

export function isEmailConfigured(): boolean {
  return Boolean(
    process.env.SMTP_HOST &&
      process.env.SMTP_USER &&
      process.env.SMTP_PASS &&
      process.env.NOTIFY_EMAIL_TO
  );
}

export async function sendLeadNotificationEmail(
  lead: LeadNotification
): Promise<boolean> {
  if (!isEmailConfigured()) {
    return false;
  }

  try {
    const transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT || 587),
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });

    await transporter.sendMail({
      from: process.env.NOTIFY_EMAIL_FROM || process.env.SMTP_USER,
      to: process.env.NOTIFY_EMAIL_TO,
      replyTo: lead.email,
      subject: `[Zevriko Lead ${lead.referenceCode}] ${lead.interest} — ${lead.name}`,
      text: [
        `New Lead Received (${lead.referenceCode})`,
        `Name: ${lead.name}`,
        `Email: ${lead.email}`,
        `Starting Point: ${lead.interest}`,
        ``,
        `Project Details:`,
        lead.project,
      ].join("\n"),
    });

    return true;
  } catch (err) {
    console.error("[Mailer] Notification failed:", (err as Error).message);
    return false;
  }
}