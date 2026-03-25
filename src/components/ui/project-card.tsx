"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink } from "lucide-react";
import { Project } from "@/data/projects";
import { TagPill } from "./tag-pill";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  featured?: boolean;
  index?: number;
}

export function ProjectCard({ project, featured = false, index = 0 }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="h-full"
    >
      <Link href={`/projects/${project.slug}`} className="block h-full group">
        <div
          className={cn(
            "relative h-full rounded-2xl overflow-hidden border border-white/[0.07] transition-all duration-300",
            "hover:border-white/[0.15] hover:shadow-card-hover",
            "bg-gradient-to-br from-white/[0.03] to-transparent",
            "shine"
          )}
        >
          {/* Hover glow bg */}
          <div
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            style={{
              background: `radial-gradient(ellipse at top, ${project.accentColor}0f 0%, transparent 70%)`,
            }}
          />

          {/* Top gradient line */}
          <div
            className="absolute top-0 inset-x-0 h-px"
            style={{
              background: `linear-gradient(90deg, transparent, ${project.accentColor}60, transparent)`,
              opacity: 0.8,
            }}
          />

          {/* Screenshot or gradient area */}
          <div className={cn("relative h-40 overflow-hidden", featured && "h-48")}>
            {project.screenshots && project.screenshots.length > 0 ? (
              <>
                <Image
                  src={project.screenshots[0].src}
                  alt={project.title}
                  fill
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f]/60 to-transparent" />
              </>
            ) : (
              <>
                <div
                  className={cn(
                    "absolute inset-0 bg-gradient-to-br",
                    project.gradient || "from-indigo-500/20 via-violet-500/10 to-transparent"
                  )}
                />
                <div className="absolute inset-0 bg-grid opacity-40" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center"
                    style={{
                      background: `${project.accentColor}25`,
                      border: `1.5px solid ${project.accentColor}40`,
                      boxShadow: `0 0 30px ${project.accentColor}20`,
                    }}
                  >
                    <span className="text-2xl">{getProjectEmoji(project.icon)}</span>
                  </div>
                </div>
              </>
            )}

            {/* Status badge */}
            <div className="absolute top-3 right-3">
              <span
                className={cn(
                  "text-xs font-medium px-2.5 py-1 rounded-full",
                  project.status === "production"
                    ? "bg-emerald-500/15 text-emerald-300 border border-emerald-500/25"
                    : project.status === "completed"
                    ? "bg-blue-500/15 text-blue-300 border border-blue-500/25"
                    : "bg-amber-500/15 text-amber-300 border border-amber-500/25"
                )}
              >
                {project.status === "production"
                  ? "● Live"
                  : project.status === "completed"
                  ? "Completed"
                  : "In Progress"}
              </span>
            </div>

            {/* Year */}
            <div className="absolute top-3 left-3">
              <span className="text-xs text-slate-500 font-mono-code">{project.year}</span>
            </div>
          </div>

          {/* Content */}
          <div className="p-5 space-y-3">
            {/* Categories */}
            <div className="flex flex-wrap gap-1.5">
              {project.category.slice(0, 2).map((cat) => (
                <TagPill key={cat} label={cat} variant="indigo" size="sm" />
              ))}
            </div>

            <div>
              <h3
                className={cn(
                  "font-bold text-white group-hover:text-indigo-200 transition-colors leading-snug",
                  featured ? "text-lg" : "text-base"
                )}
              >
                {project.title}
              </h3>
              <p className="text-slate-400 text-sm mt-2 leading-relaxed line-clamp-2">
                {project.tagline}
              </p>
            </div>

            {/* Tech stack */}
            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.techStack.slice(0, 4).map((tech) => (
                <span
                  key={tech.name}
                  className="text-xs text-slate-500 bg-white/[0.04] px-2 py-0.5 rounded-md border border-white/[0.06]"
                >
                  {tech.name}
                </span>
              ))}
              {project.techStack.length > 4 && (
                <span className="text-xs text-slate-600 px-2 py-0.5">
                  +{project.techStack.length - 4} more
                </span>
              )}
            </div>

            {/* CTA */}
            <div className="pt-2 flex items-center justify-between">
              <span className="text-xs text-slate-500">{project.role}</span>
              <div className="flex items-center gap-1.5 text-indigo-400 group-hover:text-indigo-300 transition-colors text-sm font-medium">
                View Case Study
                <ArrowUpRight
                  size={15}
                  className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                />
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

function getProjectEmoji(icon: string): string {
  const map: Record<string, string> = {
    Package: "📦",
    Truck: "🚛",
    ShoppingBag: "🛍️",
    Server: "🖥️",
    Database: "🗄️",
    Layout: "🎨",
  };
  return map[icon] || "⚡";
}
