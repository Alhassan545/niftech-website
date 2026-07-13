import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

function monthsAgo(n: number) {
  const d = new Date();
  d.setMonth(d.getMonth() - n);
  d.setDate(1);
  d.setHours(0, 0, 0, 0);
  return d;
}

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;

  const now = new Date();
  const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
  const sixMonthsAgo = monthsAgo(5);

  const [
    totalEmployees,
    activeProjects,
    openTickets,
    newClients30d,
    invoices,
    pendingLeaveRequests,
    attendanceToday,
    openOpportunities,
    emergencyIncidentsOpen,
    researchPapersCount,
    storageBytes,
    activeUsers30d,
    upcomingMeetings,
    ticketsByStatus,
    projectsByStatus,
    opportunitiesByStage,
    leadsByStatus,
    recentAuditLogs,
  ] = await Promise.all([
    prisma.user.count({ where: { role: { in: ["EMPLOYEE", "ADMIN", "SUPER_ADMIN"] }, isActive: true } }),
    prisma.project.count({ where: { status: { in: ["PLANNING", "IN_PROGRESS"] } } }),
    prisma.supportTicket.count({ where: { status: { in: ["OPEN", "IN_PROGRESS"] } } }),
    prisma.user.count({ where: { role: "CLIENT", createdAt: { gte: thirtyDaysAgo } } }),
    prisma.invoice.findMany({ select: { amount: true, status: true, createdAt: true, currency: true } }),
    prisma.leaveRequest.count({ where: { status: "PENDING" } }),
    prisma.attendance.count({ where: { date: { gte: new Date(now.toDateString()) }, clockIn: { not: null } } }),
    prisma.opportunity.count({ where: { stage: { notIn: ["WON", "LOST"] } } }),
    prisma.emergencyReport.count({ where: { status: { in: ["NEW", "IN_PROGRESS"] } } }),
    prisma.researchPaper.count(),
    prisma.fileAsset.aggregate({ _sum: { size: true } }),
    prisma.auditLog.groupBy({ by: ["actorId"], where: { createdAt: { gte: thirtyDaysAgo } } }),
    prisma.meeting.findMany({
      where: { scheduledAt: { gte: now }, status: "SCHEDULED" },
      orderBy: { scheduledAt: "asc" },
      take: 5,
      select: { id: true, title: true, scheduledAt: true, location: true },
    }),
    prisma.supportTicket.groupBy({ by: ["status"], _count: { _all: true } }),
    prisma.project.groupBy({ by: ["status"], _count: { _all: true } }),
    prisma.opportunity.groupBy({ by: ["stage"], _count: { _all: true }, _sum: { value: true } }),
    prisma.lead.groupBy({ by: ["status"], _count: { _all: true } }),
    prisma.auditLog.findMany({ orderBy: { createdAt: "desc" }, take: 10, select: { action: true, entity: true, createdAt: true } }),
  ]);

  const totalRevenue = invoices.filter((i) => i.status === "PAID").reduce((sum, i) => sum + i.amount, 0);
  const pendingInvoicesTotal = invoices.filter((i) => i.status === "PENDING" || i.status === "OVERDUE").reduce((sum, i) => sum + i.amount, 0);
  const pendingInvoicesCount = invoices.filter((i) => i.status === "PENDING" || i.status === "OVERDUE").length;

  // Revenue trend for the last 6 months, based on paid invoices.
  const revenueTrend: { month: string; revenue: number }[] = [];
  for (let i = 5; i >= 0; i--) {
    const start = monthsAgo(i);
    const end = i === 0 ? now : monthsAgo(i - 1);
    const monthRevenue = invoices
      .filter((inv) => inv.status === "PAID" && inv.createdAt >= start && inv.createdAt < end)
      .reduce((sum, inv) => sum + inv.amount, 0);
    revenueTrend.push({ month: start.toLocaleDateString("en-US", { month: "short" }), revenue: monthRevenue });
  }

  // Monthly client growth for the last 6 months.
  const growthTrend: { month: string; clients: number }[] = [];
  for (let i = 5; i >= 0; i--) {
    const start = monthsAgo(i);
    const end = i === 0 ? now : monthsAgo(i - 1);
    const count = await prisma.user.count({ where: { role: "CLIENT", createdAt: { gte: start, lt: end } } });
    growthTrend.push({ month: start.toLocaleDateString("en-US", { month: "short" }), clients: count });
  }

  return NextResponse.json({
    widgets: {
      totalEmployees,
      activeProjects,
      openTickets,
      newClients30d,
      revenue: totalRevenue,
      pendingInvoicesTotal,
      pendingInvoicesCount,
      pendingLeaveRequests,
      attendanceToday,
      openOpportunities,
      emergencyIncidentsOpen,
      researchPapersCount,
      storageUsedMB: Math.round(((storageBytes._sum.size || 0) / (1024 * 1024)) * 100) / 100,
      activeUsers30d: activeUsers30d.length,
      upcomingMeetingsCount: upcomingMeetings.length,
    },
    charts: {
      revenueTrend,
      growthTrend,
      ticketsByStatus: ticketsByStatus.map((t) => ({ status: t.status, count: t._count._all })),
      projectsByStatus: projectsByStatus.map((p) => ({ status: p.status, count: p._count._all })),
      opportunitiesByStage: opportunitiesByStage.map((o) => ({ stage: o.stage, count: o._count._all, value: o._sum.value || 0 })),
      leadsByStatus: leadsByStatus.map((l) => ({ status: l.status, count: l._count._all })),
    },
    upcomingMeetings,
    recentActivity: recentAuditLogs,
    systemHealth: {
      status: "OPERATIONAL",
      dbConnected: true,
      checkedAt: now.toISOString(),
    },
  });
}
