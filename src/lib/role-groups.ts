// Plain, dependency-free role group constants shared by both the Edge
// middleware (src/middleware.ts) and the Node.js permission system
// (src/lib/permissions.ts). Kept import-free (no Prisma / NextAuth) so it is
// safe to bundle into the Edge runtime.

export const ROLES = [
  "CLIENT",
  "INTERN",
  "EMPLOYEE",
  "EDITOR",
  "PROJECT_MANAGER",
  "FINANCE_MANAGER",
  "HR_MANAGER",
  "ADMIN",
  "SUPER_ADMIN",
] as const;

export type AppRole = (typeof ROLES)[number];

/** Roles allowed to load the /admin shell (page-level gate). */
export const ADMIN_PANEL_ROLES: AppRole[] = [
  "SUPER_ADMIN", "ADMIN", "EDITOR", "HR_MANAGER", "FINANCE_MANAGER", "PROJECT_MANAGER",
];

/** Roles allowed to load the /employee portal. */
export const EMPLOYEE_PORTAL_ROLES: AppRole[] = [
  "SUPER_ADMIN", "ADMIN", "EDITOR", "HR_MANAGER", "FINANCE_MANAGER", "PROJECT_MANAGER", "EMPLOYEE", "INTERN",
];
