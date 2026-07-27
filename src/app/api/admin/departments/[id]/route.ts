import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/permissions";
import { recordAuditLog } from "@/lib/audit-log";
import { getClientIp } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const { error } = await requirePermission("departments.write", req);
  if (error) return error;
  const data = await req.json();
  const allowed: Record<string, unknown> = {};
  for (const key of ["name", "description", "managerId", "budget", "documents", "kpis"]) {
    if (data[key] !== undefined) allowed[key] = data[key];
  }
  const department = await prisma.department.update({ where: { id: params.id }, data: allowed });
  return NextResponse.json(department);
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  const { error, session } = await requirePermission("departments.write", req);
  if (error) return error;

  const staffCount = await prisma.user.count({ where: { departmentId: params.id } });
  if (staffCount > 0) {
    return NextResponse.json(
      { error: "Cannot delete a department with assigned staff. Transfer staff first." },
      { status: 409 }
    );
  }

  await prisma.department.delete({ where: { id: params.id } });
  await recordAuditLog({
    actorId: (session?.user as { id?: string } | undefined)?.id,
    action: "DEPARTMENT_DELETED",
    entity: "Department",
    entityId: params.id,
    ipAddress: getClientIp(req),
  });
  return NextResponse.json({ success: true });
}
