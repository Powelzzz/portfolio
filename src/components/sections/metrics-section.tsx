"use client";

import { motion } from "framer-motion";
import { SectionWrapper, SectionHeader } from "@/components/ui/section-wrapper";
import { MetricCard } from "@/components/ui/metric-card";
import { Server, Layout, Database, Rocket } from "lucide-react";

const metrics = [
  {
    value: "270+",
    numericValue: 270,
    label: "API Endpoints Built",
    description: "Across production business systems",
    icon: <Server size={18} />,
    accent: "#6366f1",
  },
  {
    value: "70+",
    numericValue: 70,
    label: "Application Pages",
    description: "Full-featured pages across projects",
    icon: <Layout size={18} />,
    accent: "#8b5cf6",
  },
  {
    value: "50+",
    numericValue: 50,
    label: "Database Tables Designed",
    description: "Normalized schemas for complex workflows",
    icon: <Database size={18} />,
    accent: "#06b6d4",
  },
  {
    value: "2",
    numericValue: 2,
    label: "Production Systems Delivered",
    description: "Live and running in real businesses",
    icon: <Rocket size={18} />,
    accent: "#10b981",
  },
];

export function MetricsSection() {
  return (
    <SectionWrapper className="py-16 md:py-20">
      <div className="section-container">
        <SectionHeader
          eyebrow="By the numbers"
          title="Built for real scale"
          subtitle="Not demo apps. Real systems handling real business operations."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.map((m, i) => (
            <motion.div
              key={m.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <MetricCard {...m} />
            </motion.div>
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
