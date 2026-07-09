import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";
import { opportunitySchema } from "@/lib/validations";
import { recordAuditLog } from "@/lib/audit-log";
import { getClientIp } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;
  const opportunities = await prisma.opportunity.findMany({
    orderBy: { createdAt: "desc" },
    include: { company: { select: { id: true, name: true } }, owner: { select: { id: true, name: true, email: true } } },
  });
  return NextResponse.json(opportunities);
}

export async function POST(req: Request) {
  const { error, session } = await requireAdmin();
  if (error) return error;

  const body = await req.json();
  const result = opportunitySchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json({ error: result.error.errors[0]?.message || "Invalid input." }, { status: 400 });
  }

  const { title, companyId, stage, value, currency, expectedCloseDate, notes } = result.data;
  const ownerId = (session?.user as { id?: string } | undefined)?.id;

  const opportunity = await prisma.opportunity.create({
    data: {
      title,
      companyId: companyId || null,
      stage,
      value,
      currency,
      expectedCloseDate: expectedCloseDate ? new Date(expectedCloseDate) : null,
      notes,
      ownerId: ownerId || null,
    },
  });

  await recordAuditLog({
    actorId: ownerId,
    action: "OPPORTUNITY_CREATED",
    entity: "Opportunity",
    entityId: opportunity.id,
    metadata: { value, currency, stage },
    ipAddress: getClientIp(req),
  });

  return NextResponse.json({ success: true, opportunity }, { status: 201 });
}
