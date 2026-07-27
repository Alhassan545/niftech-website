import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";
import { companySchema } from "@/lib/validations";
import { recordAuditLog } from "@/lib/audit-log";
import { getClientIp } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;
  const companies = await prisma.company.findMany({
    orderBy: { createdAt: "desc" },
    include: { leads: { select: { id: true } }, opportunities: { select: { id: true } } },
  });
  return NextResponse.json(companies);
}

export async function POST(req: Request) {
  const { error, session } = await requireAdmin();
  if (error) return error;

  const body = await req.json();
  const result = companySchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json({ error: result.error.errors[0]?.message || "Invalid input." }, { status: 400 });
  }

  const { name, industry, website, phone, address, notes } = result.data;
  const company = await prisma.company.create({
    data: { name, industry, website: website || null, phone, address, notes },
  });

  await recordAuditLog({
    actorId: (session?.user as { id?: string } | undefined)?.id,
    action: "COMPANY_CREATED",
    entity: "Company",
    entityId: company.id,
    ipAddress: getClientIp(req),
  });

  return NextResponse.json({ success: true, company }, { status: 201 });
}
