import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";
import { applicationUpdateSchema } from "@/lib/validations";
import { recordAuditLog } from "@/lib/audit-log";
import { getClientIp } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const { error, session } = await requireAdmin();
  if (error) return error;
  const body = await req.json();
  const result = applicationUpdateSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json({ error: result.error.errors[0]?.message || "Invalid input." }, { status: 400 });
  }
  const { status, recruitmentStage, interviewNotes, notes } = result.data;
  const record = await prisma.careerApplication.update({
    where: { id: params.id },
    data: {
      ...(status !== undefined && { status }),
      ...(recruitmentStage !== undefined && { recruitmentStage }),
      ...(interviewNotes !== undefined && { interviewNotes }),
      ...(notes !== undefined && { notes }),
    },
  });

  await recordAuditLog({
    actorId: (session?.user as { id?: string } | undefined)?.id,
    action: "APPLICATION_UPDATED",
    entity: "CareerApplication",
    entityId: record.id,
    metadata: result.data,
    ipAddress: getClientIp(req),
  });

  return NextResponse.json(record);
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  const { error, session } = await requireAdmin();
  if (error) return error;
  await prisma.careerApplication.delete({ where: { id: params.id } });

  await recordAuditLog({
    actorId: (session?.user as { id?: string } | undefined)?.id,
    action: "APPLICATION_DELETED",
    entity: "CareerApplication",
    entityId: params.id,
    ipAddress: getClientIp(req),
  });

  return NextResponse.json({ success: true });
}
