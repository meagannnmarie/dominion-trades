"use client";

import { motion } from "framer-motion";
import {
  Bell,
  ListChecks,
  MessageSquare,
  FileText,
  Library,
  UserCheck,
  Brain,
  HeartHandshake,
} from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { memberBenefits } from "@/lib/site-config";

const icons = {
  Bell,
  ListChecks,
  MessageSquare,
  FileText,
  Library,
  UserCheck,
  Brain,
  HeartHandshake,
};

export function MemberBenefits() {
  return (
    <section className="relative border-y border-line py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-gold">Inside The Community</p>
          <h2 className="mt-4 font-display text-[34px] font-bold tracking-tight text-cream sm:text-[40px]">
            What Members Receive
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-2 gap-5 sm:grid-cols-3 lg:grid-cols-4">
          {memberBenefits.map((b, i) => {
            const Icon = icons[b.icon as keyof typeof icons];
            return (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.55, delay: (i % 4) * 0.08, ease: "easeOut" }}
                whileHover={{ y: -5 }}
                className="glass flex flex-col items-center gap-3 rounded-xl border border-line px-5 py-8 text-center transition-colors hover:border-gold/30"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald/10 text-emerald">
                  <Icon size={18} />
                </span>
                <span className="text-[13.5px] font-medium text-cream/85">{b.title}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
