import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireEmployee } from "@/lib/employee-auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const { error, userId } = await requireEmployee();
  if (error) return error;

  const reviews = await prisma.performanceReview.findMany({
    where: { userId: userId! },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(reviews);
}
