import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { recordAuditLog } from "@/lib/audit-log";
import { getClientIp, rateLimitGuard } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

// One-time bootstrap endpoint — creates the initial SUPER_ADMIN + ADMIN accounts.
// SECURITY:
// - POST only. GET (and any other method) is rejected with 405.
// - Secret must be supplied via the `x-seed-secret` request header (never a
//   query string, so it never lands in server logs, browser history, or
//   Referer headers).
// - Disabled entirely unless SEED_SECRET is configured in the environment.
// - Rate limited to blunt brute-force secret guessing.
// - Permanently refuses to run once any SUPER_ADMIN exists in the database —
//   this makes the endpoint a true one-time bootstrap with no reset path.
// - Never returns passwords, hashes, secrets, tokens, or connection strings.
export async function GET() {
  return NextResponse.json({ error: "Method Not Allowed" }, { status: 405, headers: { Allow: "POST" } });
}

export async function POST(req: Request) {
  const limited = rateLimitGuard(req, "seed-founder", 5, 60_000);
  if (limited) return limited;

  const seedSecret = process.env.SEED_SECRET;
  if (!seedSecret) {
    return NextResponse.json({ error: "This endpoint is disabled." }, { status: 403 });
  }

  const provided = req.headers.get("x-seed-secret");
  if (!provided || provided !== seedSecret) {
    await recordAuditLog({
      action: "ACCESS_DENIED",
      entity: "SeedFounder",
      metadata: { reason: "invalid_or_missing_secret" },
      ipAddress: getClientIp(req),
    });
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const founderPassword = process.env.SEED_FOUNDER_PASSWORD;
  const adminPassword = process.env.SEED_ADMIN_PASSWORD;
  if (!founderPassword || !adminPassword) {
    return NextResponse.json({ error: "SEED_FOUNDER_PASSWORD and SEED_ADMIN_PASSWORD must both be set in the environment. No hardcoded credentials are used." }, { status: 500 });
  }

  try {
    const anySuperAdmin = await prisma.user.findFirst({ where: { role: "SUPER_ADMIN" } });
    if (anySuperAdmin) {
      return NextResponse.json({ error: "A SUPER_ADMIN account already exists. This endpoint can only seed the initial account." }, { status: 409 });
    }

    // Create Founder SUPER_ADMIN
    const founderHash = await bcrypt.hash(founderPassword, 12);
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
    const adminHash = await bcrypt.hash(adminPassword, 12);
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

    await recordAuditLog({
      actorId: founder.id,
      action: "SEED_ACCOUNTS_CREATED",
      entity: "User",
      entityId: founder.id,
      ipAddress: getClientIp(req),
    });

    return NextResponse.json({
      message: "Accounts created. Passwords were set from server-side configuration and are not returned here — use the credentials you configured, then change them immediately after first login.",
      accounts: [
        { email: founder.email, role: "SUPER_ADMIN" },
        { email: admin.email, role: "ADMIN" },
      ],
    });
  } catch (error) {
    console.error("Seed error:", error);
    return NextResponse.json({ error: "Failed to seed accounts." }, { status: 500 });
  }
}
