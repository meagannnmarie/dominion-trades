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

function Testimonial({ className }: { className?: string }) {
  return (
    <div className={className}>
      <div className="flex items-center gap-1 text-gold">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star key={i} size={13} fill="currentColor" strokeWidth={0} />
        ))}
      </div>
      <p className="mt-3 max-w-[46ch] text-[15px] leading-relaxed text-cream/75 md:text-[17px]">
        &ldquo;{trustRow.quote}&rdquo;
      </p>
      <div className="mt-3">
        <p className="text-[13px] font-semibold text-cream/90 md:text-[13.5px]">
          &mdash; {trustRow.name}
        </p>
        <p className="mt-0.5 text-[11px] uppercase tracking-[0.18em] text-cream/40">
          {trustRow.role}
        </p>
      </div>
    </div>
  );
}

export function HeroSectionClient({ hasImage }: { hasImage: boolean }) {
  return (
    <section
      id="home"
      className="relative pt-[80px] pb-24 lg:pb-32"
    >
      {/* ── Hero image — right 55% of hero, desktop/tablet only ── */}
      {hasImage && (
        <div className="hero-bg-wrap absolute inset-y-0 right-0 -z-20 overflow-hidden hidden md:block" style={{ width: "55%" }}>
          <Image
            src="/images/Doomhero.png"
            alt="Emond, founder and lead mentor of Dominion Trades"
            fill
            priority
            quality={90}
            sizes="(min-width: 1024px) 90vw, 100vw"
            className="object-cover"
            style={{ objectPosition: "right center" }}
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

      {/* ── Top gradient (tablet only): text stays readable ── */}
      <div
        className="absolute inset-0 -z-10 pointer-events-none hidden md:block lg:hidden"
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
            className="hero-headline mt-5 font-display text-[48px] font-bold leading-[1.06] tracking-tight text-cream sm:text-[52px] lg:mt-6 lg:text-[56px] lg:leading-[1.08]"
          >
            Elevate Your Trading.
            <br />
            <span className="text-gradient-gold">Master Your Future.</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="hero-body mt-5 text-[18px] leading-[1.6] text-cream/60 lg:mt-6 lg:max-w-[52ch] lg:text-[16px] lg:leading-relaxed"
          >
            Join a professional trading community focused on education, discipline, consistency, and long-term success.
            Get live trade alerts, market insights, mentorship, and access to an exclusive community built for traders
            who want to improve.
          </motion.p>

          {/* ── Buttons: stacked on mobile, row on md+ ── */}
          <motion.div
            variants={item}
            className="hero-ctas mt-7 flex flex-col gap-3 md:flex-row md:flex-wrap md:items-center md:gap-4"
          >
            <Button
              variant="gold"
              size="lg"
              className="w-full max-w-[390px] h-[60px] md:w-auto md:h-13 md:max-w-none"
              onClick={() => window.open(site.whopUrl, "_blank")}
            >
              Join Community
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="w-full max-w-[390px] h-[60px] md:w-auto md:h-13 md:max-w-none"
              onClick={() => window.open(site.bookingUrl, "_blank", "noopener,noreferrer")}
            >
              Book Your 3-Hour Class
            </Button>
          </motion.div>

          <motion.p
            variants={item}
            className="mt-3 max-w-[390px] text-center text-[12px] leading-relaxed text-cream/55 md:max-w-sm"
          >
            <span className="font-semibold text-gold">$500 Private Trading Class</span>{" "}
            • Full payment is required to reserve your session. Payment can be sent via{" "}
            <span className="font-medium text-cream">Zelle</span> to{" "}
            <span className="font-medium text-cream">emondfranklin@gmail.com</span>. Reservations are not confirmed until payment is received. Unpaid bookings will be canceled.
          </motion.p>

          {/* ── Feature pills: single column on mobile, wrap on md+ ── */}
          <motion.div
            variants={item}
            className="hero-pills mt-6 grid grid-cols-1 gap-y-2.5 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-3 md:flex md:flex-wrap md:gap-x-6 md:gap-y-3"
          >
            {heroFeaturePills.map((pill) => (
              <span key={pill} className="flex items-center gap-2 text-[13px] text-cream/55">
                <Check size={14} className="text-emerald shrink-0" />
                {pill}
              </span>
            ))}
          </motion.div>

          {/* ── Testimonial — desktop/tablet only (md+) ── */}
          <motion.div
            variants={item}
            className="hero-testimonial hidden md:block mt-10 border-t border-line pt-6"
          >
            <Testimonial />
          </motion.div>
        </motion.div>

        {/* ── Mobile hero image — below features, mobile only ── */}
        {hasImage && (
          <motion.div
            variants={item}
            className="relative mt-8 md:hidden overflow-hidden rounded-none"
            style={{ height: "410px" }}
          >
            {/* gradient blends top of image into section bg */}
            <div
              className="absolute inset-x-0 top-0 h-16 z-10 pointer-events-none"
              style={{
                background: "linear-gradient(to bottom, #050505 0%, transparent 100%)",
              }}
            />
            <Image
              src="/images/Doomhero.png"
              alt="Emond, founder and lead mentor of Dominion Trades"
              fill
              priority
              sizes="100vw"
              className="object-cover"
              style={{ objectPosition: "center 0%" }}
            />
          </motion.div>
        )}

        {/* ── Testimonial — mobile only, below image ── */}
        <motion.div
          variants={item}
          className="md:hidden mt-6 border-t border-line pt-6 pb-8"
        >
          <Testimonial />
        </motion.div>
      </div>
    </section>
  );
}
