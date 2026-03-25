import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Articles",
  description: "Technical articles on ASP.NET Core, SQL Server, Next.js, and building real-world business systems.",
};

export default function ArticlesLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
