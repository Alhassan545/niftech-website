import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { NextResponse } from "next/server";
import { recordAuditLog } from "@/lib/audit-log";
import { getClientIp } from "@/lib/rate-limit";
import { ROLES, ADMIN_PANEL_ROLES, EMPLOYEE_PORTAL_ROLES, type AppRole } from "@/lib/role-groups";

export { ROLES, ADMIN_PANEL_ROLES, EMPLOYEE_PORTAL_ROLES, type AppRole };

/**
 * ─── Central RBAC Permission System (Phase 3 Stabilization) ───────────────
 *
 * `role` on `User` remains a plain string (no Prisma enum) to avoid any
 * migration risk. This module is the SINGLE source of truth for what each
 * role is allowed to do. All admin/employee API routes MUST call
 * `requirePermission()` (or the narrower `requireAdmin`/`requireEmployee`
 * helpers, which now delegate here) instead of hand-rolling role checks.
 *
 * Deny-by-default: any role/permission combination not explicitly listed
 * in ROLE_PERMISSIONS is denied.
 */

export const PERMISSIONS = [
  "employees.read",
  "employees.write",
  "employees.manage", // deactivate, transfer, promote, discipline, notes
  "departments.read",
  "departments.write",
  "projects.read",
  "projects.write",
  "projects.manage", // delete / reassign across departments
  "tasks.read",
  "tasks.write",
  "assets.read",
  "assets.write",
  "reports.read",
  "settings.read",
  "settings.write",
  "roles.read",
  "roles.write",
  "users.read",
  "users.write",
  "leave.approve",
  "timesheets.approve",
  "admin.dashboard", // baseline: can view the /admin shell at all
] as const;

export type Permission = (typeof PERMISSIONS)[number];

/** `"*"` grants every permission (SUPER_ADMIN only). */
const ROLE_PERMISSIONS: Record<AppRole, Permission[] | "*"> = {
  SUPER_ADMIN: "*",
  ADMIN: [
    "employees.read", "employees.write", "employees.manage",
    "departments.read", "departments.write",
    "projects.read", "projects.write", "projects.manage",
    "tasks.read", "tasks.write",
    "assets.read", "assets.write",
    "reports.read",
    "settings.read", "settings.write",
    "roles.read", "roles.write",
    "users.read", "users.write",
    "leave.approve", "timesheets.approve",
    "admin.dashboard",
  ],
  HR_MANAGER: [
    "employees.read", "employees.write", "employees.manage",
    "departments.read",
    "reports.read",
    "leave.approve",
    "admin.dashboard",
  ],
  FINANCE_MANAGER: [
    "reports.read",
    "settings.read",
    "assets.read",
    "departments.read",
    "admin.dashboard",
  ],
  // NOTE: PROJECT_MANAGER intentionally does NOT get a blanket "projects.write".
  // Write access to a specific project is granted only if the project is in
  // their own department or directly assigned to them — see
  // `canAccessDepartmentResource()`, applied per-route in /api/admin/projects.
  PROJECT_MANAGER: [
    "projects.read",
    "tasks.read", "tasks.write",
    "departments.read",
    "timesheets.approve",
    "admin.dashboard",
  ],
  EDITOR: [
    "departments.read",
    "projects.read",
    "tasks.read", "tasks.write",
    "admin.dashboard",
  ],
  EMPLOYEE: [],
  INTERN: [],
  CLIENT: [],
};

export function hasPermission(role: string | undefined | null, permission: Permission): boolean {
  const perms = ROLE_PERMISSIONS[(role as AppRole) || ""];
  if (!perms) return false;
  if (perms === "*") return true;
  return perms.includes(permission);
}

export function isKnownRole(role: string | undefined | null): role is AppRole {
  return !!role && (ROLES as readonly string[]).includes(role);
}

interface SessionUser {
  id?: string;
  role?: string;
}

/**
 * Server-side permission gate for API routes. Returns `{ error, session }`.
 * On denial, records an audit log entry (ACCESS_DENIED) and returns the
 * appropriate 401/403 NextResponse. Callers should `if (error) return error;`.
 */
export async function requirePermission(permission: Permission, req?: Request) {
  const session = await getServerSession(authOptions);
  const user = session?.user as SessionUser | undefined;

  if (!user?.id) {
    return { error: NextResponse.json({ error: "Unauthorized" }, { status: 401 }), session: null };
  }

  if (!hasPermission(user.role, permission)) {
    await recordAuditLog({
      actorId: user.id,
      action: "ACCESS_DENIED",
      entity: "Permission",
      entityId: permission,
      metadata: { role: user.role, permission },
      ipAddress: req ? getClientIp(req) : undefined,
    });
    return { error: NextResponse.json({ error: "Forbidden" }, { status: 403 }), session: null };
  }

  return { error: null, session };
}

/**
 * Checks whether the acting user "owns" or manages a department-scoped
 * resource: either they hold a company-wide permission for the action, or
 * the resource belongs to their own department (or is directly assigned to
 * them). Use for department-based access where a manager role should only
 * touch resources within their own scope.
 */
export function canAccessDepartmentResource(
  actor: { id: string; role?: string; departmentId?: string | null },
  resource: { departmentId?: string | null; assignedToId?: string | null },
  fullAccessPermission: Permission
): boolean {
  if (hasPermission(actor.role, fullAccessPermission)) return true;
  if (resource.assignedToId && resource.assignedToId === actor.id) return true;
  if (resource.departmentId && actor.departmentId && resource.departmentId === actor.departmentId) return true;
  return false;
}
