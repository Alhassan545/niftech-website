import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { contactEmail } from "@/lib/email";
import { contactFormSchema } from "@/lib/validations";
import { rateLimitGuard } from "@/lib/rate-limit";

export async function POST(request: Request) {
  const limited = rateLimitGuard(request, "contact", 5, 60_000);
  if (limited) return limited;

  try {
    const body = await request.json();

    const result = contactFormSchema.safeParse(body);
    if (!result.success) {
      const firstError = result.error.errors[0]?.message || "Invalid input.";
      return NextResponse.json(
        { error: firstError },
        { status: 400 }
      );
    }

    const { name, email, phone, company, category, subject, message } = result.data;

    await prisma.contactSubmission.create({
      data: { name, email, phone: phone || null, company: company || null, category: category || "general", subject, message },
    });

    await contactEmail({ name, email, phone, company, subject, message });

    return NextResponse.json(
      { success: true, message: "Your message has been received. We will get back to you within 24 hours." },
      { status: 200 }
    );
  } catch (error) {
    console.error("Contact form error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}
