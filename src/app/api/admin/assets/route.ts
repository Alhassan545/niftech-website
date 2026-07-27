import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/permissions";
import { assetSchema } from "@/lib/validations";
import { recordAuditLog } from "@/lib/audit-log";
import { getClientIp } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function GET(req: Request) {
  const { error } = await requirePermission("assets.read", req);
  if (error) return error;

  const assets = await prisma.asset.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      assignments: {
        where: { returnedDate: null },
        orderBy: { assignedDate: "desc" },
        take: 1,
        include: { user: { select: { id: true, name: true, email: true } } },
      },
    },
  });
  return NextResponse.json(assets);
}

export async function POST(req: Request) {
  const { error, session } = await requirePermission("assets.write", req);
  if (error) return error;

  const body = await req.json();
  const result = assetSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json({ error: result.error.errors[0]?.message || "Invalid input." }, { status: 400 });
  }

  const { name, category, serialNumber, purchaseDate, warrantyUntil, status, notes } = result.data;

  if (serialNumber) {
    const existing = await prisma.asset.findUnique({ where: { serialNumber } });
    if (existing) {
      return NextResponse.json({ error: "An asset with this serial number already exists." }, { status: 409 });
    }
  }

  const asset = await prisma.asset.create({
    data: {
      name,
      category,
      serialNumber: serialNumber || null,
      purchaseDate: purchaseDate ? new Date(purchaseDate) : null,
      warrantyUntil: warrantyUntil ? new Date(warrantyUntil) : null,
      status,
      notes,
    },
  });

  await recordAuditLog({
    actorId: (session?.user as { id?: string } | undefined)?.id,
    action: "ASSET_CREATED",
    entity: "Asset",
    entityId: asset.id,
    ipAddress: getClientIp(req),
  });

  return NextResponse.json({ success: true, asset }, { status: 201 });
}
