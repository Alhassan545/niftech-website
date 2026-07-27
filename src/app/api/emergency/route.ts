import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { emergencyEmail } from "@/lib/email";
import { emergencyReportSchema } from "@/lib/validations";
import { rateLimitGuard } from "@/lib/rate-limit";

export async function POST(request: Request) {
  const limited = rateLimitGuard(request, "emergency", 5, 60_000);
  if (limited) return limited;

  try {
    const body = await request.json();

    const result = emergencyReportSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: result.error.errors[0]?.message || "Invalid input." },
        { status: 400 }
      );
    }

    const { name, email, phone, organization, category, description } = result.data;

    await prisma.emergencyReport.create({
      data: { name, email, phone, organization, category: category || "general", description },
    });

    await emergencyEmail({ name, email, phone, organization, category: category || "general", description });

    return NextResponse.json({ success: true, message: "Emergency report received. Our team will contact you shortly." });
  } catch (error) {
    console.error("Emergency error:", error);
    return NextResponse.json({ error: "Failed to process emergency report" }, { status: 500 });
  }
}
