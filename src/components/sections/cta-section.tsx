"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { SectionWrapper } from "@/components/ui/section-wrapper";
import { Mail, Github, Linkedin, Download, Copy, CheckCheck } from "lucide-react";
import { useState } from "react";

const email = "royalpowel@gmail.com";

export function CTASection() {
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    await navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <SectionWrapper id="contact">
      <div className="section-container">
        <div className="relative rounded-3xl overflow-hidden border border-white/[0.08] p-8 md:p-14">
          {/* Background */}
          <div className="absolute inset-0 bg-gradient-to-br from-indigo-950/60 via-[#0a0a0f] to-violet-950/40" />
          <div className="absolute inset-0 bg-grid opacity-20" />
          <div
            className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-64"
            style={{
              background: "radial-gradient(ellipse, rgba(99,102,241,0.2) 0%, transparent 70%)",
              filter: "blur(40px)",
            }}
          />
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent" />

          <div className="relative text-center max-w-2xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <p className="text-indigo-400 font-mono-code text-sm font-medium tracking-widest uppercase mb-3">
                Let&apos;s work together
              </p>
              <h2 className="text-3xl md:text-5xl font-black text-white leading-tight tracking-tight mb-4">
                Have a system to build?
              </h2>
              <p className="text-slate-400 text-base md:text-lg leading-relaxed mb-10">
                I&apos;m open to freelance projects, full-time engineering roles, and
                interesting technical challenges. If you&apos;re building something real — let&apos;s talk.
              </p>

              {/* Email copy */}
              <div className="flex items-center justify-center gap-2 mb-8">
                <div className="flex items-center gap-3 px-5 py-3.5 rounded-xl bg-white/[0.05] border border-white/[0.1] backdrop-blur-sm">
                  <Mail size={15} className="text-indigo-400" />
                  <span className="text-slate-200 text-sm font-mono-code">{email}</span>
                  <button
                    onClick={copyEmail}
                    className="ml-2 text-slate-400 hover:text-white transition-colors"
                    title="Copy email"
                  >
                    {copied ? <CheckCheck size={14} className="text-emerald-400" /> : <Copy size={14} />}
                  </button>
                </div>
              </div>

              {/* Action buttons */}
              <div className="flex flex-wrap items-center justify-center gap-3">
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-sm transition-all shadow-glow-sm hover:shadow-glow-md"
                >
                  <Mail size={16} />
                  Send Email
                </a>
                <a
                  href="https://github.com/Powelzzz"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-white font-semibold text-sm border border-white/[0.1] hover:border-white/20 transition-all"
                >
                  <Github size={16} />
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/lawrence-paul-abayata/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] text-white font-semibold text-sm border border-white/[0.1] hover:border-white/20 transition-all"
                >
                  <Linkedin size={16} />
                  LinkedIn
                </a>
                <a
                  href="/resume.pdf"
                  download
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-slate-300 hover:text-white font-semibold text-sm border border-white/[0.08] hover:border-emerald-500/40 hover:bg-emerald-500/10 transition-all"
                >
                  <Download size={16} />
                  Download Resume
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </SectionWrapper>
  );
}
