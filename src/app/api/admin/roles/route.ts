import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/permissions";
import { ROLES } from "@/lib/role-groups";
import { z } from "zod";
import { recordAuditLog } from "@/lib/audit-log";
import { getClientIp } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

const roleSchema = z.object({
  name: z.string().min(2, "Role name must be at least 2 characters"),
  baseAccess: z.enum(ROLES).default("EMPLOYEE"),
  permissions: z.array(z.string()).default([]),
  description: z.string().optional(),
});

export async function GET(req: Request) {
  const { error } = await requirePermission("roles.read", req);
  if (error) return error;
  const roles = await prisma.role.findMany({ orderBy: { name: "asc" } });
  return NextResponse.json(roles);
}

export async function POST(req: Request) {
  const { error, session } = await requirePermission("roles.write", req);
  if (error) return error;

  const body = await req.json();
  const result = roleSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json({ error: result.error.errors[0]?.message || "Invalid input." }, { status: 400 });
  }

  const existing = await prisma.role.findUnique({ where: { name: result.data.name } });
  if (existing) {
    return NextResponse.json({ error: "A role with this name already exists." }, { status: 409 });
  }

  const role = await prisma.role.create({
    data: { ...result.data, permissions: JSON.stringify(result.data.permissions) },
  });

  await recordAuditLog({
    actorId: (session?.user as { id?: string } | undefined)?.id,
    action: "ROLE_CREATED",
    entity: "Role",
    entityId: role.id,
    ipAddress: getClientIp(req),
  });

  return NextResponse.json({ success: true, role }, { status: 201 });
}
