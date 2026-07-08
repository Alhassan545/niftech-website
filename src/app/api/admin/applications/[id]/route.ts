import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";
import { applicationUpdateSchema } from "@/lib/validations";

export const dynamic = "force-dynamic";

export async function PUT(req: Request, { params }: { params: { id: string } }) {
  const { error } = await requireAdmin();
  if (error) return error;
  const body = await req.json();
  const result = applicationUpdateSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json({ error: result.error.errors[0]?.message || "Invalid input." }, { status: 400 });
  }
  const { status, recruitmentStage, interviewNotes, notes } = result.data;
  const record = await prisma.careerApplication.update({
    where: { id: params.id },
    data: {
      ...(status !== undefined && { status }),
      ...(recruitmentStage !== undefined && { recruitmentStage }),
      ...(interviewNotes !== undefined && { interviewNotes }),
      ...(notes !== undefined && { notes }),
    },
  });
  return NextResponse.json(record);
}

export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  const { error } = await requireAdmin();
  if (error) return error;
  await prisma.careerApplication.delete({ where: { id: params.id } });
  return NextResponse.json({ success: true });
}
