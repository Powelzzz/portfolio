"use client";

import { motion } from "framer-motion";
import { SectionWrapper, SectionHeader } from "@/components/ui/section-wrapper";
import { Target, Layers, Users, Zap } from "lucide-react";

const principles = [
  {
    icon: <Target size={20} />,
    title: "Domain first, code second",
    body:
      "Before writing a line of code, I invest time understanding the real business process. The best architecture emerges from deep domain knowledge, not framework preferences.",
    accent: "#6366f1",
  },
  {
    icon: <Layers size={20} />,
    title: "Clean architecture at every layer",
    body:
      "Controllers handle HTTP. Services handle business logic. Repositories handle data. Each layer knows its job and nothing else. This separation makes systems maintainable as they grow.",
    accent: "#8b5cf6",
  },
  {
    icon: <Users size={20} />,
    title: "Software that real people use",
    body:
      "Technical elegance means nothing if the software frustrates its users. I care as much about workflow usability as I do about schema design and API architecture.",
    accent: "#06b6d4",
  },
  {
    icon: <Zap size={20} />,
    title: "Ship it, then improve it",
    body:
      "Perfectionism is the enemy of delivery. I build working systems first, then refine. Real production feedback is worth more than theoretical optimization.",
    accent: "#10b981",
  },
];

export function ApproachSection() {
  return (
    <SectionWrapper>
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Header + description */}
          <div>
            <SectionHeader
              eyebrow="How I work"
              title="Engineering with purpose"
              subtitle="I don't build demo apps. I build systems that handle real business operations — inventory across branches, billing workflows, operations management — and I build them to last."
            />

            <div className="mt-8 p-5 rounded-2xl border border-indigo-500/20 bg-indigo-500/[0.06]">
              <p className="text-slate-300 text-sm leading-relaxed">
                Every project I take on starts with a question:{" "}
                <em className="text-indigo-300 not-italic font-medium">
                  &ldquo;What does this business actually need?&rdquo;
                </em>{" "}
                The answer shapes the data model, the API design, and the UI — in that order.
              </p>
            </div>
          </div>

          {/* Right: Principles grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {principles.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="rounded-2xl border border-white/[0.07] bg-white/[0.03] p-5 hover:border-white/[0.12] transition-all duration-300 group"
              >
                <div
                  className="w-9 h-9 rounded-xl flex items-center justify-center mb-3"
                  style={{ background: `${p.accent}20`, border: `1.5px solid ${p.accent}30` }}
                >
                  <span style={{ color: p.accent }}>{p.icon}</span>
                </div>
                <h4 className="text-sm font-bold text-white mb-2 leading-tight">{p.title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed">{p.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
