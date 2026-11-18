import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db/prisma";
import { getAuthenticatedAdmin } from "@/lib/auth/session";
import { LeadStatus, Prisma } from "@prisma/client";

export async function GET(req: NextRequest) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const status = searchParams.get("status");
  const q = searchParams.get("q")?.trim();
  const sort = searchParams.get("sort") === "asc" ? "asc" : "desc";
  const page = Math.max(1, Number(searchParams.get("page") || 1));
  const pageSize = 15;

  const where: Prisma.ContactLeadWhereInput = {};
  if (
    status &&
    ["NEW", "CONTACTED", "IN_PROGRESS", "COMPLETED", "ARCHIVED"].includes(
      status
    )
  ) {
    where.status = status as LeadStatus;
  }
  if (q) {
    where.OR = [
      { name: { contains: q, mode: "insensitive" } },
      { email: { contains: q, mode: "insensitive" } },
      { referenceCode: { contains: q, mode: "insensitive" } },
      { project: { contains: q, mode: "insensitive" } },
    ];
  }

  const [leads, total, counts] = await Promise.all([
    prisma.contactLead.findMany({
      where,
      orderBy: { createdAt: sort },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.contactLead.count({ where }),
    prisma.contactLead.groupBy({
      by: ["status"],
      _count: { _all: true },
    }),
  ]);

  return NextResponse.json({
    leads,
    total,
    page,
    totalPages: Math.max(1, Math.ceil(total / pageSize)),
    counts,
  });
}