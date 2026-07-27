"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { Check, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CandlestickBackground } from "@/components/candlestick-bg";
import { heroFeaturePills, site, trustRow } from "@/lib/site-config";

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] },
  },
};

export function HeroSectionClient({ hasImage }: { hasImage: boolean }) {
  return (
    <section
      id="home"
      className="relative min-h-screen pt-[80px] pb-24 lg:pt-[80px] lg:pb-32"
    >
      {/* ── Hero background image — full section, cinematic ── */}
      {hasImage && (
        <div className="absolute inset-0 -z-20 overflow-hidden">
          <Image
            src="/images/newhero.png"
            alt="Emond Franklin in a professional trading office"
            fill
            priority
            sizes="100vw"
            className="object-cover"
            style={{
              /* right bottom: anchors to the right edge and shows maximum
                 bottom of the image — moves Emond as low as the crop allows.
                 translateX shifts him 25px farther right; the 25px gap on the
                 left falls inside the solid-black band of the existing gradient
                 and the right overflow is clipped by overflow-hidden above. */
              objectPosition: 'right bottom',
              transform: 'translateX(25px) translateY(60px)',
            }}
          />
        </div>
      )}

      {/* ── Left gradient (desktop): fades out before reaching Emond ── */}
      <div
        className="absolute inset-y-0 left-0 w-full -z-10 pointer-events-none hidden lg:block"
        style={{
          background:
            "linear-gradient(to right, #050505 28%, rgba(5,5,5,0.88) 40%, rgba(5,5,5,0.3) 54%, transparent 66%)",
        }}
      />

      {/* ── Top gradient (mobile): black → transparent, so text stays readable ── */}
      <div
        className="absolute inset-0 -z-10 pointer-events-none lg:hidden"
        style={{
          background:
            "linear-gradient(to bottom, #050505 18%, rgba(5,5,5,0.88) 38%, rgba(5,5,5,0.45) 65%, transparent 100%)",
        }}
      />

      {/* ── Candlestick texture ── */}
      <CandlestickBackground
        className="pointer-events-none absolute inset-x-0 top-1/3 h-[280px] -z-10"
        opacity={0.04}
      />

      {/* ── Left-side content ── */}
      <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="max-w-[600px]"
        >
          <motion.div variants={item}>
            <Badge>Learn &middot; Trade &middot; Grow</Badge>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-6 font-display text-[40px] font-bold leading-[1.08] tracking-tight text-cream sm:text-[52px] lg:text-[56px]"
          >
            Elevate Your Trading.
            <br />
            <span className="text-gradient-gold">Master Your Future.</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-[52ch] text-[16px] leading-relaxed text-cream/60"
          >
            Join a professional trading community focused on education, discipline, consistency, and long-term success.
            Get live trade alerts, market insights, mentorship, and access to an exclusive community built for traders
            who want to improve.
          </motion.p>

          <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-4">
            <Button
              variant="gold"
              size="lg"
              onClick={() => window.open(site.whopUrl, "_blank")}
            >
              Join Community
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => window.open(site.bookingUrl, "_blank", "noopener,noreferrer")}
            >
              Book Your 3-Hour Class
            </Button>
          </motion.div>

          <motion.div variants={item} className="mt-8 flex flex-wrap gap-x-6 gap-y-3">
            {heroFeaturePills.map((pill) => (
              <span key={pill} className="flex items-center gap-2 text-[13px] text-cream/55">
                <Check size={14} className="text-emerald" />
                {pill}
              </span>
            ))}
          </motion.div>

          <motion.div
            variants={item}
            className="mt-10 border-t border-line pt-6"
          >
            <div className="flex items-center gap-1 text-gold">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={13} fill="currentColor" strokeWidth={0} />
              ))}
            </div>
            <p className="mt-3 max-w-[46ch] text-[17px] leading-relaxed text-cream/75">
              &ldquo;{trustRow.quote}&rdquo;
            </p>
            <div className="mt-3">
              <p className="text-[13.5px] font-semibold text-cream/90">&mdash; {trustRow.name}</p>
              <p className="mt-0.5 text-[11px] uppercase tracking-[0.18em] text-cream/40">{trustRow.role}</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
