export interface Project {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  longDescription: string;
  category: string[];
  tags: string[];
  techStack: TechItem[];
  status: "production" | "completed" | "in-progress";
  featured: boolean;
  year: string;
  role: string;
  teamSize?: number;
  overview: string;
  problem: string;
  solution: string;
  architecture: ArchSection[];
  keyFeatures: Feature[];
  screenshots?: Screenshot[];
  challenges: Challenge[];
  results: Result[];
  lessons: string[];
  gradient: string;
  accentColor: string;
  icon: string;
}

export interface TechItem {
  name: string;
  category: string;
}

export interface ArchSection {
  title: string;
  description: string;
  icon: string;
}

export interface Feature {
  title: string;
  description: string;
  icon: string;
}

export interface Challenge {
  challenge: string;
  solution: string;
}

export interface Screenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface Result {
  metric: string;
  value: string;
  description: string;
}

export const projects: Project[] = [
  {
    id: "1",
    slug: "auto-parts-inventory-system",
    title: "Multi-Branch Auto Parts Inventory System",
    tagline: "End-to-end inventory intelligence for automotive distribution",
    description:
      "A full-featured multi-branch inventory management system built for an automotive parts distributor. Handles stock control across branches, purchase orders, sales fulfillment, and real-time stock visibility.",
    longDescription:
      "A comprehensive inventory management platform designed to handle the operational complexity of a multi-branch auto parts business. The system manages everything from supplier procurement and goods receiving, to inter-branch stock transfers, sales order fulfillment, and detailed audit trails — all tied together through a clean, role-based interface.",
    category: ["Full-Stack", "Business Systems", "Backend"],
    tags: ["Inventory", "Multi-Branch", "ERP", "Real-Time"],
    techStack: [
      { name: "ASP.NET Core Web API", category: "Backend" },
      { name: "Next.js 14", category: "Frontend" },
      { name: "TypeScript", category: "Frontend" },
      { name: "SQL Server", category: "Database" },
      { name: "Tailwind CSS", category: "Frontend" },
      { name: "SignalR", category: "Backend" },
      { name: "Azure", category: "Cloud" },
      { name: "Entity Framework Core", category: "Backend" },
      { name: "JWT Auth", category: "Security" },
    ],
    status: "production",
    featured: true,
    year: "2023–2024",
    role: "Sole Developer",
    teamSize: 1,
    overview:
      "The system serves as the operational backbone of a multi-branch auto parts distribution business. It replaced a fragmented spreadsheet-and-verbal-communication workflow with a centralized platform that gives managers, warehouse staff, and sales reps a single source of truth for inventory across all branches.",
    problem:
      "The client operated three branches with no shared inventory visibility. Stock discrepancies were common, inter-branch transfer requests were handled via phone calls and manual notes, and purchase orders were tracked in disconnected Excel sheets. Stockouts and overstock scenarios were routine, and end-of-month reconciliation was a multi-day manual process.",
    solution:
      "Built a centralized web application with branch-level data isolation, role-based access, and real-time stock updates using SignalR. Each branch operates its own stock view, but management has a global dashboard showing consolidated inventory health, pending transfers, and reorder alerts. The purchase order module automates supplier communication and goods receiving workflows.",
    architecture: [
      {
        title: "RESTful API Layer",
        description:
          "ASP.NET Core Web API with 270+ endpoints organized into domain-driven controllers. Each business process (purchasing, receiving, transfers, sales) is a separate module with clean service-layer abstractions.",
        icon: "Server",
      },
      {
        title: "Real-Time Stock Events",
        description:
          "SignalR hubs push live stock change notifications to connected clients. When a branch completes a goods receiving entry, relevant dashboards update instantly without page refresh.",
        icon: "Zap",
      },
      {
        title: "Multi-Branch Data Model",
        description:
          "SQL Server schema designed with branch isolation baked in. Stock levels, transactions, and audit logs are all scoped to branches, while product master data is shared. 50+ tables covering products, suppliers, stock, orders, and workflows.",
        icon: "Database",
      },
      {
        title: "Next.js Frontend",
        description:
          "Server-side rendered pages for data-heavy views, client components for interactive grids and forms. Custom data table components support sorting, filtering, pagination, and bulk operations across 70+ application pages.",
        icon: "Layout",
      },
      {
        title: "Azure Deployment",
        description:
          "Deployed to Azure App Service with SQL Server on Azure SQL Database. CI/CD pipeline through GitHub Actions. Staging and production environments with separate configurations.",
        icon: "Cloud",
      },
    ],
    keyFeatures: [
      {
        title: "Branch Stock Management",
        description:
          "Each branch manages its own stock ledger with full transaction history, quantity adjustments, and audit trails. Managers can drill into any product's movement history.",
        icon: "Package",
      },
      {
        title: "Purchase Order Workflow",
        description:
          "Full PO lifecycle from requisition to delivery: create POs, send to suppliers, receive goods, auto-update stock levels, and generate receiving reports.",
        icon: "ShoppingCart",
      },
      {
        title: "Inter-Branch Transfer System",
        description:
          "Formal transfer request and approval workflow between branches. Includes quantity validation, transit state tracking, and automatic stock adjustment on both ends.",
        icon: "ArrowLeftRight",
      },
      {
        title: "Sales Order Fulfillment",
        description:
          "Sales orders linked to customer records, with stock reservation at order creation and automatic fulfillment tracking through delivery.",
        icon: "ClipboardList",
      },
      {
        title: "Reorder Intelligence",
        description:
          "Configurable reorder point and reorder quantity per product per branch. System generates reorder alerts and can pre-populate POs for fast restocking.",
        icon: "Bell",
      },
      {
        title: "Role-Based Access Control",
        description:
          "Granular permission system: branch managers, warehouse staff, sales reps, and system admins each see and interact with only what they need.",
        icon: "Shield",
      },
    ],
    challenges: [
      {
        challenge:
          "Designing a data model that supports branch isolation without duplicating shared master data (products, suppliers, categories) across branches.",
        solution:
          "Used a shared product catalog with branch-specific stock tables. Foreign key relationships ensure referential integrity while branch ID scoping enforces data isolation at the query level.",
      },
      {
        challenge:
          "Handling concurrent stock modifications from multiple users in the same branch without race conditions or phantom stock reads.",
        solution:
          "Implemented optimistic concurrency with ETag-based conflict detection on stock update endpoints. Conflicting writes surface as actionable errors in the UI rather than silently overwriting.",
      },
      {
        challenge:
          "Building a 70+ page frontend without the UI becoming inconsistent or unmaintainable.",
        solution:
          "Created a strict component library of reusable data tables, form fields, modals, and status badges. All pages compose from the same primitives, keeping visual consistency and reducing bugs from copy-paste.",
      },
    ],
    results: [
      {
        metric: "API Endpoints",
        value: "270+",
        description: "Covering all business operations across modules",
      },
      {
        metric: "Application Pages",
        value: "70+",
        description: "Full-featured pages for every workflow",
      },
      {
        metric: "Database Tables",
        value: "50+",
        description: "Normalized schema for complex inventory logic",
      },
      {
        metric: "Deployment",
        value: "Live",
        description: "Running in production on Azure",
      },
    ],
    lessons: [
      "Domain-driven design pays off at scale — separating purchasing, transfers, and sales into distinct modules made the codebase navigable even as it grew to 270+ endpoints.",
      "Real-time features (SignalR) add significant perceived quality to inventory systems where users care deeply about data freshness.",
      "Building a proper component library early in the project saved enormous time and maintained visual consistency across 70+ pages.",
      "Optimistic concurrency is essential for multi-user inventory systems — stock conflicts need to surface clearly, not silently corrupt data.",
    ],
    screenshots: [
      { src: "/images/projects/auto-parts/dashboardpage.png", alt: "Dashboard", caption: "Main dashboard with real-time stock overview and branch-level KPIs" },
      { src: "/images/projects/auto-parts/newPOpage.png", alt: "New Purchase Order", caption: "Purchase Order creation with supplier selection and line item entry" },
      { src: "/images/projects/auto-parts/newsalepage.png", alt: "New Sale", caption: "Sales order creation with product search and stock availability checks" },
      { src: "/images/projects/auto-parts/stockledgerpage.png", alt: "Stock Ledger", caption: "Branch stock ledger showing real-time quantities and movement history" },
      { src: "/images/projects/auto-parts/salereportpage.png", alt: "Sales Report", caption: "Sales reporting with date range filters and aggregated metrics" },
      { src: "/images/projects/auto-parts/generalledgerpage.png", alt: "General Ledger", caption: "General ledger entries with journal tracking and account balances" },
      { src: "/images/projects/auto-parts/abcanalysispage.png", alt: "ABC Analysis", caption: "ABC inventory analysis for data-driven stock management decisions" },
    ],
    gradient: "from-indigo-500/20 via-violet-500/10 to-transparent",
    accentColor: "#6366f1",
    icon: "Package",
  },
  {
    id: "2",
    slug: "garbage-collection-system",
    title: "Garbage Collection Management System",
    tagline: "Digitizing municipal waste management operations",
    description:
      "A digital operations platform for a garbage collection service. Manages route scheduling, truck assignments, collection records, billing, and reporting — replacing a fully manual paper-based process.",
    longDescription:
      "A purpose-built operations management system for a garbage collection company. The platform handles the complete workflow from route definition and truck scheduling to collection verification, customer billing, and monthly operations reporting. It transformed a paper-heavy manual process into a trackable digital operation.",
    category: ["Full-Stack", "Business Systems", "Backend"],
    tags: ["Operations", "Scheduling", "Billing", "Municipal"],
    techStack: [
      { name: "ASP.NET Core Web API", category: "Backend" },
      { name: "Next.js", category: "Frontend" },
      { name: "TypeScript", category: "Frontend" },
      { name: "SQL Server", category: "Database" },
      { name: "Tailwind CSS", category: "Frontend" },
      { name: "Entity Framework Core", category: "Backend" },
      { name: "JWT Auth", category: "Security" },
    ],
    status: "production",
    featured: true,
    year: "2023",
    role: "Sole Developer",
    teamSize: 1,
    overview:
      "A web-based platform that manages the full lifecycle of a garbage collection business: defining service areas and routes, scheduling truck assignments, recording collections, managing customer subscriptions, and generating billing statements.",
    problem:
      "The company operated with handwritten route sheets, verbal driver briefings, and manual invoice production. There was no way to verify whether collections were completed, no audit trail, and billing errors were common. Management had no visibility into operational performance.",
    solution:
      "Designed and built a web application that digitizes every step of the operation. Route managers build routes and assign trucks digitally. Drivers log collection completions. Billing is auto-generated based on subscription records and collection data. Reports are generated on demand.",
    architecture: [
      {
        title: "Route & Schedule Engine",
        description:
          "Core scheduling module that manages route definitions, service area assignments, and truck-driver allocation. Supports recurring schedules and ad-hoc collection requests.",
        icon: "Map",
      },
      {
        title: "Operations API",
        description:
          "ASP.NET Core Web API powering all business workflows with clean RESTful endpoints, request validation, and structured error responses.",
        icon: "Server",
      },
      {
        title: "Billing & Invoicing",
        description:
          "Automated billing based on subscription plans and completed service records. Generates itemized invoices and tracks payment status per customer.",
        icon: "FileText",
      },
      {
        title: "Reporting Module",
        description:
          "Operational dashboards showing collection completion rates, truck utilization, revenue summaries, and overdue accounts.",
        icon: "BarChart2",
      },
    ],
    keyFeatures: [
      {
        title: "Route Management",
        description:
          "Define collection zones, map service areas, and organize routes with assigned trucks and drivers.",
        icon: "Map",
      },
      {
        title: "Truck & Driver Scheduling",
        description:
          "Assign trucks and drivers to routes with conflict detection for double-bookings and maintenance blackouts.",
        icon: "Truck",
      },
      {
        title: "Collection Recording",
        description:
          "Log completed collections with timestamps, notes, and exception flags for missed or partial pickups.",
        icon: "CheckSquare",
      },
      {
        title: "Customer Management",
        description:
          "Customer records with service addresses, subscription plans, billing history, and contact information.",
        icon: "Users",
      },
      {
        title: "Automated Billing",
        description:
          "Generate invoices based on service records. Track payment status, send reminders, and mark accounts as paid.",
        icon: "CreditCard",
      },
      {
        title: "Operations Dashboard",
        description:
          "Management view showing daily schedule status, completion rates, and flagged issues requiring attention.",
        icon: "LayoutDashboard",
      },
    ],
    challenges: [
      {
        challenge:
          "Translating informal, verbal scheduling processes into a structured digital workflow without creating friction for non-technical staff.",
        solution:
          "Conducted workflow interviews to understand the real process before modeling data. Kept the UI simple and form-driven, with smart defaults that reduce data entry burden.",
      },
      {
        challenge:
          "Handling billing edge cases: partial months, service suspensions, and rate changes mid-cycle.",
        solution:
          "Designed a flexible billing model with proration logic, billing adjustment records, and a manual override system for edge cases that don't fit standard rules.",
      },
    ],
    results: [
      {
        metric: "Process Automation",
        value: "100%",
        description: "Fully digital billing and scheduling",
      },
      {
        metric: "Error Reduction",
        value: "Significant",
        description: "Billing errors eliminated through automation",
      },
      {
        metric: "Visibility",
        value: "Real-Time",
        description: "Operational dashboard replaces guesswork",
      },
      {
        metric: "Status",
        value: "Live",
        description: "In production use",
      },
    ],
    lessons: [
      "Understanding the domain before modeling data is non-negotiable. The billing edge cases would have broken a naive data model.",
      "Non-technical users benefit enormously from smart defaults and guided forms. Reducing clicks increases adoption.",
      "Simple reporting surfaces create immediate, visible value for business owners who previously had no operational data.",
    ],
    screenshots: [
      { src: "/images/projects/garbage-collection/operationsDB.png", alt: "Operations Dashboard", caption: "Operations dashboard showing daily schedule status and collection completion rates" },
      { src: "/images/projects/garbage-collection/revenueDB.png", alt: "Revenue Dashboard", caption: "Revenue dashboard with billing summaries and payment tracking" },
      { src: "/images/projects/garbage-collection/APDashboard.png", alt: "Accounts Payable Dashboard", caption: "Accounts payable dashboard for managing expenses and payables" },
      { src: "/images/projects/garbage-collection/CDB.png", alt: "Collection Dashboard", caption: "Collection dashboard for monitoring pickup activity across routes" },
      { src: "/images/projects/garbage-collection/tripoverview.png", alt: "Trip Overview", caption: "Trip overview showing route assignments and driver schedules" },
      { src: "/images/projects/garbage-collection/CVRegister.png", alt: "Collection Vehicle Register", caption: "Collection vehicle register for truck management and maintenance tracking" },
      { src: "/images/projects/garbage-collection/driverpayrollreport.png", alt: "Driver Payroll Report", caption: "Driver payroll report with earnings breakdown and trip-based compensation" },
    ],
    gradient: "from-emerald-500/20 via-teal-500/10 to-transparent",
    accentColor: "#10b981",
    icon: "Truck",
  },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects.filter((p) => p.featured);
}

export function getProjectsByCategory(category: string): Project[] {
  if (category === "All") return projects;
  return projects.filter((p) => p.category.includes(category));
}
