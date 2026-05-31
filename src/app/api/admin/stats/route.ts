import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const [contacts, consultations, newsletters, applications, users, tickets, quotes, emergencies] = await Promise.all([
      prisma.contactSubmission.count(),
      prisma.consultationRequest.count(),
      prisma.newsletterSubscriber.count(),
      prisma.careerApplication.count(),
      prisma.user.count(),
      prisma.supportTicket.count(),
      prisma.quoteRequest.count(),
      prisma.emergencyReport.count(),
    ]);

    return NextResponse.json({
      contacts,
      consultations,
      newsletters,
      applications,
      users,
      tickets,
      quotes,
      emergencies,
    });
  } catch (error) {
    console.error("Admin stats error:", error);
    return NextResponse.json({ error: "Failed to fetch stats" }, { status: 500 });
  }
}
