import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/permissions";
import { departmentSchema } from "@/lib/validations";
import { recordAuditLog } from "@/lib/audit-log";
import { getClientIp } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const { error } = await requirePermission("departments.read", req);
  if (error) return error;

  const departments = await prisma.department.findMany({
    orderBy: { name: "asc" },
    include: {
      manager: { select: { id: true, name: true, email: true } },
      staff: { select: { id: true, name: true, email: true, jobTitle: true } },
    },
  });
  return NextResponse.json(departments);
}

export async function POST(req: Request) {
  const { error, session } = await requirePermission("departments.write", req);
  if (error) return error;

  const body = await req.json();
  const result = departmentSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json({ error: result.error.errors[0]?.message || "Invalid input." }, { status: 400 });
  }

  const { name, description, managerId, budget } = result.data;

  const existing = await prisma.department.findUnique({ where: { name } });
  if (existing) {
    return NextResponse.json({ error: "A department with this name already exists." }, { status: 409 });
  }

  const department = await prisma.department.create({
    data: { name, description, managerId: managerId || null, budget },
  });

  await recordAuditLog({
    actorId: (session?.user as { id?: string } | undefined)?.id,
    action: "DEPARTMENT_CREATED",
    entity: "Department",
    entityId: department.id,
    ipAddress: getClientIp(req),
  });

  return NextResponse.json({ success: true, department }, { status: 201 });
}
