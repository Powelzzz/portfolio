import articleContent from "./article-content.json";
export interface Article {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  publishedAt: string;
  readingTime: number;
  featured: boolean;
  coverGradient: string;
  accentColor: string;
  coverImage?: string;
}

export const articles: Article[] = [
  {
    id: "1",
    slug: "building-multi-branch-inventory-system",
    title: "Building a Multi-Branch Inventory System: Architecture Decisions That Actually Matter",
    excerpt:
      "After building a full production inventory management system with 270+ API endpoints and 50+ database tables, here are the architectural decisions I'd make again — and the ones I'd change.",
    content: articleContent["building-multi-branch-inventory-system"] as string,
    category: "Architecture",
    tags: ["ASP.NET Core", "SQL Server", "Architecture", "SignalR", "Inventory"],
    publishedAt: "2024-02-15",
    readingTime: 10,
    featured: false,
    coverGradient: "from-indigo-600/30 to-violet-600/20",
    accentColor: "#6366f1",
    coverImage: "/images/articles/inventory-system.png",
  },
  {
    id: "2",
    slug: "designing-scalable-rest-apis-aspnet-core",
    title: "Designing Scalable REST APIs in ASP.NET Core: Patterns I Actually Use in Production",
    excerpt:
      "Not a tutorial. A practical look at the API design patterns that have held up across multiple production systems — and the anti-patterns that created headaches.",
    content: articleContent["designing-scalable-rest-apis-aspnet-core"] as string,
    category: "Backend",
    tags: ["ASP.NET Core", "REST API", "Architecture", "C#", "EF Core"],
    publishedAt: "2024-01-20",
    readingTime: 9,
    featured: false,
    coverGradient: "from-blue-600/30 to-cyan-600/20",
    accentColor: "#3b82f6",
    coverImage: "/images/articles/restapi.png",
  },
  {
    id: "3",
    slug: "sql-server-schema-design-business-systems",
    title: "SQL Server Schema Design for Complex Business Workflows",
    excerpt:
      "How I approach database design for systems that need to model real business processes — not just CRUD tables. Lessons from 50+ table schemas across inventory, billing, and operations systems.",
    content: articleContent["sql-server-schema-design-business-systems"] as string,
    category: "Database",
    tags: ["SQL Server", "Database Design", "Schema", "EF Core", "Performance"],
    publishedAt: "2024-01-08",
    readingTime: 11,
    featured: false,
    coverGradient: "from-emerald-600/30 to-teal-600/20",
    accentColor: "#10b981",
    coverImage: "/images/articles/sqlserver.png",
  },
  {
    id: "4",
    slug: "nextjs-for-business-applications",
    title: "Why Next.js Is My Default Choice for Business Application Frontends",
    excerpt:
      "After building 70+ page admin systems and customer-facing apps with Next.js, here's why I keep reaching for it — and where I've found its limits.",
    content: articleContent["nextjs-for-business-applications"] as string,
    category: "Frontend",
    tags: ["Next.js", "React", "TypeScript", "App Router", "Frontend"],
    publishedAt: "2023-12-12",
    readingTime: 8,
    featured: false,
    coverGradient: "from-violet-600/30 to-purple-600/20",
    accentColor: "#8b5cf6",
    coverImage: "/images/articles/nextjs-logo.jpg",
  },
  {
    id: "5",
    slug: "lessons-from-building-accounting-workflows",
    title: "Lessons From Building Real Accounting Workflows in Software",
    excerpt:
      "Payables, receivables, vouchers, check disbursements — accounting systems demand exactness that most software doesn't. Here's what you learn when money is on the line.",
    content: articleContent["lessons-from-building-accounting-workflows"] as string,
    category: "Architecture",
    tags: ["Accounting", "SQL Server", "C#", "Architecture", "Domain Design"],
    publishedAt: "2023-11-28",
    readingTime: 10,
    featured: false,
    coverGradient: "from-amber-600/30 to-orange-600/20",
    accentColor: "#f59e0b",
    coverImage: "/images/articles/accounting.jpg",
  },
  {
    id: "6",
    slug: "ai-assisted-coding-github-copilot-cli",
    title: "AI-Assisted Coding With GitHub Copilot CLI: Leveraging MCP Servers and Skills for Real Productivity",
    excerpt:
      "How I use GitHub Copilot CLI — with MCP servers, custom skills, and exploration workflows — to build production systems faster without sacrificing architecture quality.",
    content: articleContent["ai-assisted-coding-github-copilot-cli"] as string,
    category: "Tooling",
    tags: ["GitHub Copilot", "AI", "MCP", "Developer Productivity", "CLI"],
    publishedAt: "2025-03-25",
    readingTime: 12,
    featured: true,
    coverGradient: "from-sky-600/30 to-indigo-600/20",
    accentColor: "#0ea5e9",
    coverImage: "/images/articles/copilot.jpeg",
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function getFeaturedArticle(): Article | undefined {
  return articles.find((a) => a.featured);
}

export function getArticlesByCategory(category: string): Article[] {
  if (category === "All") return articles;
  return articles.filter((a) => a.category === category);
}

export const articleCategories = ["All", "Architecture", "Backend", "Database", "Frontend", "Tooling"];
