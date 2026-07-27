import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/permissions";
import { assetAssignSchema } from "@/lib/validations";
import { recordAuditLog } from "@/lib/audit-log";
import { getClientIp } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

// Assign the asset to an employee.
export async function POST(req: Request, { params }: { params: { id: string } }) {
  const { error, session } = await requirePermission("assets.write", req);
  if (error) return error;

  const body = await req.json();
  const result = assetAssignSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json({ error: result.error.errors[0]?.message || "Invalid input." }, { status: 400 });
  }

  const asset = await prisma.asset.findUnique({ where: { id: params.id } });
  if (!asset) {
    return NextResponse.json({ error: "Asset not found." }, { status: 404 });
  }
  if (asset.status === "ASSIGNED") {
    return NextResponse.json({ error: "Asset is already assigned. Return it first." }, { status: 400 });
  }

  const [assignment] = await prisma.$transaction([
    prisma.assetAssignment.create({
      data: { assetId: params.id, userId: result.data.userId, notes: result.data.notes },
    }),
    prisma.asset.update({ where: { id: params.id }, data: { status: "ASSIGNED" } }),
  ]);

  await recordAuditLog({
    actorId: (session?.user as { id?: string } | undefined)?.id,
    action: "ASSET_ASSIGNED",
    entity: "Asset",
    entityId: params.id,
    metadata: { userId: result.data.userId },
    ipAddress: getClientIp(req),
  });

  return NextResponse.json({ success: true, assignment }, { status: 201 });
}

// Return the currently assigned asset.
export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  const { error, session } = await requirePermission("assets.write", req);
  if (error) return error;

  const activeAssignment = await prisma.assetAssignment.findFirst({
    where: { assetId: params.id, returnedDate: null },
    orderBy: { assignedDate: "desc" },
  });
  if (!activeAssignment) {
    return NextResponse.json({ error: "This asset has no active assignment." }, { status: 400 });
  }

  await prisma.$transaction([
    prisma.assetAssignment.update({ where: { id: activeAssignment.id }, data: { returnedDate: new Date() } }),
    prisma.asset.update({ where: { id: params.id }, data: { status: "AVAILABLE" } }),
  ]);

  await recordAuditLog({
    actorId: (session?.user as { id?: string } | undefined)?.id,
    action: "ASSET_RETURNED",
    entity: "Asset",
    entityId: params.id,
    ipAddress: getClientIp(req),
  });

  return NextResponse.json({ success: true });
}
