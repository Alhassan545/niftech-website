import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";
import { recordAuditLog } from "@/lib/audit-log";
import { getClientIp } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const { error } = await requireAdmin();
  if (error) return error;
  const data = await req.json();
  const allowed: Record<string, unknown> = {};
  for (const key of ["title", "companyId", "stage", "value", "currency", "notes"]) {
    if (data[key] !== undefined) allowed[key] = data[key];
  }
  // StatusSelect (shared admin component) always sends { status }; map it to this model's "stage" field.
  if (data.status !== undefined) allowed.stage = data.status;
  if (data.expectedCloseDate !== undefined) {
    allowed.expectedCloseDate = data.expectedCloseDate ? new Date(data.expectedCloseDate) : null;
  }
  const opportunity = await prisma.opportunity.update({ where: { id: params.id }, data: allowed });
  return NextResponse.json(opportunity);
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  const { error, session } = await requireAdmin();
  if (error) return error;
  await prisma.opportunity.delete({ where: { id: params.id } });
  await recordAuditLog({
    actorId: (session?.user as { id?: string } | undefined)?.id,
    action: "OPPORTUNITY_DELETED",
    entity: "Opportunity",
    entityId: params.id,
    ipAddress: getClientIp(req),
  });
  return NextResponse.json({ success: true });
}
