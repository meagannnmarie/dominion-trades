"use client";

import { motion } from "framer-motion";
import { Users, Crown, BookOpen, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { paths, site } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const icons = { Users, Crown, BookOpen };

export function Paths() {
  return (
    <section id="paths" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-gold">Get Started</p>
          <h2 className="mt-4 font-display text-[34px] font-bold tracking-tight text-cream sm:text-[40px]">
            Choose Your Path
          </h2>
          <p className="mt-4 text-[15px] text-cream/55">
            Whether you want ongoing guidance or direct mentorship, there&apos;s a path built for where you are.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-7 lg:grid-cols-3">
          {paths.map((p, i) => {
            const Icon = icons[p.icon as keyof typeof icons];
            const isFeatured = p.featured;
            return (
              <Reveal key={p.id} delay={i * 0.12}>
                <motion.div
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.35, ease: "easeOut" }}
                  className={cn(
                    "relative flex h-full flex-col rounded-2xl p-8",
                    isFeatured
                      ? "glass-strong glow-gold border border-gold/30 lg:-mt-4 lg:mb-4 lg:py-10"
                      : "glass border border-line"
                  )}
                >
                  {isFeatured && (
                    <span className="absolute -top-3 left-8 rounded-full bg-gradient-to-r from-gold-soft to-gold px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#1a1400]">
                      Most Popular
                    </span>
                  )}

                  <span
                    className={cn(
                      "flex h-12 w-12 items-center justify-center rounded-full",
                      p.accent === "emerald" && "bg-emerald/10 text-emerald",
                      p.accent === "gold" && "bg-gold/10 text-gold",
                      p.accent === "slate" && "bg-white/5 text-cream/50"
                    )}
                  >
                    <Icon size={20} />
                  </span>

                  <h3
                    className={cn(
                      "mt-6 font-display text-xl font-bold",
                      p.accent === "emerald" && "text-emerald",
                      p.accent === "gold" && "text-gold",
                      p.accent === "slate" && "text-cream/70"
                    )}
                  >
                    {p.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] text-cream/50">{p.subtitle}</p>

                  <ul className="mt-7 flex-1 space-y-3.5">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-center gap-2.5 text-[13.5px] text-cream/75">
                        <Check size={14} className="shrink-0 text-emerald" />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <Button
                    variant={p.accent === "emerald" ? "emerald" : p.accent === "gold" ? "gold" : "outline"}
                    size="lg"
                    disabled={p.ctaHref === "disabled"}
                    className="mt-8 w-full"
                    onClick={() => {
                      if (p.ctaHref === "whop") window.open(site.whopUrl, "_blank");
                      if (p.ctaHref === "booking") window.open(site.bookingUrl, "_blank", "noopener,noreferrer");
                    }}
                  >
                    {p.cta}
                  </Button>

                  {p.ctaHref === "booking" && (
                    <div className="mt-5 space-y-2.5 text-center text-[11.5px] leading-relaxed text-cream/60">
                      <p>
                        <span className="font-bold text-gold">Booking Policy:</span>{" "}
                        Full payment is required to reserve your 3-hour private trading session. Your reservation is not confirmed until payment has been received.
                      </p>
                      <p>
                        Payment can be sent via Zelle to{" "}
                        <span className="font-bold text-cream/80">emondfranklin@gmail.com</span>.
                      </p>
                      <p>
                        Please include your full name and &ldquo;3-Hour Private Trading Class&rdquo; in the payment memo.
                      </p>
                      <p>
                        Any booking without completed payment will be canceled, and the reserved time will be made available to other members.
                      </p>
                    </div>
                  )}
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
