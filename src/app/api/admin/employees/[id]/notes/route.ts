import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/permissions";
import { employeeNoteSchema } from "@/lib/validations";
import { recordAuditLog } from "@/lib/audit-log";
import { getClientIp } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

export async function POST(req: Request, { params }: { params: { id: string } }) {
  const { error, session } = await requirePermission("employees.manage", req);
  if (error) return error;

  const body = await req.json();
  const result = employeeNoteSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json({ error: result.error.errors[0]?.message || "Invalid input." }, { status: 400 });
  }

  const actorId = (session?.user as { id?: string } | undefined)?.id;
  const note = await prisma.employeeNote.create({
    data: { employeeId: params.id, content: result.data.content, authorId: actorId || null },
  });

  await recordAuditLog({
    actorId,
    action: "EMPLOYEE_NOTE_ADDED",
    entity: "User",
    entityId: params.id,
    ipAddress: getClientIp(req),
  });

  return NextResponse.json({ success: true, note }, { status: 201 });
}
