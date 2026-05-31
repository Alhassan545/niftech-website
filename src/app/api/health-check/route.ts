import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function POST(request: Request) {
  try {
    const data = await request.json();
    const { email, score, maxScore, riskLevel, answers } = data;

    await prisma.healthCheckSubmission.create({
      data: {
        email: email || null,
        score: score || 0,
        maxScore: maxScore || 0,
        riskLevel: riskLevel || "unknown",
        answers: JSON.stringify(answers || {}),
      },
    });

    return NextResponse.json({ success: true, message: "Assessment results saved." });
  } catch (error) {
    console.error("Health check error:", error);
    return NextResponse.json({ error: "Failed to process assessment" }, { status: 500 });
  }
}
