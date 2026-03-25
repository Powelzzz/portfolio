"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SkillGroupProps {
  category: string;
  skills: { name: string; level?: "expert" | "proficient" | "familiar" }[];
  icon: React.ReactNode;
  accent?: string;
  index?: number;
}

export function SkillGroup({ category, skills, icon, accent = "#6366f1", index = 0 }: SkillGroupProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative group rounded-2xl border border-white/[0.07] bg-gradient-to-br from-white/[0.03] to-transparent p-5 hover:border-white/[0.12] transition-all duration-300"
    >
      {/* Accent glow on hover */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `radial-gradient(ellipse at top left, ${accent}0d 0%, transparent 70%)` }}
      />

      <div className="relative">
        {/* Header */}
        <div className="flex items-center gap-3 mb-4">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0"
            style={{ background: `${accent}20`, border: `1.5px solid ${accent}35` }}
          >
            <span style={{ color: accent }}>{icon}</span>
          </div>
          <h3 className="text-sm font-bold text-white">{category}</h3>
        </div>

        {/* Skills */}
        <div className="flex flex-wrap gap-2">
          {skills.map(({ name, level }) => (
            <span
              key={name}
              className={cn(
                "inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-medium transition-all",
                level === "expert"
                  ? "bg-white/[0.08] text-white border border-white/[0.12]"
                  : level === "proficient"
                  ? "bg-white/[0.05] text-slate-200 border border-white/[0.08]"
                  : "bg-white/[0.03] text-slate-400 border border-white/[0.06]"
              )}
            >
              {level === "expert" && (
                <span
                  className="w-1.5 h-1.5 rounded-full flex-shrink-0"
                  style={{ background: accent }}
                />
              )}
              {name}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
