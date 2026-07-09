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
  for (const key of ["name", "email", "phone", "companyId", "source", "status", "notes"]) {
    if (data[key] !== undefined) allowed[key] = data[key];
  }
  const lead = await prisma.lead.update({ where: { id: params.id }, data: allowed });
  return NextResponse.json(lead);
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  const { error, session } = await requireAdmin();
  if (error) return error;
  await prisma.lead.delete({ where: { id: params.id } });
  await recordAuditLog({
    actorId: (session?.user as { id?: string } | undefined)?.id,
    action: "LEAD_DELETED",
    entity: "Lead",
    entityId: params.id,
    ipAddress: getClientIp(req),
  });
  return NextResponse.json({ success: true });
}
