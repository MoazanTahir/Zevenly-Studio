import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import { SignJWT } from "jose";
import { prisma } from "@/lib/db/prisma";
import { adminLoginSchema } from "@/lib/validation/schemas";
import { checkRateLimit } from "@/lib/security/rate-limit";

function getJwtSecretKey() {
  const raw =
    process.env.ADMIN_JWT_SECRET ||
    "zevenly_fallback_super_secret_key_change_in_prod_2026";
  return new TextEncoder().encode(raw);
}

export async function POST(req: NextRequest) {
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "127.0.0.1";

  const rate = checkRateLimit(`admin-login:${ip}`, 10, 15 * 60 * 1000);
  if (!rate.allowed) {
    return NextResponse.json(
      {
        error: `Too many login attempts. Try again in ${rate.retryAfterSec}s.`,
      },
      { status: 429 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = adminLoginSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });
  }

  const { email, password } = parsed.data;

  try {
    const user = await prisma.adminUser.findUnique({
      where: { email },
    });

    if (!user) {
      return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });
    }

    if (user.lockedUntil && user.lockedUntil > new Date()) {
      return NextResponse.json(
        { error: "Account temporarily locked due to failed attempts. Try again later." },
        { status: 423 }
      );
    }

    const passwordValid = await bcrypt.compare(password, user.passwordHash);
    if (!passwordValid) {
      const nextAttempts = user.failedAttempts + 1;
      await prisma.adminUser.update({
        where: { id: user.id },
        data: {
          failedAttempts: nextAttempts,
          lockedUntil:
            nextAttempts >= 5 ? new Date(Date.now() + 15 * 60 * 1000) : null,
        },
      });
      return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });
    }

    // Reset failed attempts on valid login
    await prisma.adminUser.update({
      where: { id: user.id },
      data: { failedAttempts: 0, lockedUntil: null },
    });

    const ipHash = crypto
      .createHash("sha256")
      .update(ip)
      .digest("hex")
      .slice(0, 16);
    const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 7); // 7 days

    const session = await prisma.adminSession.create({
      data: {
        userId: user.id,
        expiresAt,
        ipHash,
        userAgent: (req.headers.get("user-agent") || "").slice(0, 300),
      },
    });

    const token = await new SignJWT({
      sub: user.id,
      sid: session.id,
      email: user.email,
      role: user.role,
      tv: user.tokenVersion,
    })
      .setProtectedHeader({ alg: "HS256" })
      .setIssuedAt()
      .setExpirationTime("7d")
      .sign(getJwtSecretKey());

    const res = NextResponse.json({ success: true });
    res.cookies.set("zevenly_admin_session", token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return res;
  } catch (err) {
    console.error("[Admin Login Error]:", err);
    return NextResponse.json(
      {
        error:
          "Database connection failed. Ensure PostgreSQL is running and run 'npx prisma db push && npx tsx prisma/seed.ts'.",
      },
      { status: 503 }
    );
  }
}