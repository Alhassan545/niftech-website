import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { ticketReplySchema } from "@/lib/validations";
import { rateLimit } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

async function requireClient() {
  const session = await getServerSession(authOptions);
  const userId = (session?.user as { id?: string } | undefined)?.id;
  if (!userId) {
    return { error: NextResponse.json({ error: "Unauthorized" }, { status: 401 }), userId: null };
  }
  return { error: null, userId };
}

export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const { error, userId } = await requireClient();
  if (error) return error;

  const ticket = await prisma.supportTicket.findUnique({
    where: { id: params.id },
    include: { replies: { orderBy: { createdAt: "asc" } } },
  });
  if (!ticket || ticket.authorId !== userId) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  return NextResponse.json(ticket);
}

export async function POST(req: Request, { params }: { params: { id: string } }) {
  const { error, userId } = await requireClient();
  if (error) return error;

  const ticket = await prisma.supportTicket.findUnique({ where: { id: params.id } });
  if (!ticket || ticket.authorId !== userId) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const { success } = rateLimit(`ticket-reply:${userId}`, 20, 60_000);
  if (!success) {
    return NextResponse.json({ error: "Too many requests. Please try again shortly." }, { status: 429 });
  }

  const body = await req.json();
  const result = ticketReplySchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json({ error: result.error.errors[0]?.message || "Invalid input." }, { status: 400 });
  }

  const reply = await prisma.ticketReply.create({
    data: { content: result.data.content, ticketId: params.id, authorId: userId!, isStaff: false },
  });

  return NextResponse.json({ success: true, reply }, { status: 201 });
}
