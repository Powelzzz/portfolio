import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

export const metadata: Metadata = {
  title: {
    template: "%s | Lawrence Paul Abayata",
    default: "Lawrence Paul Abayata — Software Engineer",
  },
  description:
    "Full-stack software engineer specializing in production business systems. ASP.NET Core, Next.js, SQL Server, Azure.",
  keywords: [
    "software engineer",
    "full-stack developer",
    "ASP.NET Core",
    "Next.js",
    "TypeScript",
    "SQL Server",
    "Azure",
    "C#",
    "React",
  ],
  authors: [{ name: "Lawrence Paul Abayata" }],
  creator: "Lawrence Paul Abayata",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://lawrenceabayata.dev",
    siteName: "Lawrence Paul Abayata",
    title: "Lawrence Paul Abayata — Software Engineer",
    description: "Full-stack software engineer building production business systems.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Lawrence Paul Abayata — Software Engineer",
    description: "Full-stack software engineer building production business systems.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className="bg-[#0a0a0f] text-slate-100 antialiased">
        <Navbar />
        <main className="relative z-10">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
