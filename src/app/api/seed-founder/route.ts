import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

// One-time seed endpoint — creates all default accounts
export async function GET() {
  try {
    // Check if founder already exists
    const existing = await prisma.user.findUnique({ where: { email: "alhassankoroma54@gmail.com" } });
    if (existing && existing.role === "SUPER_ADMIN") {
      return NextResponse.json({ message: "Accounts already exist. Login at /auth/login", accounts: [
        { email: "alhassankoroma54@gmail.com", role: "SUPER_ADMIN" },
        { email: "admin@niftech.com", role: "ADMIN" },
      ]});
    }

    // Create Founder SUPER_ADMIN
    const founderHash = await bcrypt.hash("Niftech@2024!", 12);
    const founder = await prisma.user.upsert({
      where: { email: "alhassankoroma54@gmail.com" },
      update: { role: "SUPER_ADMIN", password: founderHash, name: "Engr. Alhassan Koroma" },
      create: {
        email: "alhassankoroma54@gmail.com",
        name: "Engr. Alhassan Koroma",
        password: founderHash,
        role: "SUPER_ADMIN",
        company: "NIFTECH",
      },
    });

    // Create General Admin
    const adminHash = await bcrypt.hash("Admin123!", 12);
    const admin = await prisma.user.upsert({
      where: { email: "admin@niftech.com" },
      update: {},
      create: {
        email: "admin@niftech.com",
        name: "NIFTECH Admin",
        password: adminHash,
        role: "ADMIN",
        company: "NIFTECH",
      },
    });

    // Create Demo Client
    const clientHash = await bcrypt.hash("Client123!", 12);
    const client = await prisma.user.upsert({
      where: { email: "client@example.com" },
      update: {},
      create: {
        email: "client@example.com",
        name: "Demo Client",
        password: clientHash,
        role: "CLIENT",
        company: "Example Corp",
      },
    });

    return NextResponse.json({
      message: "All accounts created successfully! You can now login at /auth/login",
      accounts: [
        { email: founder.email, role: "SUPER_ADMIN", password: "Niftech@2024!" },
        { email: admin.email, role: "ADMIN", password: "Admin123!" },
        { email: client.email, role: "CLIENT", password: "Client123!" },
      ],
    });
  } catch (error) {
    console.error("Seed error:", error);
    return NextResponse.json({ error: "Failed to seed accounts", details: String(error) }, { status: 500 });
  }
}
