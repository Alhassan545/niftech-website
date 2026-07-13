import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";
import { projectSchema } from "@/lib/validations";
import { recordAuditLog } from "@/lib/audit-log";
import { getClientIp } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;

  const projects = await prisma.project.findMany({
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
  const { error, session } = await requireAdmin();
  if (error) return error;

  const body = await req.json();
  const result = projectSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json({ error: result.error.errors[0]?.message || "Invalid input." }, { status: 400 });
  }

  const { name, description, status, priority, clientId, assignedToId, departmentId, startDate, dueDate, budget } = result.data;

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
