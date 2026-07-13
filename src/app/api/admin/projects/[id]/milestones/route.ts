import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";
import { milestoneSchema } from "@/lib/validations";
import { recordAuditLog } from "@/lib/audit-log";
import { getClientIp } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function POST(req: Request, { params }: { params: { id: string } }) {
  const { error, session } = await requireAdmin();
  if (error) return error;

  const body = await req.json();
  const result = milestoneSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json({ error: result.error.errors[0]?.message || "Invalid input." }, { status: 400 });
  }

  const count = await prisma.projectMilestone.count({ where: { projectId: params.id } });
  const milestone = await prisma.projectMilestone.create({
    data: {
      projectId: params.id,
      title: result.data.title,
      dueDate: result.data.dueDate ? new Date(result.data.dueDate) : null,
      order: count,
    },
  });

  await recordAuditLog({
    actorId: (session?.user as { id?: string } | undefined)?.id,
    action: "MILESTONE_CREATED",
    entity: "Project",
    entityId: params.id,
    ipAddress: getClientIp(req),
  });

  return NextResponse.json({ success: true, milestone }, { status: 201 });
}
