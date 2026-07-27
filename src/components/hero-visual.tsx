"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export function HeroVisual({ hasImage }: { hasImage: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.9, ease: "easeOut", delay: 0.2 }}
      className="relative mx-auto aspect-[4/5] w-full max-w-[520px] lg:mx-0"
    >
      {/* Ambient glow behind subject */}
      <div className="absolute inset-0 -z-10 rounded-[2.5rem] bg-gradient-to-tr from-gold/10 via-transparent to-emerald/5 blur-2xl" />

      <div className="relative h-full w-full overflow-hidden rounded-[2rem] border border-line-strong bg-gradient-to-b from-charcoal to-matte-black">
        {hasImage ? (
          <Image
            src="/images/hero.png"
            alt="Sonny, founder of Dominion Trades, professional trader"
            fill
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 520px"
            className="object-cover object-[center_top]"
          />
        ) : (
          <PlaceholderOfficeScene />
        )}

        {/* bottom vignette for depth */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-matte-black/60 via-transparent to-transparent" />
      </div>
    </motion.div>
  );
}

function PlaceholderOfficeScene() {
  return (
    <div className="relative flex h-full w-full items-end justify-center bg-[radial-gradient(circle_at_50%_20%,rgba(212,175,55,0.14),transparent_55%)]">
      <div className="absolute inset-6 grid grid-cols-3 gap-3 opacity-25">
        {Array.from({ length: 6 }).map((_, i) => (
          <div
            key={i}
            className="rounded-md border border-gold/20 bg-gradient-to-b from-charcoal-2 to-transparent"
            style={{ height: 70 + (i % 3) * 20 }}
          />
        ))}
      </div>
      <svg
        viewBox="0 0 200 320"
        className="relative h-[88%] w-auto opacity-90"
        fill="none"
      >
        <ellipse cx="100" cy="60" rx="34" ry="38" fill="#1c1c1c" stroke="#d4af37" strokeOpacity="0.35" />
        <path
          d="M40 320 C40 220 60 170 100 170 C140 170 160 220 160 320 Z"
          fill="#141414"
          stroke="#d4af37"
          strokeOpacity="0.35"
        />
      </svg>
      <div className="absolute bottom-4 left-1/2 w-[85%] -translate-x-1/2 rounded-lg border border-dashed border-gold/30 bg-matte-black/70 px-3 py-2 text-center">
        <p className="text-[11px] leading-snug text-cream/50">
          Drop <span className="text-gold/80">hero.png</span> into{" "}
          <span className="text-gold/80">/public/images</span>
        </p>
      </div>
    </div>
  );
}
