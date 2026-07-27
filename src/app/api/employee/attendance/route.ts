import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireEmployee } from "@/lib/employee-auth";
import { attendanceClockSchema } from "@/lib/validations";
import { rateLimit } from "@/lib/rate-limit";
import { recordAuditLog } from "@/lib/audit-log";

export const dynamic = "force-dynamic";

function startOfDay(d: Date) {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
}
function endOfDay(d: Date) {
  const x = new Date(d);
  x.setHours(23, 59, 59, 999);
  return x;
}

export async function GET() {
  const { error, userId } = await requireEmployee();
  if (error) return error;

  const records = await prisma.attendance.findMany({
    where: { userId: userId! },
    orderBy: { date: "desc" },
    take: 30,
  });
  return NextResponse.json(records);
}

export async function POST(req: Request) {
  const { error, userId } = await requireEmployee();
  if (error) return error;

  const { success } = rateLimit(`employee-attendance:${userId}`, 10, 60_000);
  if (!success) {
    return NextResponse.json({ error: "Too many requests. Please try again shortly." }, { status: 429 });
  }

  const body = await req.json();
  const result = attendanceClockSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json({ error: result.error.errors[0]?.message || "Invalid input." }, { status: 400 });
  }

  const now = new Date();
  const today = startOfDay(now);

  const existing = await prisma.attendance.findFirst({
    where: { userId: userId!, date: { gte: today, lte: endOfDay(now) } },
  });

  if (result.data.action === "CLOCK_IN") {
    if (existing) {
      return NextResponse.json({ error: "Already clocked in today." }, { status: 400 });
    }
    const record = await prisma.attendance.create({
      data: { userId: userId!, date: today, clockIn: now, status: "PRESENT" },
    });
    await recordAuditLog({ actorId: userId, action: "ATTENDANCE_CLOCK_IN", entity: "Attendance", entityId: record.id });
    return NextResponse.json({ success: true, record }, { status: 201 });
  }

  // CLOCK_OUT
  if (!existing) {
    return NextResponse.json({ error: "You have not clocked in today." }, { status: 400 });
  }
  if (existing.clockOut) {
    return NextResponse.json({ error: "Already clocked out today." }, { status: 400 });
  }
  const record = await prisma.attendance.update({
    where: { id: existing.id },
    data: { clockOut: now },
  });
  await recordAuditLog({ actorId: userId, action: "ATTENDANCE_CLOCK_OUT", entity: "Attendance", entityId: record.id });
  return NextResponse.json({ success: true, record });
}
