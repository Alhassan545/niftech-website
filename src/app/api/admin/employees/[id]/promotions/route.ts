import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";
import { promotionSchema } from "@/lib/validations";
import { recordAuditLog } from "@/lib/audit-log";
import { getClientIp } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function POST(req: Request, { params }: { params: { id: string } }) {
  const { error, session } = await requireAdmin();
  if (error) return error;

  const body = await req.json();
  const result = promotionSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json({ error: result.error.errors[0]?.message || "Invalid input." }, { status: 400 });
  }

  const { fromTitle, toTitle, fromGrade, toGrade, effectiveDate, notes } = result.data;

  const [promotion] = await prisma.$transaction([
    prisma.promotionHistory.create({
      data: { employeeId: params.id, fromTitle, toTitle, fromGrade, toGrade, effectiveDate: new Date(effectiveDate), notes },
    }),
    prisma.user.update({
      where: { id: params.id },
      data: { jobTitle: toTitle, ...(toGrade ? { salaryGrade: toGrade } : {}) },
    }),
  ]);

  await recordAuditLog({
    actorId: (session?.user as { id?: string } | undefined)?.id,
    action: "EMPLOYEE_PROMOTED",
    entity: "User",
    entityId: params.id,
    metadata: { toTitle, toGrade },
    ipAddress: getClientIp(req),
  });

  return NextResponse.json({ success: true, promotion }, { status: 201 });
}
