import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/permissions";
import { transferDepartmentSchema } from "@/lib/validations";
import { recordAuditLog } from "@/lib/audit-log";
import { getClientIp } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function POST(req: Request, { params }: { params: { id: string } }) {
  const { error, session } = await requirePermission("employees.manage", req);
  if (error) return error;

  const body = await req.json();
  const result = transferDepartmentSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json({ error: result.error.errors[0]?.message || "Invalid input." }, { status: 400 });
  }

  const department = await prisma.department.findUnique({ where: { id: result.data.departmentId } });
  if (!department) {
    return NextResponse.json({ error: "Department not found." }, { status: 404 });
  }

  const employee = await prisma.user.update({
    where: { id: params.id },
    data: { departmentId: result.data.departmentId, department: department.name },
  });

  await recordAuditLog({
    actorId: (session?.user as { id?: string } | undefined)?.id,
    action: "EMPLOYEE_TRANSFERRED",
    entity: "User",
    entityId: employee.id,
    metadata: { departmentId: result.data.departmentId, departmentName: department.name },
    ipAddress: getClientIp(req),
  });

  return NextResponse.json({ success: true, employee: { id: employee.id, departmentId: employee.departmentId } });
}
