import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { NextResponse } from "next/server";

export async function requireEmployee() {
  const session = await getServerSession(authOptions);
  const userId = (session?.user as { id?: string } | undefined)?.id;
  const role = (session?.user as { role?: string } | undefined)?.role;

  if (!userId) {
    return { error: NextResponse.json({ error: "Unauthorized" }, { status: 401 }), userId: null };
  }
  if (!["EMPLOYEE", "ADMIN", "SUPER_ADMIN"].includes(role || "")) {
    return { error: NextResponse.json({ error: "Forbidden" }, { status: 403 }), userId: null };
  }
  return { error: null, userId };
}
