"use client";

import { SectionWrapper, SectionHeader } from "@/components/ui/section-wrapper";
import { getFeaturedProjects } from "@/data/projects";
import { ProjectCard } from "@/components/ui/project-card";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export function FeaturedProjectsSection() {
  const featured = getFeaturedProjects();

  return (
    <SectionWrapper id="projects">
      <div className="section-container">
        <div className="flex items-end justify-between mb-12 md:mb-16">
          <SectionHeader
            eyebrow="Case studies"
            title="Selected projects"
            subtitle="End-to-end systems built for production. Each one solves a specific business problem."
            className="mb-0"
          />
          <Link
            href="/projects"
            className="hidden md:flex items-center gap-2 text-sm font-medium text-indigo-400 hover:text-indigo-300 transition-colors group flex-shrink-0 ml-8"
          >
            View all projects
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map((project, i) => (
            <ProjectCard key={project.id} project={project} featured index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 flex justify-center md:hidden"
        >
          <Link
            href="/projects"
            className="flex items-center gap-2 text-sm font-medium text-indigo-400 hover:text-indigo-300 transition-colors"
          >
            View all projects <ArrowRight size={15} />
          </Link>
        </motion.div>
      </div>
    </SectionWrapper>
  );
}
