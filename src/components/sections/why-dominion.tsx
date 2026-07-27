"use client";

import { motion } from "framer-motion";
import { ShieldCheck, Target, Users, TrendingUp, LineChart } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { whyDominion } from "@/lib/site-config";

const icons = { ShieldCheck, Target, Users, TrendingUp, LineChart };

export function WhyDominion() {
  return (
    <section className="relative border-y border-line py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-gold">Why Dominion</p>
          <h2 className="mt-4 font-display text-[34px] font-bold tracking-tight text-cream sm:text-[40px]">
            Why Traders Choose Dominion
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-2 gap-5 md:grid-cols-3 lg:grid-cols-5">
          {whyDominion.map((f, i) => {
            const Icon = icons[f.icon as keyof typeof icons];
            return (
              <Reveal key={f.title} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -5, borderColor: "rgba(212,175,55,0.35)" }}
                  className="glass flex h-full flex-col items-start rounded-xl border border-line p-6 transition-colors"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/10 text-gold">
                    <Icon size={18} />
                  </span>
                  <h3 className="mt-5 text-[14.5px] font-semibold text-cream">{f.title}</h3>
                  <p className="mt-2 text-[12.5px] leading-relaxed text-cream/50">{f.desc}</p>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
