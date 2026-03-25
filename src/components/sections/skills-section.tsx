"use client";

import { SectionWrapper, SectionHeader } from "@/components/ui/section-wrapper";
import { SkillGroup } from "@/components/ui/skill-group";
import { Monitor, Server, Database, Cloud, Wrench } from "lucide-react";

const skillGroups = [
  {
    category: "Frontend",
    icon: <Monitor size={16} />,
    accent: "#8b5cf6",
    skills: [
      { name: "Next.js", level: "expert" as const },
      { name: "React", level: "expert" as const },
      { name: "TypeScript", level: "expert" as const },
      { name: "Tailwind CSS", level: "expert" as const },
      { name: "Framer Motion", level: "proficient" as const },
      { name: "JavaScript", level: "expert" as const },
    ],
  },
  {
    category: "Backend",
    icon: <Server size={16} />,
    accent: "#6366f1",
    skills: [
      { name: "ASP.NET Core", level: "expert" as const },
      { name: "C#", level: "expert" as const },
      { name: "REST API Design", level: "expert" as const },
      { name: "SignalR", level: "expert" as const },
      { name: "Entity Framework Core", level: "expert" as const },
      { name: "JWT Auth", level: "proficient" as const },
      { name: "WebSockets", level: "proficient" as const },
    ],
  },
  {
    category: "Database",
    icon: <Database size={16} />,
    accent: "#06b6d4",
    skills: [
      { name: "SQL Server", level: "expert" as const },
      { name: "T-SQL", level: "expert" as const },
      { name: "Schema Design", level: "expert" as const },
      { name: "Query Optimization", level: "proficient" as const },
      { name: "Stored Procedures", level: "proficient" as const },
      { name: "PostgreSQL", level: "familiar" as const },
    ],
  },
  {
    category: "Cloud & DevOps",
    icon: <Cloud size={16} />,
    accent: "#10b981",
    skills: [
      { name: "Microsoft Azure", level: "proficient" as const },
      { name: "Azure App Service", level: "proficient" as const },
      { name: "Azure SQL", level: "proficient" as const },
      { name: "GitHub Actions", level: "proficient" as const },
      { name: "Docker", level: "familiar" as const },
      { name: "CI/CD Pipelines", level: "proficient" as const },
    ],
  },
  {
    category: "Tools & Workflow",
    icon: <Wrench size={16} />,
    accent: "#f59e0b",
    skills: [
      { name: "Git / GitHub", level: "expert" as const },
      { name: "VS Code", level: "expert" as const },
      { name: "Visual Studio", level: "expert" as const },
      { name: "Postman", level: "proficient" as const },
      { name: "Figma", level: "familiar" as const },
      { name: "SSMS", level: "expert" as const },
    ],
  },
];

export function SkillsSection() {
  return (
    <SectionWrapper>
      <div className="section-container">
        <SectionHeader
          eyebrow="Tech stack"
          title="What I build with"
          subtitle="A practical stack focused on building reliable, scalable systems — not chasing trends."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {skillGroups.map((group, i) => (
            <SkillGroup key={group.category} {...group} index={i} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
}
