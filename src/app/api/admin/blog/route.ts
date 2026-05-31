import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/admin-auth";

export const dynamic = "force-dynamic";

export async function GET() {
  const { error } = await requireAdmin();
  if (error) return error;
  const posts = await prisma.blogPost.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json(posts);
}

export async function POST(req: Request) {
  const { error, session } = await requireAdmin();
  if (error) return error;
  const data = await req.json();
  const post = await prisma.blogPost.create({
    data: {
      title: data.title,
      slug: data.slug,
      excerpt: data.excerpt,
      content: data.content,
      category: data.category,
      coverImage: data.coverImage || null,
      readTime: data.readTime || null,
      published: data.published ?? false,
      featured: data.featured ?? false,
      authorName: session!.user?.name || "NIFTECH Admin",
      authorId: (session!.user as { id: string }).id,
      tags: data.tags || [],
    },
  });
  return NextResponse.json(post, { status: 201 });
}
