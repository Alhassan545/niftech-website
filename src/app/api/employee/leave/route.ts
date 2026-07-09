import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireEmployee } from "@/lib/employee-auth";
import { leaveRequestSchema } from "@/lib/validations";

export const dynamic = "force-dynamic";

export async function GET() {
  const { error, userId } = await requireEmployee();
  if (error) return error;

  const leaveRequests = await prisma.leaveRequest.findMany({
    where: { userId: userId! },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(leaveRequests);
}

export async function POST(req: Request) {
  const { error, userId } = await requireEmployee();
  if (error) return error;

  const body = await req.json();
  const result = leaveRequestSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json({ error: result.error.errors[0]?.message || "Invalid input." }, { status: 400 });
  }

  const { type, startDate, endDate, reason } = result.data;
  const leaveRequest = await prisma.leaveRequest.create({
    data: {
      userId: userId!,
      type,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      reason,
    },
  });

  return NextResponse.json({ success: true, leaveRequest }, { status: 201 });
}
