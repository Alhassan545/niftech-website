import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const { error } = await requireAdmin();
  if (error) return error;
  const data = await req.json();
  const allowed: Record<string, unknown> = {};
  if (data.role) allowed.role = data.role;
  if (data.name) allowed.name = data.name;
  if (data.company !== undefined) allowed.company = data.company;
  const user = await prisma.user.update({ where: { id: params.id }, data: allowed });
  return NextResponse.json({ id: user.id, name: user.name, email: user.email, role: user.role });
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  const { error } = await requireAdmin();
  if (error) return error;
  await prisma.user.delete({ where: { id: params.id } });
  return NextResponse.json({ success: true });
}
