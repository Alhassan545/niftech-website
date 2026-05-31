"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Shield, BookOpen, Search, Clock, User } from "lucide-react";
import { blogPosts } from "@/data/blog-posts";

const CATEGORY_GRADIENTS: Record<string, string> = {
  Cybersecurity: "from-red-500/20 via-orange-500/10 to-red-600/20",
  "IT Solutions": "from-blue-500/20 via-indigo-500/10 to-blue-600/20",
  "Digital Transformation": "from-purple-500/20 via-pink-500/10 to-purple-600/20",
  Training: "from-emerald-500/20 via-teal-500/10 to-emerald-600/20",
  "Cloud & Infrastructure": "from-cyan-500/20 via-sky-500/10 to-cyan-600/20",
  default: "from-navy-500/20 via-cyber-500/10 to-navy-600/20",
};

const CATEGORY_ICONS: Record<string, string> = {
  Cybersecurity: "text-red-400",
  "IT Solutions": "text-blue-400",
  "Digital Transformation": "text-purple-400",
  Training: "text-emerald-400",
  "Cloud & Infrastructure": "text-cyan-400",
  default: "text-navy-300",
};

export default function BlogPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");

  const categories = useMemo(
    () => Array.from(new Set(blogPosts.map((p) => p.category))),
    []
  );

  const filteredPosts = useMemo(() => {
    let posts = blogPosts;
    if (activeCategory !== "all") {
      posts = posts.filter((p) => p.category === activeCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      posts = posts.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.excerpt.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      );
    }
    return posts;
  }, [activeCategory, searchQuery]);

  return (
    <>
      <section className="relative pt-32 pb-20 gradient-bg-hero overflow-hidden">
        <div className="absolute inset-0 grid-bg" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-sm text-cyber-300 mb-6">
              <BookOpen className="w-4 h-4" /> Blog & Insights
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tight">
              Cybersecurity <span className="gradient-text">Insights</span>
            </h1>
            <p className="mt-6 text-lg text-gray-300 max-w-2xl">Expert articles on cybersecurity, IT trends, and digital transformation from the NIFTECH team.</p>
          </motion.div>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section className="sticky top-16 z-30 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide shrink-0">
              <button
                onClick={() => setActiveCategory("all")}
                className={`shrink-0 px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                  activeCategory === "all"
                    ? "bg-navy-900 text-white"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                }`}
              >
                All ({blogPosts.length})
              </button>
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`shrink-0 px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                    activeCategory === cat
                      ? "bg-navy-900 text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
            <div className="relative w-full sm:w-auto sm:ml-auto">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full sm:w-64 pl-9 pr-4 py-2 rounded-full border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-cyber-500/30 focus:border-cyber-400 transition-all"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          {filteredPosts.length === 0 ? (
            <div className="text-center py-16">
              <Search className="w-12 h-12 text-gray-200 mx-auto mb-4" />
              <h3 className="text-lg font-bold text-navy-900 mb-2">No articles found</h3>
              <p className="text-gray-500 text-sm">Try adjusting your search or filter criteria.</p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {filteredPosts.map((post, i) => {
                const gradient = CATEGORY_GRADIENTS[post.category] || CATEGORY_GRADIENTS.default;
                const iconColor = CATEGORY_ICONS[post.category] || CATEGORY_ICONS.default;
                return (
                  <motion.div key={post.slug} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                    <Link href={`/blog/${post.slug}`}>
                      <div className="group h-full rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300">
                        <div className={`h-48 bg-gradient-to-br ${gradient} flex flex-col items-center justify-center relative overflow-hidden`}>
                          <div className="absolute inset-0 grid-bg opacity-30" />
                          <Shield className={`w-10 h-10 ${iconColor} mb-2 relative z-10`} />
                          <span className="text-xs font-semibold text-gray-500 relative z-10">{post.category}</span>
                        </div>
                        <div className="p-6">
                          <div className="flex items-center gap-3 mb-3">
                            <span className="px-2 py-1 rounded text-xs font-medium bg-cyber-50 text-cyber-700">{post.category}</span>
                            <span className="text-xs text-gray-400 flex items-center gap-1"><Clock className="w-3 h-3" />{post.readTime}</span>
                          </div>
                          <h3 className="text-lg font-bold text-navy-900 mb-2 group-hover:text-cyber-600 transition-colors line-clamp-2">{post.title}</h3>
                          <p className="text-sm text-gray-600 line-clamp-2 mb-4">{post.excerpt}</p>
                          <div className="flex items-center gap-2 text-xs text-gray-400">
                            <User className="w-3 h-3" />
                            <span>{post.author}</span>
                            <span>&middot;</span>
                            <span>{post.publishedAt}</span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
