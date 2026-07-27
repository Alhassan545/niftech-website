import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/permissions";
import { ROLES } from "@/lib/role-groups";
import { recordAuditLog } from "@/lib/audit-log";
import { getClientIp } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const { error, session } = await requirePermission("users.write", req);
  if (error) return error;
  const actor = session!.user as { id?: string; role?: string };

  const data = await req.json();
  const allowed: Record<string, unknown> = {};
  if (data.role) {
    if (!(ROLES as readonly string[]).includes(data.role)) {
      return NextResponse.json({ error: "Invalid role." }, { status: 400 });
    }
    // Prevention of privilege escalation: only a SUPER_ADMIN may grant or
    // revoke the SUPER_ADMIN role.
    const target = await prisma.user.findUnique({ where: { id: params.id }, select: { role: true } });
    const grantingSuperAdmin = data.role === "SUPER_ADMIN";
    const revokingSuperAdmin = target?.role === "SUPER_ADMIN" && data.role !== "SUPER_ADMIN";
    if ((grantingSuperAdmin || revokingSuperAdmin) && actor.role !== "SUPER_ADMIN") {
      await recordAuditLog({
        actorId: actor.id,
        action: "ACCESS_DENIED",
        entity: "User",
        entityId: params.id,
        metadata: { reason: "privilege_escalation_attempt", attemptedRole: data.role },
        ipAddress: getClientIp(req),
      });
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }
    allowed.role = data.role;
  }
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
  const { error, session } = await requirePermission("users.write", req);
  if (error) return error;
  const actor = session!.user as { id?: string; role?: string };

  const target = await prisma.user.findUnique({ where: { id: params.id }, select: { role: true } });
  if (target?.role === "SUPER_ADMIN" && actor.role !== "SUPER_ADMIN") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }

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
