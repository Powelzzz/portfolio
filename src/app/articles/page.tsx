"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { articles, articleCategories, getFeaturedArticle } from "@/data/articles";
import { ArticleCard } from "@/components/ui/article-card";
import { BookOpen, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { formatDate } from "@/lib/utils";
import { ArrowUpRight, Calendar, Clock } from "lucide-react";

export default function ArticlesPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const featured = getFeaturedArticle();

  const filtered =
    activeCategory === "All"
      ? articles.filter((a) => !a.featured || activeCategory !== "All" ? true : true)
      : articles.filter((a) => a.category === activeCategory);

  const remaining = filtered.filter((a) => !a.featured);

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative pt-28 pb-16 overflow-hidden">
        <div className="absolute inset-0 bg-hero-gradient opacity-60" />
        <div className="absolute inset-0 bg-grid opacity-25" />
        <div className="relative section-container">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium text-indigo-300 border border-indigo-500/25 bg-indigo-500/10 mb-5">
              <BookOpen size={12} />
              Technical Writing
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white tracking-tight leading-tight mb-4">
              Articles &{" "}
              <span className="gradient-text">Insights</span>
            </h1>
            <p className="text-slate-400 text-lg leading-relaxed">
              Practical technical writing on building production business systems — architecture
              decisions, database design, API patterns, and real lessons from the field.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="section-container pb-24 space-y-14">
        {/* Featured Article */}
        {featured && activeCategory === "All" && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="flex items-center gap-2 mb-5">
              <Star size={14} className="text-amber-400" />
              <span className="text-sm font-semibold text-slate-300">Featured Article</span>
            </div>

            <Link href={`/articles/${featured.slug}`} className="group block">
              <div className="relative rounded-3xl overflow-hidden border border-white/[0.08] hover:border-white/[0.16] transition-all duration-300 hover:shadow-card-hover shine">
                <div className="h-48 md:h-56 relative overflow-hidden">
                  {featured.coverImage ? (
                    <>
                      <img
                        src={featured.coverImage}
                        alt={featured.title}
                        className="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f]/70 via-[#0a0a0f]/20 to-transparent" />
                    </>
                  ) : (
                    <>
                      <div className={cn("absolute inset-0 bg-gradient-to-br", featured.coverGradient)} />
                      <div className="absolute inset-0 bg-dots opacity-20" />
                    </>
                  )}
                  <div className="absolute inset-0 flex items-end p-6">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-black/30 backdrop-blur-sm text-white border border-white/20">
                      {featured.category}
                    </span>
                  </div>
                </div>

                <div className="p-6 md:p-8 bg-white/[0.02]">
                  <div className="flex items-center gap-4 text-xs text-slate-500 mb-4">
                    <span className="flex items-center gap-1">
                      <Calendar size={11} />
                      {formatDate(featured.publishedAt)}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock size={11} />
                      {featured.readingTime} min read
                    </span>
                  </div>

                  <h2 className="text-xl md:text-2xl font-bold text-white group-hover:text-indigo-200 transition-colors mb-3 leading-tight">
                    {featured.title}
                  </h2>
                  <p className="text-slate-400 text-sm leading-relaxed mb-5 max-w-2xl">
                    {featured.excerpt}
                  </p>

                  <div className="flex items-center gap-2 text-indigo-400 group-hover:text-indigo-300 transition-colors text-sm font-medium">
                    Read Article
                    <ArrowUpRight
                      size={15}
                      className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                    />
                  </div>
                </div>
              </div>
            </Link>
          </motion.div>
        )}

        {/* Filter */}
        <div className="flex flex-wrap gap-2">
          {articleCategories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={cn(
                "px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200",
                activeCategory === cat
                  ? "bg-indigo-600 text-white shadow-glow-sm"
                  : "bg-white/[0.04] text-slate-400 border border-white/[0.07] hover:text-white hover:bg-white/[0.08]"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Articles grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {(activeCategory === "All" ? remaining : filtered).map((article, i) => (
            <ArticleCard key={article.id} article={article} index={i} />
          ))}
        </div>
      </div>
    </div>
  );
}
