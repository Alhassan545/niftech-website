import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const { error } = await requireAdmin();
  if (error) return error;
  const data = await req.json();
  const record = await prisma.consultationRequest.update({ where: { id: params.id }, data: { status: data.status } });
  return NextResponse.json(record);
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  const { error } = await requireAdmin();
  if (error) return error;
  await prisma.consultationRequest.delete({ where: { id: params.id } });
  return NextResponse.json({ success: true });
}
