import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/permissions";
import { recordAuditLog } from "@/lib/audit-log";
import { getClientIp } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const { error } = await requirePermission("tasks.write", req);
  if (error) return error;
  const data = await req.json();
  const allowed: Record<string, unknown> = {};
  for (const key of ["title", "description", "status", "relatedType", "relatedId"]) {
    if (data[key] !== undefined) allowed[key] = data[key];
  }
  if (data.dueDate !== undefined) {
    allowed.dueDate = data.dueDate ? new Date(data.dueDate) : null;
  }
  const task = await prisma.crmTask.update({ where: { id: params.id }, data: allowed });
  return NextResponse.json(task);
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  const { error, session } = await requirePermission("tasks.write", req);
  if (error) return error;
  await prisma.crmTask.delete({ where: { id: params.id } });
  await recordAuditLog({
    actorId: (session?.user as { id?: string } | undefined)?.id,
    action: "CRM_TASK_DELETED",
    entity: "CrmTask",
    entityId: params.id,
    ipAddress: getClientIp(req),
  });
  return NextResponse.json({ success: true });
}
