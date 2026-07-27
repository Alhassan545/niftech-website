import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { consultationEmail } from "@/lib/email";
import { consultationFormSchema } from "@/lib/validations";
import { rateLimitGuard } from "@/lib/rate-limit";

export async function POST(request: Request) {
  const limited = rateLimitGuard(request, "consultation", 5, 60_000);
  if (limited) return limited;

  try {
    const body = await request.json();

    // The form sends serviceInterest, map it to serviceType for the schema
    const payload = { ...body, serviceType: body.serviceType || body.serviceInterest };
    const result = consultationFormSchema.safeParse(payload);
    if (!result.success) {
      return NextResponse.json(
        { error: result.error.errors[0]?.message || "Invalid input." },
        { status: 400 }
      );
    }

    const { name, email, phone, company, serviceType, message, preferredDate } = result.data;

    // If booked from the client portal, link it to the authenticated user
    const session = await getServerSession(authOptions);
    const clientId = (session?.user as { id?: string } | undefined)?.id;

    await prisma.consultationRequest.create({
      data: {
        name, email, phone: phone || null, company: company || null, serviceType,
        message: message || "", preferredDate: preferredDate || null,
        ...(clientId && { clientId }),
      },
    });

    await consultationEmail({ name, email, phone, company, serviceInterest: serviceType, message, preferredDate });

    return NextResponse.json(
      { success: true, message: "Your consultation request has been received. Our team will contact you within 24 hours to schedule your session." },
      { status: 200 }
    );
  } catch (error) {
    console.error("Consultation error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}
