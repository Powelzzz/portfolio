"use client";

import { motion } from "framer-motion";
import { SectionWrapper, SectionHeader } from "@/components/ui/section-wrapper";
import { CheckCircle2 } from "lucide-react";

const highlights = [
  "Multi-branch inventory and stock management systems",
  "REST API design with 270+ production endpoints",
  "Relational database schema design for complex business logic",
  "Real-time features using SignalR WebSocket hubs",
  "Cloud deployment and CI/CD on Microsoft Azure",
  "Business workflow automation — billing, scheduling, fulfillment",
  "Role-based access control and secure authentication",
  "Full-stack development from schema to pixel-perfect UI",
];

export function AboutSection() {
  return (
    <SectionWrapper id="about">
      <div className="section-container">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Bio */}
          <div className="lg:col-span-5 space-y-6">
            <SectionHeader
              eyebrow="About me"
              title="I build systems that run businesses."
              className="mb-0"
            />

            <div className="space-y-4 text-slate-400 leading-relaxed">
              <p>
                I&apos;m a full-stack software engineer with a focus on building{" "}
                <span className="text-slate-200 font-medium">
                  real-world operational systems
                </span>{" "}
                — the kind that handle a company&apos;s inventory, automate their billing,
                and replace the spreadsheets they&apos;ve been duct-taping together for years.
              </p>
              <p>
                My stack is centered on{" "}
                <span className="text-indigo-300 font-medium">ASP.NET Core Web API</span> on
                the backend,{" "}
                <span className="text-indigo-300 font-medium">Next.js + TypeScript</span> on
                the frontend, and{" "}
                <span className="text-indigo-300 font-medium">SQL Server on Azure</span> for
                data. I take systems from domain modeling through schema design, API
                architecture, and a polished UI — every layer.
              </p>
              <p>
                I care about correctness, maintainability, and the user experience of
                non-technical staff who use these systems every day.
              </p>
            </div>

            {/* Name badge */}
            <div className="flex items-center gap-3 pt-2">
              <div className="w-12 h-12 rounded-2xl overflow-hidden border border-white/[0.1] shadow-glow-sm">
                <img
                  src="/images/profile.jpg"
                  alt="Lawrence Paul Abayata"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <div className="text-white font-bold text-sm">Lawrence Paul Abayata</div>
                <div className="text-slate-500 text-xs">Software Engineer · Full-Stack</div>
              </div>
            </div>
          </div>

          {/* Right: Highlights */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6">
              <h3 className="text-sm font-bold text-white mb-5 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400" />
                What I build
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {highlights.map((item, i) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -12 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: i * 0.07 }}
                    className="flex items-start gap-2.5"
                  >
                    <CheckCircle2 size={15} className="text-indigo-400 mt-0.5 flex-shrink-0" />
                    <span className="text-slate-400 text-sm leading-relaxed">{item}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
