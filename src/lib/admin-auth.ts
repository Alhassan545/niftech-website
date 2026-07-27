import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { NextResponse } from "next/server";
import { recordAuditLog } from "@/lib/audit-log";

/**
 * Legacy baseline guard for admin-only CMS/CRM modules that are NOT part of
 * the Phase 3 granular RBAC scope (blog, consultations, contacts, quotes,
 * emergencies, tickets, newsletter, applications, executive stats, search).
 * Behavior is unchanged from Phase 2/3 to avoid regressions: only
 * ADMIN, SUPER_ADMIN, and EDITOR may pass. For Phase 3 modules (employees,
 * departments, projects, tasks, assets, reports, settings, roles, users),
 * use `requirePermission()` from `@/lib/permissions` instead.
 */
export async function requireAdmin() {
  const session = await getServerSession(authOptions);
  if (!session?.user) {
    return { error: NextResponse.json({ error: "Unauthorized" }, { status: 401 }), session: null };
  }
  const user = session.user as { id?: string; role?: string };
  if (!["ADMIN", "SUPER_ADMIN", "EDITOR"].includes(user.role || "")) {
    await recordAuditLog({
      actorId: user.id,
      action: "ACCESS_DENIED",
      entity: "Permission",
      entityId: "admin.legacy",
      metadata: { role: user.role },
    });
    return { error: NextResponse.json({ error: "Forbidden" }, { status: 403 }), session: null };
  }
  return { error: null, session };
}
