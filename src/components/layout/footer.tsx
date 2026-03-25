import Link from "next/link";
import { Github, Linkedin, Mail, Code2, ArrowUpRight } from "lucide-react";

const socialLinks = [
  { icon: Github, label: "GitHub", href: "https://github.com/Powelzzz" },
  { icon: Linkedin, label: "LinkedIn", href: "https://www.linkedin.com/in/lawrence-paul-abayata/" },
  { icon: Mail, label: "Email", href: "mailto:royalpowel@gmail.com" },
];

const quickLinks = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Articles", href: "/articles" },
  { label: "Contact", href: "/#contact" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-white/[0.06] bg-[#0a0a0f]">
      {/* Subtle top glow */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2.5 w-fit group">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-glow-sm">
                <Code2 size={18} className="text-white" />
              </div>
              <span className="font-bold text-white text-base">Lawrence Abayata</span>
            </Link>
            <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
              Full-stack software engineer specializing in real-world business systems. ASP.NET Core,
              Next.js, SQL Server, Azure.
            </p>
            {/* Socials */}
            <div className="flex items-center gap-3 pt-2">
              {socialLinks.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/[0.07] flex items-center justify-center text-slate-400 hover:text-white hover:border-indigo-500/40 hover:bg-indigo-500/10 transition-all duration-200"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-5">Navigation</h3>
            <ul className="space-y-3">
              {quickLinks.map(({ label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-slate-500 hover:text-slate-200 text-sm transition-colors duration-200 flex items-center gap-1.5 group"
                  >
                    {label}
                    <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-white font-semibold text-sm mb-5">Get In Touch</h3>
            <div className="space-y-3">
              <a
                href="mailto:royalpowel@gmail.com"
                className="flex items-center gap-2 text-slate-500 hover:text-slate-200 text-sm transition-colors group"
              >
                <Mail size={14} className="text-indigo-400" />
                royalpowel@gmail.com
              </a>
              <p className="text-slate-600 text-xs leading-relaxed pt-2">
                Open to freelance projects, full-time roles, and interesting engineering challenges.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-12 pt-8 border-t border-white/[0.05] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-slate-600 text-xs">
            © {new Date().getFullYear()} Lawrence Paul Abayata. All rights reserved.
          </p>
          <p className="text-slate-700 text-xs">
            Built with Next.js · TypeScript · Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
