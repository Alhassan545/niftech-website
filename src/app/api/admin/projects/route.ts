import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requirePermission, hasPermission } from "@/lib/permissions";
import { projectSchema } from "@/lib/validations";
import { recordAuditLog } from "@/lib/audit-log";
import { getClientIp } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const { error, session } = await requirePermission("projects.read", req);
  if (error) return error;

  const user = session!.user as { id: string; role?: string };
  // PROJECT_MANAGER (no company-wide projects.write) only sees projects in
  // their own department or directly assigned to them.
  let where: Record<string, unknown> = {};
  if (!hasPermission(user.role, "projects.manage")) {
    const actor = await prisma.user.findUnique({ where: { id: user.id }, select: { departmentId: true } });
    where = { OR: [{ assignedToId: user.id }, ...(actor?.departmentId ? [{ departmentId: actor.departmentId }] : [])] };
  }

  const projects = await prisma.project.findMany({
    where,
    orderBy: { createdAt: "desc" },
    include: {
      client: { select: { id: true, name: true, email: true, company: true } },
      assignedTo: { select: { id: true, name: true, email: true } },
      milestones: { select: { id: true, completed: true } },
    },
  });
  return NextResponse.json(projects);
}

export async function POST(req: Request) {
  const { error, session } = await requirePermission("projects.read", req);
  if (error) return error;

  const user = session!.user as { id: string; role?: string };
  const canCreateAny = hasPermission(user.role, "projects.manage");
  if (!canCreateAny && user.role !== "PROJECT_MANAGER") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

  const body = await req.json();
  const result = projectSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json({ error: result.error.errors[0]?.message || "Invalid input." }, { status: 400 });
  }

  const { name, description, status, priority, clientId, assignedToId, departmentId, startDate, dueDate, budget } = result.data;

  // PROJECT_MANAGER may only create projects assigned to themselves or in their own department.
  if (!canCreateAny) {
    const actor = await prisma.user.findUnique({ where: { id: user.id }, select: { departmentId: true } });
    const ownedByActor = assignedToId === user.id || (!!departmentId && !!actor?.departmentId && departmentId === actor.departmentId);
    if (!ownedByActor) {
      return NextResponse.json({ error: "You may only create projects assigned to yourself or your own department." }, { status: 403 });
    }
  }

  const client = await prisma.user.findUnique({ where: { id: clientId } });
  if (!client) {
    return NextResponse.json({ error: "Client not found." }, { status: 404 });
  }

  const project = await prisma.project.create({
    data: {
      name,
      description,
      status,
      priority,
      clientId,
      assignedToId: assignedToId || null,
      departmentId: departmentId || null,
      startDate: startDate ? new Date(startDate) : null,
      dueDate: dueDate ? new Date(dueDate) : null,
      budget,
    },
  });

  await recordAuditLog({
    actorId: (session?.user as { id?: string } | undefined)?.id,
    action: "PROJECT_CREATED",
    entity: "Project",
    entityId: project.id,
    ipAddress: getClientIp(req),
  });

  return NextResponse.json({ success: true, project }, { status: 201 });
}
