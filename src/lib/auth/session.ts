import { cookies } from "next/headers";
import { jwtVerify } from "jose";
import { prisma } from "@/lib/db/prisma";

function getJwtSecretKey() {
  const raw =
    process.env.ADMIN_JWT_SECRET ||
    "zevenly_fallback_super_secret_key_change_in_prod_2026";
  return new TextEncoder().encode(raw);
}

export async function getAuthenticatedAdmin() {
  try {
    const cookieStore = await cookies();
    const token = cookieStore.get("zevenly_admin_session")?.value;
    if (!token) return null;

    const { payload } = await jwtVerify(token, getJwtSecretKey());
    const userId = typeof payload.sub === "string" ? payload.sub : null;
    const sessionId = typeof payload.sid === "string" ? payload.sid : null;
    if (!userId || !sessionId) return null;

    const session = await prisma.adminSession.findUnique({
      where: { id: sessionId },
      include: { user: true },
    });

    if (!session || session.revokedAt || session.expiresAt < new Date()) {
      return null;
    }

    if (session.user.tokenVersion !== payload.tv) {
      return null;
    }

    return {
      id: session.user.id,
      email: session.user.email,
      role: session.user.role,
      sessionId: session.id,
    };
  } catch {
    return null;
  }
}