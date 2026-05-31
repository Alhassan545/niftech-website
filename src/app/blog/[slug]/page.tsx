"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, User, Tag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getBlogPostBySlug, blogPosts } from "@/data/blog-posts";

export default function BlogDetailPage() {
  const params = useParams();
  const post = getBlogPostBySlug(params.slug as string);

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-navy-900 mb-4">Post Not Found</h1>
          <Link href="/blog"><Button variant="primary">View All Posts</Button></Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <section className="relative pt-32 pb-16 gradient-bg-hero overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-gray-300 hover:text-white mb-6 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Blog
          </Link>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="px-3 py-1 rounded-full text-xs font-medium bg-cyber-500/20 text-cyber-300 border border-cyber-500/30">{post.category}</span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white tracking-tight mt-4">{post.title}</h1>
            <div className="flex flex-wrap items-center gap-4 mt-6 text-sm text-gray-400">
              <span className="flex items-center gap-1.5"><User className="w-4 h-4" />{post.author}</span>
              <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" />{post.readTime}</span>
              <span>{post.publishedAt}</span>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-4xl mx-auto container-padding">
          <div className="prose prose-lg max-w-none prose-headings:text-navy-900 prose-p:text-gray-600 prose-a:text-cyber-600">
            {post.content.split("\n\n").map((paragraph, i) => {
              if (paragraph.startsWith("## ")) return <h2 key={i} className="text-2xl font-bold text-navy-900 mt-8 mb-4">{paragraph.replace("## ", "")}</h2>;
              if (paragraph.startsWith("### ")) return <h3 key={i} className="text-xl font-bold text-navy-900 mt-6 mb-3">{paragraph.replace("### ", "")}</h3>;
              return <p key={i} className="text-gray-600 leading-relaxed mb-4">{paragraph}</p>;
            })}
          </div>

          <div className="mt-10 pt-8 border-t border-gray-100">
            <div className="flex flex-wrap items-center gap-2">
              <Tag className="w-4 h-4 text-gray-400" />
              {post.tags.map((tag) => (
                <span key={tag} className="px-3 py-1 rounded-full text-xs bg-gray-100 text-gray-600">{tag}</span>
              ))}
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-100">
            <h3 className="text-xl font-bold text-navy-900 mb-6">More Articles</h3>
            <div className="grid md:grid-cols-2 gap-6">
              {blogPosts.filter((p) => p.slug !== post.slug).slice(0, 2).map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}`} className="p-4 rounded-xl border border-gray-100 hover:border-cyber-200 hover:shadow-md transition-all">
                  <span className="text-xs text-cyber-600 font-medium">{p.category}</span>
                  <h4 className="text-base font-bold text-navy-900 mt-1 line-clamp-2">{p.title}</h4>
                  <p className="text-sm text-gray-500 mt-1">{p.readTime}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
