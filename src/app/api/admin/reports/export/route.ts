import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requirePermission } from "@/lib/permissions";
import { toCsv, csvResponseHeaders } from "@/lib/csv";
import { recordAuditLog } from "@/lib/audit-log";
import { getClientIp, rateLimit } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

const REPORTS: Record<string, { label: string; columns: { key: string; label: string }[]; fetch: () => Promise<Record<string, unknown>[]> }> = {
  employees: {
    label: "employees",
    columns: [
      { key: "employeeId", label: "Employee No" },
      { key: "name", label: "Name" },
      { key: "email", label: "Email" },
      { key: "jobTitle", label: "Job Title" },
      { key: "department", label: "Department" },
      { key: "employmentType", label: "Employment Type" },
      { key: "isActive", label: "Active" },
      { key: "hireDate", label: "Hire Date" },
    ],
    fetch: () => prisma.user.findMany({
      where: { role: { in: ["EMPLOYEE", "ADMIN", "SUPER_ADMIN"] } },
      select: { employeeId: true, name: true, email: true, jobTitle: true, department: true, employmentType: true, isActive: true, hireDate: true },
    }),
  },
  projects: {
    label: "projects",
    columns: [
      { key: "name", label: "Project Name" },
      { key: "status", label: "Status" },
      { key: "priority", label: "Priority" },
      { key: "progress", label: "Progress %" },
      { key: "budget", label: "Budget" },
      { key: "startDate", label: "Start Date" },
      { key: "dueDate", label: "Due Date" },
    ],
    fetch: () => prisma.project.findMany({
      select: { name: true, status: true, priority: true, progress: true, budget: true, startDate: true, dueDate: true },
    }),
  },
  leave: {
    label: "leave-requests",
    columns: [
      { key: "type", label: "Type" },
      { key: "startDate", label: "Start Date" },
      { key: "endDate", label: "End Date" },
      { key: "status", label: "Status" },
      { key: "reason", label: "Reason" },
    ],
    fetch: () => prisma.leaveRequest.findMany({
      select: { type: true, startDate: true, endDate: true, status: true, reason: true },
    }),
  },
  attendance: {
    label: "attendance",
    columns: [
      { key: "date", label: "Date" },
      { key: "clockIn", label: "Clock In" },
      { key: "clockOut", label: "Clock Out" },
      { key: "status", label: "Status" },
    ],
    fetch: () => prisma.attendance.findMany({
      select: { date: true, clockIn: true, clockOut: true, status: true },
      orderBy: { date: "desc" },
      take: 1000,
    }),
  },
  crm: {
    label: "crm-opportunities",
    columns: [
      { key: "title", label: "Opportunity" },
      { key: "stage", label: "Stage" },
      { key: "value", label: "Value" },
      { key: "currency", label: "Currency" },
      { key: "expectedCloseDate", label: "Expected Close" },
    ],
    fetch: () => prisma.opportunity.findMany({
      select: { title: true, stage: true, value: true, currency: true, expectedCloseDate: true },
    }),
  },
  assets: {
    label: "company-assets",
    columns: [
      { key: "name", label: "Asset" },
      { key: "category", label: "Category" },
      { key: "serialNumber", label: "Serial Number" },
      { key: "status", label: "Status" },
      { key: "warrantyUntil", label: "Warranty Until" },
    ],
    fetch: () => prisma.asset.findMany({
      select: { name: true, category: true, serialNumber: true, status: true, warrantyUntil: true },
    }),
  },
  invoices: {
    label: "invoices",
    columns: [
      { key: "invoiceNo", label: "Invoice No" },
      { key: "amount", label: "Amount" },
      { key: "currency", label: "Currency" },
      { key: "status", label: "Status" },
      { key: "dueDate", label: "Due Date" },
    ],
    fetch: () => prisma.invoice.findMany({
      select: { invoiceNo: true, amount: true, currency: true, status: true, dueDate: true },
    }),
  },
};

export async function GET(req: Request) {
  const { error, session } = await requirePermission("reports.read", req);
  if (error) return error;

  const actorId = (session?.user as { id?: string } | undefined)?.id || getClientIp(req);
  const { success } = rateLimit(`report-export:${actorId}`, 20, 60_000);
  if (!success) {
    return NextResponse.json({ error: "Too many export requests. Please try again shortly." }, { status: 429 });
  }

  const url = new URL(req.url);
  const type = url.searchParams.get("type") || "";
  const report = REPORTS[type];
  if (!report) {
    return NextResponse.json({ error: "Unknown report type. Valid types: " + Object.keys(REPORTS).join(", ") }, { status: 400 });
  }

  const rows = await report.fetch();
  const csv = toCsv(rows, report.columns);

  await recordAuditLog({
    actorId: (session?.user as { id?: string } | undefined)?.id,
    action: "REPORT_EXPORTED",
    entity: "Report",
    entityId: type,
    metadata: { rowCount: rows.length },
    ipAddress: getClientIp(req),
  });

  return new NextResponse(csv, {
    status: 200,
    headers: csvResponseHeaders(`${report.label}-${new Date().toISOString().slice(0, 10)}.csv`),
  });
}
