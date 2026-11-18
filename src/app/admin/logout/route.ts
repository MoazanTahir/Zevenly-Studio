import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { prisma } from "@/lib/db/prisma";
import { getAuthenticatedAdmin } from "@/lib/auth/session";

export async function POST() {
  const admin = await getAuthenticatedAdmin();
  if (admin?.sessionId) {
    await prisma.adminSession
      .update({
        where: { id: admin.sessionId },
        data: { revokedAt: new Date() },
      })
      .catch(() => {});
  }

  const cookieStore = await cookies();
  cookieStore.delete("zevenly_admin_session");

  return NextResponse.json({ success: true });
}