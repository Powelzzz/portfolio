import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Projects",
  description: "Production business systems built by Lawrence Paul Abayata — inventory management, operations automation, and full-stack applications.",
};

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
