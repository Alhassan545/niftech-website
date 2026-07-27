import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/permissions";
import { recordAuditLog } from "@/lib/audit-log";
import { getClientIp } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const { error } = await requirePermission("assets.write", req);
  if (error) return error;
  const data = await req.json();
  const allowed: Record<string, unknown> = {};
  for (const key of ["name", "category", "serialNumber", "notes"]) {
    if (data[key] !== undefined) allowed[key] = data[key];
  }
  if (data.status !== undefined) allowed.status = data.status;
  if (data.purchaseDate !== undefined) allowed.purchaseDate = data.purchaseDate ? new Date(data.purchaseDate) : null;
  if (data.warrantyUntil !== undefined) allowed.warrantyUntil = data.warrantyUntil ? new Date(data.warrantyUntil) : null;
  const asset = await prisma.asset.update({ where: { id: params.id }, data: allowed });
  return NextResponse.json(asset);
}

export async function DELETE(req: Request, { params }: { params: { id: string } }) {
  const { error, session } = await requirePermission("assets.write", req);
  if (error) return error;
  await prisma.assetAssignment.deleteMany({ where: { assetId: params.id } });
  await prisma.asset.delete({ where: { id: params.id } });
  await recordAuditLog({
    actorId: (session?.user as { id?: string } | undefined)?.id,
    action: "ASSET_DELETED",
    entity: "Asset",
    entityId: params.id,
    ipAddress: getClientIp(req),
  });
  return NextResponse.json({ success: true });
}
