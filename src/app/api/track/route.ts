import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";
import { prisma } from "@/lib/db/prisma";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const sessionId = String(body.sessionId || "anon").slice(0, 80);
    const eventType = String(body.eventType || "PAGE_VIEW").slice(0, 50);
    const label = String(body.label || "Unknown").slice(0, 200);
    const path = String(body.path || "/").slice(0, 200);

    const rawIp =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "127.0.0.1";
    const ipHash = crypto
      .createHash("sha256")
      .update(rawIp)
      .digest("hex")
      .slice(0, 16);
    const userAgent = (req.headers.get("user-agent") || "").slice(0, 300);

    const now = new Date();
    const dayOfWeek = now.toLocaleDateString("en-US", {
      weekday: "long",
      timeZone: "Asia/Karachi",
    });
    const monthName = now.toLocaleDateString("en-US", {
      month: "long",
      timeZone: "Asia/Karachi",
    });
    const year = Number(
      now.toLocaleDateString("en-US", {
        year: "numeric",
        timeZone: "Asia/Karachi",
      })
    );

    await prisma.visitorEvent.create({
      data: {
        sessionId,
        eventType,
        label,
        path,
        ipHash,
        userAgent,
        dayOfWeek,
        monthName,
        year,
      },
    });

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 200 });
  }
}