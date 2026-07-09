import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { supportTicketSchema } from "@/lib/validations";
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

export async function GET() {
  const { error, userId } = await requireClient();
  if (error) return error;
  const tickets = await prisma.supportTicket.findMany({
    where: { authorId: userId! },
    orderBy: { createdAt: "desc" },
    include: { replies: { orderBy: { createdAt: "asc" } } },
  });
  return NextResponse.json(tickets);
}

export async function POST(req: Request) {
  const { error, userId } = await requireClient();
  if (error) return error;

  const { success } = rateLimit(`portal-tickets:${userId}`, 10, 60_000);
  if (!success) {
    return NextResponse.json({ error: "Too many requests. Please try again shortly." }, { status: 429 });
  }

  const body = await req.json();
  const result = supportTicketSchema.safeParse(body);
  if (!result.success) {
    return NextResponse.json({ error: result.error.errors[0]?.message || "Invalid input." }, { status: 400 });
  }

  const { subject, description, category, priority } = result.data;
  const ticket = await prisma.supportTicket.create({
    data: { subject, description, category, priority, authorId: userId! },
  });

  return NextResponse.json({ success: true, ticket }, { status: 201 });
}
