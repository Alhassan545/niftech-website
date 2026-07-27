import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requirePermission, canAccessDepartmentResource } from "@/lib/permissions";
import { recordAuditLog } from "@/lib/audit-log";
import { getClientIp } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function GET(req: Request, { params }: { params: { id: string } }) {
  const { error } = await requirePermission("projects.read", req);
  if (error) return error;

  const project = await prisma.project.findUnique({
    where: { id: params.id },
    include: {
      client: { select: { id: true, name: true, email: true, company: true } },
      assignedTo: { select: { id: true, name: true, email: true } },
      milestones: { orderBy: { order: "asc" } },
      riskItems: { orderBy: { createdAt: "desc" } },
    },
  });
  if (!project) {
    return NextResponse.json({ error: "Project not found." }, { status: 404 });
  }
  return NextResponse.json(project);
}

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const { error, session } = await requirePermission("projects.read", req);
  if (error) return error;

  const user = session!.user as { id: string; role?: string };
  const existing = await prisma.project.findUnique({ where: { id: params.id }, select: { departmentId: true, assignedToId: true } });
  if (!existing) {
    return NextResponse.json({ error: "Project not found." }, { status: 404 });
  }
  const actor = await prisma.user.findUnique({ where: { id: user.id }, select: { departmentId: true } });
  if (!canAccessDepartmentResource({ id: user.id, role: user.role, departmentId: actor?.departmentId }, existing, "projects.manage")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const data = await req.json();
  const allowed: Record<string, unknown> = {};
  for (const key of ["name", "description", "status", "priority", "assignedToId", "departmentId", "budget"]) {
    if (data[key] !== undefined) allowed[key] = data[key];
  }
  if (data.progress !== undefined) allowed.progress = Math.max(0, Math.min(100, Number(data.progress)));
  if (data.startDate !== undefined) allowed.startDate = data.startDate ? new Date(data.startDate) : null;
  if (data.dueDate !== undefined) allowed.dueDate = data.dueDate ? new Date(data.dueDate) : null;
  if (data.status === "COMPLETED") allowed.completedAt = new Date();

  const project = await prisma.project.update({ where: { id: params.id }, data: allowed });

  await recordAuditLog({
    actorId: (session?.user as { id?: string } | undefined)?.id,
    action: "PROJECT_UPDATED",
    entity: "Project",
    entityId: project.id,
    metadata: allowed,
    ipAddress: getClientIp(req),
  });

  return NextResponse.json(project);
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  const { error, session } = await requirePermission("projects.manage", req);
  if (error) return error;
  await prisma.$transaction([
    prisma.projectMilestone.deleteMany({ where: { projectId: params.id } }),
    prisma.riskItem.deleteMany({ where: { projectId: params.id } }),
    prisma.project.delete({ where: { id: params.id } }),
  ]);
  await recordAuditLog({
    actorId: (session?.user as { id?: string } | undefined)?.id,
    action: "PROJECT_DELETED",
    entity: "Project",
    entityId: params.id,
    ipAddress: getClientIp(req),
  });
  return NextResponse.json({ success: true });
}
