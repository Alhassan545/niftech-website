import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireEmployee } from "@/lib/employee-auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const { error } = await requireEmployee();
  if (error) return error;

  const announcements = await prisma.announcement.findMany({
    where: { audience: { in: ["ALL", "EMPLOYEES"] } },
    orderBy: [{ pinned: "desc" }, { createdAt: "desc" }],
    take: 20,
  });
  return NextResponse.json(announcements);
}
