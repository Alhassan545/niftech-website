import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/permissions";
import { recordAuditLog } from "@/lib/audit-log";
import { getClientIp } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const { error } = await requirePermission("roles.write", req);
  if (error) return error;
  const data = await req.json();
  const allowed: Record<string, unknown> = {};
  for (const key of ["name", "baseAccess", "description"]) {
    if (data[key] !== undefined) allowed[key] = data[key];
  }
  if (data.permissions !== undefined) allowed.permissions = JSON.stringify(data.permissions);
  const role = await prisma.role.update({ where: { id: params.id }, data: allowed });
  return NextResponse.json(role);
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  const { error, session } = await requirePermission("roles.write", req);
  if (error) return error;
  await prisma.role.delete({ where: { id: params.id } });
  await recordAuditLog({
    actorId: (session?.user as { id?: string } | undefined)?.id,
    action: "ROLE_DELETED",
    entity: "Role",
    entityId: params.id,
    ipAddress: getClientIp(req),
  });
  return NextResponse.json({ success: true });
}
