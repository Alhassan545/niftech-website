import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { careerEmail } from "@/lib/email";
import { careerApplicationSchema } from "@/lib/validations";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const result = careerApplicationSchema.safeParse(body);
    if (!result.success) {
      return NextResponse.json(
        { error: result.error.errors[0]?.message || "Invalid input." },
        { status: 400 }
      );
    }

    const { name, email, position, coverLetter } = result.data;

    await prisma.careerApplication.create({
      data: { name, email, position, coverLetter: coverLetter || null },
    });

    await careerEmail({ name, email, position, coverLetter });

    return NextResponse.json(
      { success: true, message: "Your application has been received. We will review it and get back to you soon." },
      { status: 200 }
    );
  } catch (error) {
    console.error("Career application error:", error);
    return NextResponse.json(
      { error: "An unexpected error occurred. Please try again." },
      { status: 500 }
    );
  }
}
