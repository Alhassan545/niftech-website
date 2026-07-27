import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireEmployee } from "@/lib/employee-auth";
import { timesheetSchema } from "@/lib/validations";
import { rateLimit } from "@/lib/rate-limit";
import { recordAuditLog } from "@/lib/audit-log";

export const dynamic = "force-dynamic";

export async function GET() {
  const { error, userId } = await requireEmployee();
  if (error) return error;

  const timesheets = await prisma.timesheet.findMany({
    where: { userId: userId! },
    orderBy: { date: "desc" },
  });
  return NextResponse.json(timesheets);
}

export async function POST(req: Request) {
  const { error, userId } = await requireEmployee();
  if (error) return error;

  const { success } = rateLimit(`employee-timesheets:${userId}`, 20, 60_000);
  if (!success) {
    return NextResponse.json({ error: "Too many requests. Please try again shortly." }, { status: 429 });
  }

  const body = await req.json();
  const result = timesheetSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json({ error: result.error.errors[0]?.message || "Invalid input." }, { status: 400 });
  }

  const { date, hours, projectId, notes } = result.data;
  const timesheet = await prisma.timesheet.create({
    data: {
      userId: userId!,
      date: new Date(date),
      hours,
      projectId: projectId || undefined,
      notes,
    },
  });

  await recordAuditLog({
    actorId: userId,
    action: "TIMESHEET_SUBMITTED",
    entity: "Timesheet",
    entityId: timesheet.id,
    metadata: { date, hours, projectId },
  });

  return NextResponse.json({ success: true, timesheet }, { status: 201 });
}
