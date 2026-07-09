import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { quoteEmail } from "@/lib/email";
import { quoteRequestSchema } from "@/lib/validations";
import { rateLimitGuard } from "@/lib/rate-limit";

export async function POST(request: Request) {
  const limited = rateLimitGuard(request, "quote", 5, 60_000);
  if (limited) return limited;

  try {
    const body = await request.json();

    const result = quoteRequestSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: result.error.errors[0]?.message || "Invalid input." },
        { status: 400 }
      );
    }

    const { name, email, phone, company, service, message } = result.data;

    await prisma.quoteRequest.create({
      data: { name, email, phone: phone || null, company: company || null, service, message: message || null },
    });

    await quoteEmail({ name, email, phone, company, service, message });

    return NextResponse.json({ success: true, message: "Quote request received. We will respond within 24 hours." });
  } catch (error) {
    console.error("Quote error:", error);
    return NextResponse.json({ error: "Failed to process quote request" }, { status: 500 });
  }
}
