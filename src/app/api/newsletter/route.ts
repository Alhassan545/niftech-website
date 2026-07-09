import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { newsletterEmail } from "@/lib/email";
import { newsletterSchema } from "@/lib/validations";
import { rateLimitGuard } from "@/lib/rate-limit";

export async function POST(request: Request) {
  const limited = rateLimitGuard(request, "newsletter", 5, 60_000);
  if (limited) return limited;

  try {
    const body = await request.json();

    const result = newsletterSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: result.error.errors[0]?.message || "Invalid email." },
        { status: 400 }
      );
    }

    const { email } = result.data;

    const existing = await prisma.newsletterSubscriber.findUnique({ where: { email } });
    if (!existing) {
      await prisma.newsletterSubscriber.create({ data: { email } });
      await newsletterEmail(email);
    }

    return NextResponse.json(
      { success: true, message: "You have been subscribed to our newsletter." },
      { status: 200 }
    );
  } catch (error) {
    console.error("Newsletter error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}
