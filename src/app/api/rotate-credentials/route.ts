import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { prisma } from "@/lib/prisma";
import { recordAuditLog } from "@/lib/audit-log";
import { getClientIp, rateLimitGuard } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

// TEMPORARY, ONE-TIME PRODUCTION CREDENTIAL ROTATION ENDPOINT.
//
// Purpose: rotate the founder SUPER_ADMIN and general ADMIN passwords that
// were previously set by the now-deleted `prisma/seed-admin.js` script, and
// deactivate the demo CLIENT account created by that same script. This is a
// temporary remediation tool, not a permanent feature.
//
// SECURITY (mirrors src/app/api/seed-founder/route.ts):
// - POST only. GET (and any other method) is rejected with 405.
// - Disabled entirely unless SEED_SECRET is configured in the environment.
// - Secret must be supplied via the `x-seed-secret` request header (never a
//   query string, so it never lands in server logs, browser history, or
//   Referer headers).
// - Rate limited to blunt brute-force secret guessing.
// - New passwords are read ONLY from ROTATE_FOUNDER_PASSWORD /
//   ROTATE_ADMIN_PASSWORD environment variables — never invented, never
//   accepted from the request body.
// - Passwords are hashed with the same bcrypt (cost 12) implementation used
//   by src/lib/auth.ts / seed-founder before being stored.
// - Accounts are located by their existing unique email addresses, never
//   created — this endpoint only updates existing rows.
// - Never logs, returns, or echoes plaintext passwords, hashes, or secrets
//   in the response, audit log, or console.
// - Idempotent: safe to call more than once with the same env values (it
//   simply re-sets the same hash / re-deactivates the same account).
// - Not linked from any frontend UI — API-route only.
//
// DISABLE AFTER USE: remove SEED_SECRET, ROTATE_FOUNDER_PASSWORD, and
// ROTATE_ADMIN_PASSWORD from the deployment environment (or delete this
// route file entirely) once rotation has been verified. With SEED_SECRET
// unset, this endpoint immediately returns 403 for all requests.

export async function GET() {
  return NextResponse.json({ error: "Method Not Allowed" }, { status: 405, headers: { Allow: "POST" } });
}

export async function POST(req: Request) {
  const limited = rateLimitGuard(req, "rotate-credentials", 5, 60_000);
  if (limited) return limited;

  const ipAddress = getClientIp(req);

  const seedSecret = process.env.SEED_SECRET;
  if (!seedSecret) {
    return NextResponse.json({ error: "This endpoint is disabled." }, { status: 403 });
  }

  const provided = req.headers.get("x-seed-secret");
  if (!provided || provided !== seedSecret) {
    await recordAuditLog({
      action: "ACCESS_DENIED",
      entity: "RotateCredentials",
      metadata: { reason: "invalid_or_missing_secret" },
      ipAddress,
    });
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const founderPassword = process.env.ROTATE_FOUNDER_PASSWORD;
  const adminPassword = process.env.ROTATE_ADMIN_PASSWORD;
  if (!founderPassword || !adminPassword) {
    return NextResponse.json(
      { error: "ROTATE_FOUNDER_PASSWORD and ROTATE_ADMIN_PASSWORD must both be set in the environment. No passwords are generated automatically." },
      { status: 500 }
    );
  }

  const FOUNDER_EMAIL = "alhassankoroma54@gmail.com";
  const ADMIN_EMAIL = "admin@niftech.com";
  const DEMO_CLIENT_EMAIL = "client@example.com";

  const results: Record<string, "rotated" | "not_found" | "deactivated" | "already_inactive" | "skipped"> = {};

  try {
    // ─── Rotate founder SUPER_ADMIN password ──────────────────
    const founder = await prisma.user.findUnique({ where: { email: FOUNDER_EMAIL } });
    if (founder) {
      const founderHash = await bcrypt.hash(founderPassword, 12);
      await prisma.user.update({ where: { email: FOUNDER_EMAIL }, data: { password: founderHash } });
      results.founder = "rotated";
    } else {
      results.founder = "not_found";
    }

    // ─── Rotate general ADMIN password ─────────────────────────
    const admin = await prisma.user.findUnique({ where: { email: ADMIN_EMAIL } });
    if (admin) {
      const adminHash = await bcrypt.hash(adminPassword, 12);
      await prisma.user.update({ where: { email: ADMIN_EMAIL }, data: { password: adminHash } });
      results.admin = "rotated";
    } else {
      results.admin = "not_found";
    }

    // ─── Deactivate demo CLIENT account ────────────────────────
    const demoClient = await prisma.user.findUnique({ where: { email: DEMO_CLIENT_EMAIL } });
    if (demoClient) {
      if (demoClient.isActive === false) {
        results.demoClient = "already_inactive";
      } else {
        await prisma.user.update({ where: { email: DEMO_CLIENT_EMAIL }, data: { isActive: false } });
        results.demoClient = "deactivated";
      }
    } else {
      results.demoClient = "not_found";
    }

    await recordAuditLog({
      actorId: founder?.id ?? null,
      action: "CREDENTIAL_ROTATION",
      entity: "User",
      metadata: {
        founderEmail: FOUNDER_EMAIL,
        adminEmail: ADMIN_EMAIL,
        demoClientEmail: DEMO_CLIENT_EMAIL,
        results,
      },
      ipAddress,
    });

    return NextResponse.json({
      message:
        "Rotation complete. New passwords were set from server-side configuration and are not returned here. Log in with the new credentials, then remove ROTATE_FOUNDER_PASSWORD / ROTATE_ADMIN_PASSWORD from the environment.",
      results,
    });
  } catch (error) {
    console.error("Credential rotation error:", error);
    await recordAuditLog({
      action: "CREDENTIAL_ROTATION_FAILED",
      entity: "User",
      metadata: { error: error instanceof Error ? error.message : "unknown" },
      ipAddress,
    });
    return NextResponse.json({ error: "Failed to rotate credentials." }, { status: 500 });
  }
}
