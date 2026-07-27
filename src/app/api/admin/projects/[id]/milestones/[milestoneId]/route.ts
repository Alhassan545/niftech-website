import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requirePermission, canAccessDepartmentResource } from "@/lib/permissions";

export const dynamic = "force-dynamic";

async function assertProjectAccess(userId: string, role: string | undefined, projectId: string) {
  const project = await prisma.project.findUnique({ where: { id: projectId }, select: { departmentId: true, assignedToId: true } });
  if (!project) return NextResponse.json({ error: "Project not found." }, { status: 404 });
  const actor = await prisma.user.findUnique({ where: { id: userId }, select: { departmentId: true } });
  if (!canAccessDepartmentResource({ id: userId, role, departmentId: actor?.departmentId }, project, "projects.manage")) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  return null;
}

export async function PUT(req: Request, { params }: { params: { id: string; milestoneId: string } }) {
  const { error, session } = await requirePermission("projects.read", req);
  if (error) return error;
  const user = session!.user as { id: string; role?: string };
  const forbidden = await assertProjectAccess(user.id, user.role, params.id);
  if (forbidden) return forbidden;
  const data = await req.json();
  const update: Record<string, unknown> = {};
  if (typeof data.completed === "boolean") {
    update.completed = data.completed;
    update.completedAt = data.completed ? new Date() : null;
  }
  if (data.title !== undefined) update.title = data.title;
  const milestone = await prisma.projectMilestone.update({ where: { id: params.milestoneId }, data: update });
  return NextResponse.json(milestone);
}

export async function DELETE(req: Request, { params }: { params: { id: string; milestoneId: string } }) {
  const { error, session } = await requirePermission("projects.read", req);
  if (error) return error;
  const user = session!.user as { id: string; role?: string };
  const forbidden = await assertProjectAccess(user.id, user.role, params.id);
  if (forbidden) return forbidden;
  await prisma.projectMilestone.delete({ where: { id: params.milestoneId } });
  return NextResponse.json({ success: true });
}
