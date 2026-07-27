import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requirePermission, hasPermission } from "@/lib/permissions";
import { employeeProfileSchema } from "@/lib/validations";
import { recordAuditLog } from "@/lib/audit-log";
import { getClientIp } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function GET(req: Request, { params }: { params: { id: string } }) {
  const { error } = await requirePermission("employees.read", req);
  if (error) return error;

  const employee = await prisma.user.findUnique({
    where: { id: params.id },
    include: {
      employeeDept: { select: { id: true, name: true } },
      promotionHistory: { orderBy: { effectiveDate: "desc" } },
      disciplinaryRecords: { orderBy: { issuedDate: "desc" } },
      employeeNotes: { orderBy: { createdAt: "desc" } },
      assetAssignments: {
        where: { returnedDate: null },
        include: { asset: { select: { id: true, name: true, category: true } } },
      },
      performanceReviews: { orderBy: { createdAt: "desc" } },
    },
  });

  if (!employee) {
    return NextResponse.json({ error: "Employee not found." }, { status: 404 });
  }

  const { password, mfaSecret, ...safe } = employee;
  return NextResponse.json(safe);
}

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const { error, session } = await requirePermission("employees.write", req);
  if (error) return error;

  const body = await req.json();

  // Deactivate/reactivate is a higher-privilege "manage" action.
  if (typeof body.isActive === "boolean") {
    const role = (session?.user as { role?: string } | undefined)?.role;
    if (!hasPermission(role, "employees.manage")) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
  }

  const result = employeeProfileSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json({ error: result.error.errors[0]?.message || "Invalid input." }, { status: 400 });
  }

  const data = result.data;
  const update: Record<string, unknown> = {};
  for (const key of [
    "name", "jobTitle", "employmentType", "salaryGrade", "bankName", "bankAccountNo",
    "emergencyContactName", "emergencyContactPhone", "emergencyContactRelation", "photoUrl",
  ] as const) {
    if (data[key] !== undefined) update[key] = data[key];
  }
  if (data.employeeId !== undefined) update.employeeId = data.employeeId || null;
  if (data.departmentId !== undefined) update.departmentId = data.departmentId || null;
  if (data.supervisorId !== undefined) update.supervisorId = data.supervisorId || null;
  if (data.contractStart !== undefined) update.contractStart = data.contractStart ? new Date(data.contractStart) : null;
  if (data.contractEnd !== undefined) update.contractEnd = data.contractEnd ? new Date(data.contractEnd) : null;
  if (data.hireDate !== undefined) update.hireDate = data.hireDate ? new Date(data.hireDate) : null;
  if (data.skills !== undefined) update.skills = JSON.stringify(data.skills);
  if (data.languages !== undefined) update.languages = JSON.stringify(data.languages);

  // Deactivate / reactivate toggle (explicit field, not part of the general schema to avoid accidental overwrite)
  if (typeof body.isActive === "boolean") {
    update.isActive = body.isActive;
    update.deactivatedAt = body.isActive ? null : new Date();
  }

  const employee = await prisma.user.update({ where: { id: params.id }, data: update });

  await recordAuditLog({
    actorId: (session?.user as { id?: string } | undefined)?.id,
    action: typeof body.isActive === "boolean" ? (body.isActive ? "EMPLOYEE_REACTIVATED" : "EMPLOYEE_DEACTIVATED") : "EMPLOYEE_PROFILE_UPDATED",
    entity: "User",
    entityId: employee.id,
    ipAddress: getClientIp(req),
  });

  const { password, mfaSecret, ...safe } = employee;
  return NextResponse.json(safe);
}
