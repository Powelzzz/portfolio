"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";

interface MetricCardProps {
  value: string;
  numericValue?: number;
  label: string;
  description?: string;
  icon?: React.ReactNode;
  accent?: string;
}

function AnimatedNumber({ value, active }: { value: number; active: boolean }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (!active) return;
    const duration = 1500;
    const steps = 40;
    const increment = value / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      setCurrent(Math.min(Math.round(increment * step), value));
      if (step >= steps) clearInterval(timer);
    }, duration / steps);

    return () => clearInterval(timer);
  }, [active, value]);

  return <>{current.toLocaleString()}</>;
}

export function MetricCard({ value, numericValue, label, description, icon, accent = "#6366f1" }: MetricCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -4, scale: 1.02 }}
      transition={{ duration: 0.4 }}
      className="relative group spotlight-card glass-card-hover p-6 rounded-2xl overflow-hidden"
    >
      {/* Background accent */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{
          background: `radial-gradient(ellipse at top left, ${accent}12 0%, transparent 70%)`,
        }}
      />

      {/* Top accent line */}
      <div
        className="absolute top-0 left-0 right-0 h-px opacity-60"
        style={{
          background: `linear-gradient(90deg, transparent, ${accent}80, transparent)`,
        }}
      />

      <div className="relative">
        {icon && (
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
            style={{ background: `${accent}20`, border: `1px solid ${accent}30` }}
          >
            <span style={{ color: accent }}>{icon}</span>
          </div>
        )}

        <div className="text-3xl md:text-4xl font-black tracking-tight mb-1" style={{ color: "#fff" }}>
          {numericValue !== undefined ? (
            <span>
              <AnimatedNumber value={numericValue} active={isInView} />
              {value.replace(/\d+/g, "")}
            </span>
          ) : (
            value
          )}
        </div>

        <div className="text-sm font-semibold text-slate-200 mb-1">{label}</div>

        {description && (
          <div className="text-xs text-slate-500 leading-relaxed">{description}</div>
        )}
      </div>
    </motion.div>
  );
}
