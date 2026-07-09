import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const { error } = await requireAdmin();
  if (error) return error;
  const data = await req.json();
  const allowed: Record<string, unknown> = {};
  for (const key of ["title", "description", "status", "relatedType", "relatedId"]) {
    if (data[key] !== undefined) allowed[key] = data[key];
  }
  if (data.dueDate !== undefined) {
    allowed.dueDate = data.dueDate ? new Date(data.dueDate) : null;
  }
  const task = await prisma.crmTask.update({ where: { id: params.id }, data: allowed });
  return NextResponse.json(task);
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  const { error } = await requireAdmin();
  if (error) return error;
  await prisma.crmTask.delete({ where: { id: params.id } });
  return NextResponse.json({ success: true });
}
