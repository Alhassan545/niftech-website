import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/permissions";
import { crmTaskSchema } from "@/lib/validations";
import { recordAuditLog } from "@/lib/audit-log";
import { getClientIp } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const { error } = await requirePermission("tasks.read", req);
  if (error) return error;
  const tasks = await prisma.crmTask.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json(tasks);
}

export async function POST(req: Request) {
  const { error, session } = await requirePermission("tasks.write", req);
  if (error) return error;

  const body = await req.json();
  const result = crmTaskSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json({ error: result.error.errors[0]?.message || "Invalid input." }, { status: 400 });
  }

  const { title, description, dueDate, status, relatedType, relatedId } = result.data;
  const assignedToId = (session?.user as { id?: string } | undefined)?.id;

  const task = await prisma.crmTask.create({
    data: {
      title,
      description,
      dueDate: dueDate ? new Date(dueDate) : null,
      status,
      relatedType: relatedType || null,
      relatedId: relatedId || null,
      assignedToId: assignedToId || null,
    },
  });

  await recordAuditLog({
    actorId: assignedToId,
    action: "CRM_TASK_CREATED",
    entity: "CrmTask",
    entityId: task.id,
    ipAddress: getClientIp(req),
  });

  return NextResponse.json({ success: true, task }, { status: 201 });
}
