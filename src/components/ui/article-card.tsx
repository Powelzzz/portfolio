"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowUpRight } from "lucide-react";
import { Article } from "@/data/articles";
import { TagPill } from "./tag-pill";
import { cn } from "@/lib/utils";
import { formatDate } from "@/lib/utils";

interface ArticleCardProps {
  article: Article;
  featured?: boolean;
  index?: number;
}

const categoryVariant: Record<string, "indigo" | "cyan" | "emerald" | "violet" | "amber"> = {
  Architecture: "indigo",
  Backend: "cyan",
  Database: "emerald",
  Frontend: "violet",
  Cloud: "amber",
  Tooling: "cyan",
};

export function ArticleCard({ article, featured = false, index = 0 }: ArticleCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="h-full"
    >
      <Link href={`/articles/${article.slug}`} className="block h-full group">
        <div className="relative h-full rounded-2xl overflow-hidden border border-white/[0.07] hover:border-white/[0.15] bg-gradient-to-br from-white/[0.03] to-transparent transition-all duration-300 hover:shadow-card-hover shine">
          {/* Hover glow */}
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              background: `radial-gradient(ellipse at top, ${article.accentColor}0e 0%, transparent 70%)`,
            }}
          />

          {/* Cover area — real image or gradient fallback */}
          <div className={cn("relative overflow-hidden", featured ? "h-48" : "h-36")}>
            {article.coverImage ? (
              <>
                <Image
                  src={article.coverImage}
                  alt={article.title}
                  fill
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f]/70 via-[#0a0a0f]/20 to-transparent" />
              </>
            ) : (
              <>
                <div className={cn("absolute inset-0 bg-gradient-to-br", article.coverGradient)} />
                <div className="absolute inset-0 bg-dots opacity-20" />
              </>
            )}
            <div className="absolute bottom-3 left-4 z-10">
              <TagPill
                label={article.category}
                variant={categoryVariant[article.category] || "indigo"}
              />
            </div>
          </div>

          <div className="p-5 space-y-3">
            <div className="flex items-center gap-3 text-xs text-slate-500">
              <span className="flex items-center gap-1">
                <Calendar size={11} />
                {formatDate(article.publishedAt)}
              </span>
              <span className="flex items-center gap-1">
                <Clock size={11} />
                {article.readingTime} min read
              </span>
            </div>

            <h3 className="font-bold text-white group-hover:text-indigo-200 transition-colors leading-snug text-base line-clamp-2">
              {article.title}
            </h3>

            <p className="text-slate-400 text-sm leading-relaxed line-clamp-2">
              {article.excerpt}
            </p>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {article.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="text-xs text-slate-500 bg-white/[0.04] px-2 py-0.5 rounded-md border border-white/[0.06]"
                >
                  {tag}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-1.5 text-indigo-400 group-hover:text-indigo-300 transition-colors text-sm font-medium pt-1">
              Read Article
              <ArrowUpRight
                size={14}
                className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
              />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
