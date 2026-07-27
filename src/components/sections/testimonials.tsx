"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { site } from "@/lib/site-config";

const testimonialData = [
  {
    quote:
      "Before Dominion I was constantly blowing accounts and chasing trades. Emond completely changed how I approach the market. I finally understand risk management and now trade with confidence instead of emotion.",
    name: "Michael R.",
    role: "Dominion Member",
  },
  {
    quote:
      "I never thought trading could become something that gave me freedom. Today I work from home, spend more time with my family, and finally have control over my schedule. Joining Dominion was one of the best investments I've made.",
    name: "Sarah M.",
    role: "Dominion Member",
  },
  {
    quote:
      "Live sessions are where everything clicked. Watching the market in real time and having every setup explained helped me become consistently profitable. The mentorship alone is worth it.",
    name: "James T.",
    role: "Dominion Member",
  },
];

export function Testimonials() {
  return (
    <section className="relative py-28">
      <div
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse at 50% 40%, rgba(212,175,55,0.06) 0%, transparent 65%)",
        }}
      />

      <div className="mx-auto max-w-7xl px-6 lg:px-10">

        {/* ── Header ── */}
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-gold">
            Results
          </p>
          <h2 className="mt-4 font-display text-[34px] font-bold tracking-tight text-cream sm:text-[40px]">
            What Members Are Saying
          </h2>
          <p className="mt-5 text-[15.5px] leading-relaxed text-cream/55">
            Real traders. Real progress. Real stories from members who have transformed not only
            their trading, but their confidence, discipline, and financial freedom through Dominion
            Trades.
          </p>
        </Reveal>

        {/* ── Testimonial cards ── */}
        <div className="mt-16 grid gap-7 lg:grid-cols-3">
          {testimonialData.map((t, i) => (
            <Reveal key={i} delay={i * 0.12}>
              <motion.div
                whileHover={{ y: -8 }}
                transition={{ duration: 0.32, ease: "easeOut" }}
                className="glass-strong flex h-full flex-col rounded-2xl border border-gold/20 p-8"
                style={{
                  boxShadow:
                    "0 0 0 1px rgba(212,175,55,0.08), 0 8px 40px -12px rgba(0,0,0,0.55)",
                }}
              >
                {/* Gold quote icon */}
                <Quote size={28} className="mb-5 shrink-0 text-gold" />

                {/* Star rating */}
                <div className="mb-5 flex gap-1">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star
                      key={s}
                      size={13}
                      className="text-gold"
                      fill="currentColor"
                      strokeWidth={0}
                    />
                  ))}
                </div>

                {/* Quote body */}
                <p className="flex-1 text-[15.5px] leading-[1.75] text-cream/80">
                  &ldquo;{t.quote}&rdquo;
                </p>

                {/* Attribution */}
                <div className="mt-8 border-t border-line pt-5">
                  <p className="text-[14px] font-semibold text-cream">{t.name}</p>
                  <p className="mt-0.5 text-[11.5px] uppercase tracking-[0.15em] text-gold/65">
                    {t.role}
                  </p>
                </div>
              </motion.div>
            </Reveal>
          ))}
        </div>

        {/* ── Highlight strip ── */}
        <Reveal delay={0.2}>
          <div
            className="mt-20 rounded-2xl border border-gold/20 px-8 py-14 text-center lg:px-16"
            style={{
              background: "rgba(17,17,17,0.80)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              boxShadow:
                "0 0 0 1px rgba(212,175,55,0.14), 0 24px 70px -20px rgba(212,175,55,0.15)",
            }}
          >
            <h3 className="font-display text-[28px] font-bold tracking-tight text-cream sm:text-[34px]">
              Changing Lives Through Trading
            </h3>
            <p className="mx-auto mt-5 max-w-[62ch] text-[15.5px] leading-relaxed text-cream/60">
              More than 300 traders have been personally mentored through Dominion Trades. From
              beginners taking their first trade to experienced traders refining their edge, our
              mission has always been the same: help people build confidence, consistency, and the
              freedom that disciplined trading can create.
            </p>
          </div>
        </Reveal>

        {/* ── CTA ── */}
        <Reveal delay={0.3}>
          <div className="mt-16 text-center">
            <p className="font-display text-[22px] font-bold tracking-tight text-cream sm:text-[26px]">
              Ready to Become the Next Success Story?
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Button
                variant="gold"
                size="lg"
                onClick={() => window.open(site.whopUrl, "_blank")}
              >
                Join Dominion Today
              </Button>
              <Button
                variant="outline"
                size="lg"
                onClick={() =>
                  window.open(site.bookingUrl, "_blank", "noopener,noreferrer")
                }
              >
                Book a 3-Hour Private Class
              </Button>
            </div>
          </div>
        </Reveal>

      </div>
    </section>
  );
}
