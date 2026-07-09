import { prisma } from "@/lib/prisma";

interface AuditLogInput {
  actorId?: string | null;
  action: string;
  entity: string;
  entityId?: string | null;
  metadata?: Record<string, unknown>;
  ipAddress?: string | null;
}

/**
 * Records an audit log entry. Never throws — logging failures must not
 * break the calling request.
 */
export async function recordAuditLog(input: AuditLogInput) {
  try {
    await prisma.auditLog.create({
      data: {
        actorId: input.actorId || undefined,
        action: input.action,
        entity: input.entity,
        entityId: input.entityId || undefined,
        metadata: input.metadata ? JSON.stringify(input.metadata) : "{}",
        ipAddress: input.ipAddress || undefined,
      },
    });
  } catch (err) {
    console.error("Failed to write audit log:", err);
  }
}
