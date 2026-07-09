import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireEmployee } from "@/lib/employee-auth";
import { timesheetSchema } from "@/lib/validations";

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

  return NextResponse.json({ success: true, timesheet }, { status: 201 });
}
