import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/permissions";
import { z } from "zod";
import { recordAuditLog } from "@/lib/audit-log";
import { getClientIp } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

const settingsSchema = z.object({
  companyName: z.string().min(2).optional(),
  logoUrl: z.string().optional().or(z.literal("")),
  primaryColor: z.string().optional(),
  supportEmail: z.string().email().optional().or(z.literal("")),
  currency: z.string().optional(),
  taxRate: z.coerce.number().min(0).max(100).optional(),
});

// Company settings is a singleton document — get-or-create pattern.
async function getOrCreateSettings() {
  const existing = await prisma.companySettings.findFirst();
  if (existing) return existing;
  return prisma.companySettings.create({ data: {} });
}

export async function GET(req: Request) {
  const { error } = await requirePermission("settings.read", req);
  if (error) return error;
  const settings = await getOrCreateSettings();
  return NextResponse.json(settings);
}

export async function PUT(req: Request) {
  const { error, session } = await requirePermission("settings.write", req);
  if (error) return error;

  const body = await req.json();
  const result = settingsSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json({ error: result.error.errors[0]?.message || "Invalid input." }, { status: 400 });
  }

  const current = await getOrCreateSettings();
  const settings = await prisma.companySettings.update({ where: { id: current.id }, data: result.data });

  await recordAuditLog({
    actorId: (session?.user as { id?: string } | undefined)?.id,
    action: "COMPANY_SETTINGS_UPDATED",
    entity: "CompanySettings",
    entityId: settings.id,
    ipAddress: getClientIp(req),
  });

  return NextResponse.json(settings);
}
