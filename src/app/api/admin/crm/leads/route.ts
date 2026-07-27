import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";
import { leadSchema } from "@/lib/validations";
import { recordAuditLog } from "@/lib/audit-log";
import { getClientIp } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;
  const leads = await prisma.lead.findMany({
    orderBy: { createdAt: "desc" },
    include: { company: { select: { id: true, name: true } }, owner: { select: { id: true, name: true, email: true } } },
  });
  return NextResponse.json(leads);
}

export async function POST(req: Request) {
  const { error, session } = await requireAdmin();
  if (error) return error;

  const body = await req.json();
  const result = leadSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json({ error: result.error.errors[0]?.message || "Invalid input." }, { status: 400 });
  }

  const { name, email, phone, companyId, source, status, notes } = result.data;
  const ownerId = (session?.user as { id?: string } | undefined)?.id;

  const lead = await prisma.lead.create({
    data: {
      name,
      email: email || null,
      phone,
      companyId: companyId || null,
      source,
      status,
      notes,
      ownerId: ownerId || null,
    },
  });

  await recordAuditLog({
    actorId: ownerId,
    action: "LEAD_CREATED",
    entity: "Lead",
    entityId: lead.id,
    ipAddress: getClientIp(req),
  });

  return NextResponse.json({ success: true, lead }, { status: 201 });
}
