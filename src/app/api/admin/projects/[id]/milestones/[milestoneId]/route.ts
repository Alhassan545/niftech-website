import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export async function PUT(req: Request, { params }: { params: { id: string; milestoneId: string } }) {
  const { error } = await requireAdmin();
  if (error) return error;
  const data = await req.json();
  const update: Record<string, unknown> = {};
  if (typeof data.completed === "boolean") {
    update.completed = data.completed;
    update.completedAt = data.completed ? new Date() : null;
  }
  if (data.title !== undefined) update.title = data.title;
  const milestone = await prisma.projectMilestone.update({ where: { id: params.milestoneId }, data: update });
  return NextResponse.json(milestone);
}

export async function DELETE(_req: Request, { params }: { params: { id: string; milestoneId: string } }) {
  const { error } = await requireAdmin();
  if (error) return error;
  await prisma.projectMilestone.delete({ where: { id: params.milestoneId } });
  return NextResponse.json({ success: true });
}
