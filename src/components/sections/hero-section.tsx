"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowDown,
  Download,
  Mail,
  BookOpen,
  Layers,
  ChevronRight,
  Github,
  Linkedin,
} from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background layers */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-hero-gradient" />
        <div className="absolute inset-0 bg-grid opacity-20" />

        {/* Ambient glow positioned behind the photo area */}
        <div
          className="absolute top-1/2 right-0 w-[600px] h-[600px] -translate-y-1/2 translate-x-1/4 lg:translate-x-0"
          style={{
            background:
              "radial-gradient(circle, rgba(99,102,241,0.12) 0%, rgba(139,92,246,0.06) 50%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
        <motion.div
          animate={{ opacity: [0.15, 0.3, 0.15] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/3 left-1/4 w-80 h-80 rounded-full"
          style={{
            background:
              "radial-gradient(circle, rgba(6,182,212,0.08) 0%, transparent 70%)",
            filter: "blur(60px)",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-20 lg:pt-24 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* ─── Left: Text content ─── */}
          <div className="lg:col-span-6 xl:col-span-5 order-2 lg:order-1">

            {/* Name */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-black tracking-tight leading-[0.92] mb-5"
            >
              <span className="text-white">Lawrence</span>
              <br />
              <span className="text-white">Paul </span>
              <span className="gradient-text">Abayata</span>
            </motion.h1>

            {/* Role */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="text-base sm:text-lg font-medium text-slate-300 mb-3 tracking-tight"
            >
              Software Engineer ·{" "}
              <span className="text-white">Full-Stack Developer</span>
            </motion.p>

            {/* Value prop */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-slate-500 text-sm sm:text-[15px] leading-relaxed mb-8 max-w-md"
            >
              I design and build production business systems — from multi-branch
              inventory management to automated billing workflows — with clean
              architecture and attention to detail at every layer.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-wrap gap-3 mb-8"
            >
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition-all duration-200 shadow-glow-sm hover:shadow-glow-md group"
              >
                <Layers size={15} />
                View Projects
                <ChevronRight
                  size={14}
                  className="group-hover:translate-x-0.5 transition-transform"
                />
              </Link>

              <Link
                href="/articles"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/[0.05] hover:bg-white/[0.08] text-white font-semibold text-sm border border-white/[0.08] hover:border-white/[0.15] transition-all duration-200"
              >
                <BookOpen size={15} />
                Articles
              </Link>

              <a
                href="/resume.pdf"
                download
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-slate-400 hover:text-white font-semibold text-sm border border-white/[0.06] hover:border-emerald-500/30 hover:bg-emerald-500/[0.06] transition-all duration-200"
              >
                <Download size={15} />
                Resume
              </a>
            </motion.div>

            {/* Socials */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="flex items-center gap-2"
            >
              {[
                {
                  icon: Github,
                  href: "https://github.com/Powelzzz",
                  label: "GitHub",
                },
                {
                  icon: Linkedin,
                  href: "https://www.linkedin.com/in/lawrence-paul-abayata/",
                  label: "LinkedIn",
                },
                {
                  icon: Mail,
                  href: "mailto:royalpowel@gmail.com",
                  label: "Email",
                },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/[0.06] flex items-center justify-center text-slate-500 hover:text-white hover:border-indigo-500/30 hover:bg-indigo-500/[0.08] transition-all duration-200"
                >
                  <Icon size={15} />
                </a>
              ))}

              <span className="ml-3 text-[11px] text-slate-600 hidden sm:inline">
                ASP.NET Core · Next.js · SQL Server · Azure
              </span>
            </motion.div>
          </div>

          {/* ─── Right: Large portrait photo ─── */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.15,
              ease: [0.21, 0.47, 0.32, 0.98],
            }}
            className="lg:col-span-6 xl:col-span-7 order-1 lg:order-2 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[320px] sm:max-w-[380px] lg:max-w-[440px] xl:max-w-[480px]">
              {/* Glow behind image */}
              <div
                className="absolute -inset-8 rounded-[2rem] opacity-50"
                style={{
                  background:
                    "radial-gradient(ellipse at 50% 40%, rgba(99,102,241,0.2) 0%, rgba(139,92,246,0.08) 50%, transparent 70%)",
                  filter: "blur(40px)",
                }}
              />

              {/* Image container */}
              <div className="relative aspect-[3/4] rounded-[2rem] overflow-hidden border border-white/[0.08] shadow-[0_8px_60px_rgba(0,0,0,0.5)]">
                {/* Photo */}
                <Image
                  src="/images/profile.jpg"
                  alt="Lawrence Paul Abayata"
                  fill
                  priority
                  className="object-cover object-top"
                  sizes="(max-width: 640px) 320px, (max-width: 1024px) 380px, (max-width: 1280px) 440px, 480px"
                />

                {/* Bottom gradient fade */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f] via-[#0a0a0f]/20 via-[35%] to-transparent" />

                {/* Top-left accent line */}
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-indigo-500/50 via-violet-500/30 to-transparent" />

                {/* Bottom overlay content */}
                <div className="absolute bottom-0 inset-x-0 p-6 sm:p-8 z-10">
                  <div className="space-y-3">
                    {/* Mini stat row */}
                    <div className="flex items-center gap-3">
                    </div>

                    {/* Name + title */}
                    <div>
                      <p className="text-white font-bold text-sm sm:text-base tracking-tight">
                        Lawrence Paul Abayata
                      </p>
                      <p className="text-slate-400 text-xs sm:text-sm">
                        Sole Developer · Full-Stack Engineer
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="mt-12 lg:mt-8 flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            className="text-slate-600"
          >
            <ArrowDown size={16} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
