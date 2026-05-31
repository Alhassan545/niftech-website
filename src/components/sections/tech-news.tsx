"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Newspaper, ExternalLink, Globe } from "lucide-react";
import { SectionHeading } from "@/components/ui/section-heading";

interface NewsArticle {
  title: string;
  description: string | null;
  url: string;
  urlToImage: string | null;
  source: { name: string };
  publishedAt: string;
}

export function TechNews() {
  const [articles, setArticles] = useState<NewsArticle[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/news")
      .then((res) => res.json())
      .then((data) => setArticles(data.articles || []))
      .catch(() => setArticles([]))
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return (
      <section className="section-padding bg-white">
        <div className="max-w-7xl mx-auto container-padding">
          <SectionHeading label="Stay Informed" title="Latest Technology News" centered />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="rounded-2xl border border-gray-100 overflow-hidden animate-pulse">
                <div className="h-40 bg-gray-100" />
                <div className="p-5 space-y-3">
                  <div className="h-4 bg-gray-100 rounded w-3/4" />
                  <div className="h-3 bg-gray-50 rounded w-full" />
                  <div className="h-3 bg-gray-50 rounded w-2/3" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (articles.length === 0) return null;

  return (
    <section className="section-padding bg-white">
      <div className="max-w-7xl mx-auto container-padding">
        <SectionHeading
          label="Stay Informed"
          title="Latest Technology News"
          description="Stay up-to-date with the latest developments in cybersecurity, cloud computing, and digital technology."
          centered
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {articles.slice(0, 4).map((article, i) => (
            <motion.a
              key={i}
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group rounded-2xl border border-gray-100 overflow-hidden bg-white hover:shadow-xl hover:border-gray-200 transition-all duration-300"
            >
              {/* Image */}
              <div className="relative h-40 bg-gradient-to-br from-navy-100 to-cyber-50 flex items-center justify-center overflow-hidden">
                {article.urlToImage ? (
                  <img
                    src={article.urlToImage}
                    alt={article.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    loading="lazy"
                  />
                ) : (
                  <Globe className="w-10 h-10 text-navy-300" />
                )}
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex items-center gap-2 mb-2">
                  <Newspaper className="w-3.5 h-3.5 text-cyber-600" />
                  <span className="text-[10px] font-bold uppercase tracking-wider text-cyber-600">{article.source.name}</span>
                </div>
                <h3 className="text-sm font-bold text-navy-900 leading-snug mb-2 line-clamp-2 group-hover:text-cyber-700 transition-colors">
                  {article.title}
                </h3>
                {article.description && (
                  <p className="text-xs text-gray-500 leading-relaxed line-clamp-2">{article.description}</p>
                )}
                <div className="flex items-center gap-1 mt-3 text-xs font-semibold text-cyber-600 group-hover:text-cyber-700">
                  Read More <ExternalLink className="w-3 h-3" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
