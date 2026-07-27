import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/permissions";
import { disciplinarySchema } from "@/lib/validations";
import { recordAuditLog } from "@/lib/audit-log";
import { getClientIp } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function POST(req: Request, { params }: { params: { id: string } }) {
  const { error, session } = await requirePermission("employees.manage", req);
  if (error) return error;

  const body = await req.json();
  const result = disciplinarySchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json({ error: result.error.errors[0]?.message || "Invalid input." }, { status: 400 });
  }

  const actorId = (session?.user as { id?: string } | undefined)?.id;
  const { type, description, actionTaken, issuedDate } = result.data;

  const record = await prisma.disciplinaryRecord.create({
    data: {
      employeeId: params.id,
      type,
      description,
      actionTaken,
      issuedById: actorId || null,
      issuedDate: issuedDate ? new Date(issuedDate) : new Date(),
    },
  });

  await recordAuditLog({
    actorId,
    action: "EMPLOYEE_DISCIPLINARY_RECORD_ADDED",
    entity: "User",
    entityId: params.id,
    metadata: { type },
    ipAddress: getClientIp(req),
  });

  return NextResponse.json({ success: true, record }, { status: 201 });
}
