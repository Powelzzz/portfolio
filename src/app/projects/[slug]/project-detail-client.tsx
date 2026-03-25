"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { Project } from "@/data/projects";
import { TagPill } from "@/components/ui/tag-pill";
import {
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Lightbulb,
  TrendingUp,
  X,
  ChevronLeft,
  ChevronRight,
  Monitor,
} from "lucide-react";
import * as LucideIcons from "lucide-react";
import { cn } from "@/lib/utils";

interface Props {
  project: Project;
}

const getLucideIcon = (name: string) => {
  const icons = LucideIcons as unknown as Record<string, React.ComponentType<{ size?: number; className?: string }>>;
  return icons[name] || LucideIcons.Box;
};

const techCategoryColors: Record<string, string> = {
  Frontend: "indigo",
  Backend: "violet",
  Database: "cyan",
  Cloud: "emerald",
  Security: "amber",
};

export function ProjectDetailClient({ project }: Props) {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative pt-24 pb-16 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse 80% 60% at 50% 0%, ${project.accentColor}12 0%, transparent 60%)`,
          }}
        />
        <div className="absolute inset-0 bg-grid opacity-20" />

        <div className="relative section-container">
          {/* Back */}
          <motion.div initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }}>
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors mb-8 group"
            >
              <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
              All Projects
            </Link>
          </motion.div>

          <div className="max-w-4xl">
            {/* Status + year */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="flex flex-wrap items-center gap-3 mb-5"
            >
              <span
                className={cn(
                  "text-xs font-medium px-2.5 py-1 rounded-full",
                  project.status === "production"
                    ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/25"
                    : "bg-blue-500/15 text-blue-300 border border-blue-500/25"
                )}
              >
                {project.status === "production" ? "● Live in Production" : "Completed"}
              </span>
              <span className="text-slate-500 text-xs font-mono-code">{project.year}</span>
              {project.category.map((c) => (
                <TagPill key={c} label={c} variant="indigo" size="sm" />
              ))}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="text-3xl sm:text-4xl md:text-5xl font-black text-white leading-tight tracking-tight mb-4"
            >
              {project.title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-slate-400 text-lg leading-relaxed mb-6 max-w-2xl"
            >
              {project.overview}
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-2"
            >
              {project.role && (
                <span className="text-xs text-slate-400 bg-white/[0.05] border border-white/[0.08] px-3 py-1.5 rounded-xl">
                  Role: <span className="text-slate-200 font-medium">{project.role}</span>
                </span>
              )}
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main content */}
      <div className="section-container pb-24 space-y-16">
        {/* Problem & Solution */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <CaseSection
            icon={<AlertCircle size={18} />}
            title="The Problem"
            accent="#f59e0b"
            content={project.problem}
          />
          <CaseSection
            icon={<Lightbulb size={18} />}
            title="The Solution"
            accent="#10b981"
            content={project.solution}
          />
        </div>

        {/* Architecture */}
        <div>
          <SectionTitle eyebrow="System design" title="Architecture overview" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
            {project.architecture.map((arch, i) => {
              const Icon = getLucideIcon(arch.icon);
              return (
                <motion.div
                  key={arch.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 hover:border-indigo-500/20 transition-all"
                >
                  <div
                    className="w-9 h-9 rounded-xl flex items-center justify-center mb-3"
                    style={{
                      background: `${project.accentColor}20`,
                      border: `1.5px solid ${project.accentColor}30`,
                    }}
                  >
                    <span style={{ color: project.accentColor }}><Icon size={16} /></span>
                  </div>
                  <h4 className="text-sm font-bold text-white mb-2">{arch.title}</h4>
                  <p className="text-xs text-slate-500 leading-relaxed">{arch.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Key Features */}
        <div>
          <SectionTitle eyebrow="Functionality" title="Key features" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
            {project.keyFeatures.map((f, i) => {
              const Icon = getLucideIcon(f.icon);
              return (
                <motion.div
                  key={f.title}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07 }}
                  className="flex gap-3 p-4 rounded-xl border border-white/[0.06] bg-white/[0.02]"
                >
                  <div className="flex-shrink-0 mt-0.5">
                    <CheckCircle2 size={16} style={{ color: project.accentColor }} />
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white mb-1">{f.title}</div>
                    <div className="text-xs text-slate-500 leading-relaxed">{f.description}</div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Tech Stack */}
        <div>
          <SectionTitle eyebrow="Technology" title="Tech stack" />
          <div className="mt-6 flex flex-wrap gap-2">
            {Object.entries(
              project.techStack.reduce((acc, t) => {
                if (!acc[t.category]) acc[t.category] = [];
                acc[t.category].push(t.name);
                return acc;
              }, {} as Record<string, string[]>)
            ).map(([category, techs]) => (
              <div key={category} className="flex flex-wrap gap-2 items-center">
                <span className="text-xs text-slate-600 uppercase tracking-wider font-medium w-full mt-3 mb-1">
                  {category}
                </span>
                {techs.map((tech) => (
                  <TagPill
                    key={tech}
                    label={tech}
                    variant={(techCategoryColors[category] as any) || "default"}
                  />
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* Screenshots Gallery */}
        {project.screenshots && project.screenshots.length > 0 && (
          <ScreenshotGallery screenshots={project.screenshots} accentColor={project.accentColor} />
        )}

        {/* Challenges */}
        {project.challenges.length > 0 && (
          <div>
            <SectionTitle eyebrow="Engineering" title="Technical challenges" />
            <div className="mt-6 space-y-4">
              {project.challenges.map((c, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5"
                >
                  <div className="flex items-start gap-3 mb-3">
                    <AlertCircle size={15} className="text-amber-400 mt-0.5 flex-shrink-0" />
                    <p className="text-sm font-medium text-slate-200">{c.challenge}</p>
                  </div>
                  <div className="flex items-start gap-3 ml-6">
                    <CheckCircle2 size={14} className="text-emerald-400 mt-0.5 flex-shrink-0" />
                    <p className="text-sm text-slate-400 leading-relaxed">{c.solution}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Results */}
        <div>
          <SectionTitle eyebrow="Impact" title="Results & outcomes" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
            {project.results.map((r, i) => (
              <motion.div
                key={r.metric}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-5 text-center"
                style={{
                  borderTopColor: `${project.accentColor}40`,
                }}
              >
                <div
                  className="text-2xl font-black mb-1"
                  style={{ color: project.accentColor }}
                >
                  {r.value}
                </div>
                <div className="text-sm font-semibold text-white mb-1">{r.metric}</div>
                <div className="text-xs text-slate-500">{r.description}</div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Lessons */}
        {project.lessons.length > 0 && (
          <div>
            <SectionTitle eyebrow="Retrospective" title="Lessons learned" />
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
              {project.lessons.map((lesson, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="flex items-start gap-3 p-4 rounded-xl border border-white/[0.06] bg-white/[0.02]"
                >
                  <TrendingUp
                    size={15}
                    className="flex-shrink-0 mt-0.5"
                    style={{ color: project.accentColor }}
                  />
                  <p className="text-sm text-slate-400 leading-relaxed">{lesson}</p>
                </motion.div>
              ))}
            </div>
          </div>
        )}

        {/* Back link */}
        <div className="pt-8 border-t border-white/[0.06]">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-indigo-400 hover:text-indigo-300 transition-colors font-medium text-sm group"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
            Back to all projects
          </Link>
        </div>
      </div>
    </div>
  );
}

function SectionTitle({ eyebrow, title }: { eyebrow: string; title: string }) {
  return (
    <div>
      <p className="text-indigo-400 font-mono-code text-xs font-medium tracking-widest uppercase mb-2">
        {eyebrow}
      </p>
      <h2 className="text-xl md:text-2xl font-bold text-white">{title}</h2>
    </div>
  );
}

function CaseSection({
  icon,
  title,
  accent,
  content,
}: {
  icon: React.ReactNode;
  title: string;
  accent: string;
  content: string;
}) {
  return (
    <div
      className="rounded-2xl border bg-white/[0.02] p-6"
      style={{ borderColor: `${accent}25` }}
    >
      <div className="flex items-center gap-2.5 mb-4">
        <div
          className="w-8 h-8 rounded-xl flex items-center justify-center"
          style={{ background: `${accent}20`, border: `1.5px solid ${accent}30`, color: accent }}
        >
          {icon}
        </div>
        <h3 className="text-sm font-bold text-white">{title}</h3>
      </div>
      <p className="text-slate-400 text-sm leading-relaxed">{content}</p>
    </div>
  );
}

function ScreenshotGallery({
  screenshots,
  accentColor,
}: {
  screenshots: { src: string; alt: string; caption: string }[];
  accentColor: string;
}) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const openLightbox = (i: number) => setLightboxIndex(i);
  const closeLightbox = () => setLightboxIndex(null);
  const prev = () =>
    setLightboxIndex((i) => (i !== null ? (i - 1 + screenshots.length) % screenshots.length : null));
  const next = () =>
    setLightboxIndex((i) => (i !== null ? (i + 1) % screenshots.length : null));

  return (
    <div>
      <SectionTitle eyebrow="Screenshots" title="Application screens" />

      {/* Thumbnail grid */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {screenshots.map((shot, i) => (
          <motion.button
            key={shot.src}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            onClick={() => openLightbox(i)}
            className="group relative rounded-2xl overflow-hidden border border-white/[0.07] bg-white/[0.02] hover:border-white/[0.15] transition-all duration-300 hover:shadow-card-hover text-left cursor-pointer"
          >
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src={shot.src}
                alt={shot.alt}
                fill
                className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center">
                    <Monitor size={18} className="text-white" />
                  </div>
                </div>
              </div>
            </div>
            <div className="p-3">
              <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">{shot.caption}</p>
            </div>
          </motion.button>
        ))}
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4"
            onClick={closeLightbox}
          >
            {/* Close button */}
            <button
              onClick={closeLightbox}
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors z-10"
              aria-label="Close"
            >
              <X size={20} />
            </button>

            {/* Prev / Next */}
            <button
              onClick={(e) => { e.stopPropagation(); prev(); }}
              className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors z-10"
              aria-label="Previous"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); next(); }}
              className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors z-10"
              aria-label="Next"
            >
              <ChevronRight size={20} />
            </button>

            {/* Image */}
            <motion.div
              key={lightboxIndex}
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-5xl max-h-[85vh] rounded-2xl overflow-hidden border border-white/[0.1] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={screenshots[lightboxIndex].src}
                alt={screenshots[lightboxIndex].alt}
                width={1920}
                height={1200}
                className="w-full h-auto object-contain bg-surface-1"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-5">
                <p className="text-white text-sm font-medium">{screenshots[lightboxIndex].alt}</p>
                <p className="text-slate-400 text-xs mt-1">{screenshots[lightboxIndex].caption}</p>
                <p className="text-slate-600 text-xs mt-2">
                  {lightboxIndex + 1} / {screenshots.length}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
