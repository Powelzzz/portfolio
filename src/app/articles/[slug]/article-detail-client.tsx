"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import Link from "next/link";
import { Article } from "@/data/articles";
import { formatDate } from "@/lib/utils";
import { articles } from "@/data/articles";
import {
  ArrowLeft,
  Calendar,
  Clock,
  Tag,
  Share2,
  Copy,
  CheckCheck,
  ArrowRight,
} from "lucide-react";
import { useState } from "react";
import { ArticleCard } from "@/components/ui/article-card";
import { cn } from "@/lib/utils";

interface Props {
  article: Article;
}

export function ArticleDetailClient({ article }: Props) {
  const [copied, setCopied] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  const related = articles
    .filter((a) => a.slug !== article.slug && a.category === article.category)
    .slice(0, 2);

  const copyUrl = async () => {
    await navigator.clipboard.writeText(window.location.href);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  // Parse headings for TOC
  const headings = article.content
    .split("\n")
    .filter((line) => line.startsWith("## "))
    .map((line) => ({
      text: line.replace("## ", "").trim(),
      id: line
        .replace("## ", "")
        .trim()
        .toLowerCase()
        .replace(/[^\w\s]/g, "")
        .replace(/\s+/g, "-"),
    }));

  return (
    <>
      {/* Reading Progress */}
      <motion.div
        className="fixed top-0 left-0 right-0 z-[60] h-0.5 origin-left"
        style={{
          scaleX,
          background: "linear-gradient(90deg, #6366f1, #8b5cf6, #06b6d4)",
        }}
      />

      <div className="min-h-screen">
        {/* Hero */}
        <section className="relative pt-24 pb-10 overflow-hidden">
          <div
            className="absolute inset-0"
            style={{
              background: `radial-gradient(ellipse 80% 50% at 50% 0%, ${article.accentColor}10 0%, transparent 60%)`,
            }}
          />
          <div className="absolute inset-0 bg-grid opacity-20" />

          <div className="relative section-container max-w-4xl">
            <motion.div initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }}>
              <Link
                href="/articles"
                className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors mb-8 group"
              >
                <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
                All Articles
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <div className="flex flex-wrap items-center gap-3 mb-5">
                <span
                  className="text-xs font-medium px-3 py-1 rounded-full"
                  style={{
                    background: `${article.accentColor}15`,
                    color: article.accentColor,
                    border: `1px solid ${article.accentColor}30`,
                  }}
                >
                  {article.category}
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-500">
                  <Calendar size={11} />
                  {formatDate(article.publishedAt)}
                </span>
                <span className="flex items-center gap-1 text-xs text-slate-500">
                  <Clock size={11} />
                  {article.readingTime} min read
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight tracking-tight mb-6">
                {article.title}
              </h1>

              <p className="text-slate-400 text-lg leading-relaxed mb-6">{article.excerpt}</p>

              <div className="flex flex-wrap gap-2 pb-6 border-b border-white/[0.06]">
                {article.tags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-1 text-xs text-slate-500 bg-white/[0.04] border border-white/[0.06] px-2.5 py-1 rounded-lg"
                  >
                    <Tag size={10} />
                    {tag}
                  </span>
                ))}
              </div>

              {/* Cover image */}
              {article.coverImage && (
                <div className="mt-6 rounded-2xl overflow-hidden border border-white/[0.08] shadow-card">
                  <img
                    src={article.coverImage}
                    alt={article.title}
                    className="w-full h-auto object-cover"
                  />
                </div>
              )}
            </motion.div>
          </div>
        </section>

        {/* Article Layout */}
        <div className="section-container max-w-4xl pb-24">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_220px] gap-10 items-start">
            {/* Content */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="min-w-0"
            >
              <div
                className="prose-dark"
                dangerouslySetInnerHTML={{
                  __html: renderMarkdown(article.content),
                }}
              />

              {/* Share */}
              <div className="mt-12 pt-8 border-t border-white/[0.06] flex items-center gap-4">
                <span className="text-slate-500 text-sm flex items-center gap-2">
                  <Share2 size={14} />
                  Share this article
                </span>
                <button
                  onClick={copyUrl}
                  className="flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/[0.07] hover:border-indigo-500/30"
                >
                  {copied ? <CheckCheck size={12} className="text-emerald-400" /> : <Copy size={12} />}
                  {copied ? "Copied!" : "Copy link"}
                </button>
              </div>

              {/* Related */}
              {related.length > 0 && (
                <div className="mt-14">
                  <h3 className="text-sm font-bold text-white mb-5 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                    Related Articles
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {related.map((a, i) => (
                      <ArticleCard key={a.id} article={a} index={i} />
                    ))}
                  </div>
                </div>
              )}

              <div className="mt-10 pt-6 border-t border-white/[0.06]">
                <Link
                  href="/articles"
                  className="inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-300 transition-colors font-medium text-sm group"
                >
                  <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
                  Back to all articles
                </Link>
              </div>
            </motion.div>

            {/* TOC Sidebar */}
            {headings.length > 0 && (
              <div className="hidden lg:block sticky top-24">
                <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5">
                  <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
                    Table of Contents
                  </h4>
                  <nav className="space-y-2">
                    {headings.map((h) => (
                      <a
                        key={h.id}
                        href={`#${h.id}`}
                        className="block text-xs text-slate-500 hover:text-slate-200 transition-colors py-0.5 leading-relaxed border-l-2 border-transparent hover:border-indigo-400 pl-3"
                      >
                        {h.text}
                      </a>
                    ))}
                  </nav>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

// Minimal markdown renderer
function renderMarkdown(markdown: string): string {
  let html = markdown
    // Custom code fence markers
    .replace(/<CODEFENCE>(\w*)\n([\s\S]*?)<\/CODEFENCE>/g, (_, lang, code) =>
      `<pre><code class="language-${lang}">${escapeHtml(code.trim())}</code></pre>`
    )
    .replace(/^## (.+)$/gm, (_, h) => {
      const id = h.toLowerCase().replace(/[^\w\s]/g, "").replace(/\s+/g, "-");
      return `<h2 id="${id}">${h}</h2>`;
    })
    .replace(/^### (.+)$/gm, (_, h) => `<h3>${h}</h3>`)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\*(.+?)\*/g, "<em>$1</em>")
    .replace(/`([^`\']+)`/g, "<code>$1</code>")
    .replace(/^- (.+)$/gm, "<li>$1</li>")
    .replace(/(<li>[\s\S]+?<\/li>)/g, (m) => `<ul>${m}</ul>`)
    .replace(/<\/ul>\s*<ul>/g, "")
    .replace(/^(?!<[h2|h3|u|p|l|c|s])(.+)$/gm, (line) => line.trim() ? `<p>${line}</p>` : "")
    .replace(/\n{2,}/g, "\n");

  return html;
}

function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
