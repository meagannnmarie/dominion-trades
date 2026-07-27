"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function FloatingCard({
  icon: Icon,
  label,
  value,
  tone = "neutral",
  className,
  delay = 0,
  floatClass = "animate-float-slow",
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  tone?: "neutral" | "emerald" | "gold";
  className?: string;
  delay?: number;
  floatClass?: string;
}) {
  const toneColor =
    tone === "emerald" ? "text-emerald" : tone === "gold" ? "text-gold" : "text-cream/70";

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
      className={cn(
        "glass-strong pointer-events-none select-none rounded-2xl px-4 py-3 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.7)]",
        floatClass,
        className
      )}
    >
      <div className="flex items-center gap-2.5">
        <span className={cn("flex h-7 w-7 items-center justify-center rounded-full bg-white/5", toneColor)}>
          <Icon size={14} />
        </span>
        <div className="leading-tight">
          <div className="text-[10px] uppercase tracking-wider text-cream/40">{label}</div>
          <div className={cn("text-[13px] font-semibold", toneColor === "text-cream/70" ? "text-cream" : toneColor)}>
            {value}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
