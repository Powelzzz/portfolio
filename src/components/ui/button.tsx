"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import { forwardRef } from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "outline";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  asChild?: boolean;
}

const variants = {
  primary:
    "bg-indigo-600 hover:bg-indigo-500 text-white shadow-glow-sm hover:shadow-glow-md border border-indigo-500/30",
  secondary:
    "bg-white/[0.06] hover:bg-white/[0.1] text-white border border-white/[0.1] hover:border-white/20",
  ghost: "text-slate-300 hover:text-white hover:bg-white/[0.05]",
  outline:
    "border border-indigo-500/40 text-indigo-300 hover:border-indigo-400 hover:text-indigo-200 hover:bg-indigo-500/10",
};

const sizes = {
  sm: "px-4 py-2 text-sm",
  md: "px-5 py-2.5 text-sm",
  lg: "px-7 py-3.5 text-base",
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = "primary", size = "md", className, children, ...props }, ref) => {
    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 cursor-pointer",
          variants[variant],
          sizes[size],
          className
        )}
        {...(props as any)}
      >
        {children}
      </motion.button>
    );
  }
);

Button.displayName = "Button";
