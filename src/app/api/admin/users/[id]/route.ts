import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";
import { recordAuditLog } from "@/lib/audit-log";
import { getClientIp } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const { error, session } = await requireAdmin();
  if (error) return error;
  const data = await req.json();
  const allowed: Record<string, unknown> = {};
  if (data.role) allowed.role = data.role;
  if (data.name) allowed.name = data.name;
  if (data.company !== undefined) allowed.company = data.company;
  const user = await prisma.user.update({ where: { id: params.id }, data: allowed });

  await recordAuditLog({
    actorId: (session?.user as { id?: string } | undefined)?.id,
    action: "USER_UPDATED",
    entity: "User",
    entityId: user.id,
    metadata: allowed,
    ipAddress: getClientIp(req),
  });

  return NextResponse.json({ id: user.id, name: user.name, email: user.email, role: user.role });
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  const { error, session } = await requireAdmin();
  if (error) return error;
  await prisma.user.delete({ where: { id: params.id } });

  await recordAuditLog({
    actorId: (session?.user as { id?: string } | undefined)?.id,
    action: "USER_DELETED",
    entity: "User",
    entityId: params.id,
    ipAddress: getClientIp(req),
  });

  return NextResponse.json({ success: true });
}
