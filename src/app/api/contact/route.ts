import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { prisma } from "@/lib/db/prisma";
import { contactSubmissionSchema } from "@/lib/validation/schemas";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { sendLeadNotificationEmail } from "@/lib/email/mailer";
import { siteConfig } from "@/config/site";

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const rate = checkRateLimit(`contact:${ip}`, 5, 10 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        success: false,
        error: `Too many requests. Please try again in ${rate.retryAfterSec} seconds.`,
      },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    const rawText = await req.text();
    if (rawText.length > 12_000) {
      return NextResponse.json(
        { success: false, error: "Payload too large." },
        { status: 413 }
      );
    }
    body = JSON.parse(rawText);
  } catch {
    return NextResponse.json(
      { success: false, error: "Invalid request format." },
      { status: 400 }
    );
  }

  const parsed = contactSubmissionSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue =
      parsed.error.issues[0]?.message || "Please check your form fields.";
    return NextResponse.json(
      { success: false, error: firstIssue },
      { status: 400 }
    );
  }

  const { name, email, interest, project } = parsed.data;
  const referenceCode = `ZV-${crypto
    .randomBytes(3)
    .toString("hex")
    .toUpperCase()}`;

  try {
    const lead = await prisma.contactLead.create({
      data: {
        referenceCode,
        name,
        email,
        interest,
        project,
      },
    });

    const emailSent = await sendLeadNotificationEmail({
      referenceCode: lead.referenceCode,
      name: lead.name,
      email: lead.email,
      interest: lead.interest,
      project: lead.project,
    });

    if (emailSent) {
      await prisma.contactLead.update({
        where: { id: lead.id },
        data: { emailNotified: true },
      });
    }

    const whatsappMessage =
      `Hello ${siteConfig.name} (Ref: ${lead.referenceCode}),\n\n` +
      `I'm ${name}.\nEmail: ${email}\nStarting point: ${interest}\n\n${project}`;

    return NextResponse.json(
      {
        success: true,
        referenceCode: lead.referenceCode,
        whatsappUrl: siteConfig.getWhatsAppUrl(whatsappMessage),
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[Contact API] Database error:", (err as Error).message);
    return NextResponse.json(
      {
        success: false,
        error:
          "We could not save your inquiry right now due to a temporary service interruption. Please try again or message us directly via WhatsApp.",
      },
      { status: 503 }
    );
  }
}