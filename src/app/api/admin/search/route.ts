import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";
import { rateLimit, getClientIp } from "@/lib/rate-limit";

export const dynamic = "force-dynamic";

interface SearchResult {
  type: string;
  id: string;
  title: string;
  subtitle: string;
  href: string;
}

export async function GET(req: Request) {
  const { error, session } = await requireAdmin();
  if (error) return error;

  const actorId = (session?.user as { id?: string } | undefined)?.id || getClientIp(req);
  const { success } = rateLimit(`search:${actorId}`, 60, 60_000);
  if (!success) {
    return NextResponse.json({ error: "Too many search requests." }, { status: 429 });
  }

  const url = new URL(req.url);
  const q = (url.searchParams.get("q") || "").trim();
  if (q.length < 2) {
    return NextResponse.json({ results: [] });
  }

  const contains = { contains: q, mode: "insensitive" as const };

  const [employees, projects, clients, invoices, tasks, assets] = await Promise.all([
    prisma.user.findMany({
      where: { role: { in: ["EMPLOYEE", "ADMIN", "SUPER_ADMIN"] }, OR: [{ name: contains }, { email: contains }] },
      select: { id: true, name: true, email: true, jobTitle: true },
      take: 5,
    }),
    prisma.project.findMany({
      where: { name: contains },
      select: { id: true, name: true, status: true },
      take: 5,
    }),
    prisma.user.findMany({
      where: { role: "CLIENT", OR: [{ name: contains }, { email: contains }, { company: contains }] },
      select: { id: true, name: true, email: true, company: true },
      take: 5,
    }),
    prisma.invoice.findMany({
      where: { invoiceNo: contains },
      select: { id: true, invoiceNo: true, status: true },
      take: 5,
    }),
    prisma.crmTask.findMany({
      where: { title: contains },
      select: { id: true, title: true, status: true },
      take: 5,
    }),
    prisma.asset.findMany({
      where: { OR: [{ name: contains }, { serialNumber: contains }] },
      select: { id: true, name: true, category: true },
      take: 5,
    }),
  ]);

  const results: SearchResult[] = [
    ...employees.map((e) => ({ type: "Employee", id: e.id, title: e.name || e.email, subtitle: e.jobTitle || "Employee", href: `/admin/users/${e.id}` })),
    ...projects.map((p) => ({ type: "Project", id: p.id, title: p.name, subtitle: p.status, href: `/admin/projects/${p.id}` })),
    ...clients.map((c) => ({ type: "Client", id: c.id, title: c.name || c.email, subtitle: c.company || "Client", href: `/admin/users` })),
    ...invoices.map((i) => ({ type: "Invoice", id: i.id, title: i.invoiceNo, subtitle: i.status, href: `/admin/users` })),
    ...tasks.map((t) => ({ type: "Task", id: t.id, title: t.title, subtitle: t.status, href: `/admin/crm` })),
    ...assets.map((a) => ({ type: "Asset", id: a.id, title: a.name, subtitle: a.category, href: `/admin/assets` })),
  ];

  return NextResponse.json({ results });
}
