"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Reveal } from "@/components/ui/reveal";
import { meetEmond } from "@/lib/site-config";

export function MeetEmondClient({ hasImage }: { hasImage: boolean }) {
  return (
    <section id="results" className="relative py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid items-center gap-14 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal y={30}>
            <div className="relative mx-auto aspect-[3/4] w-full max-w-[420px] overflow-hidden rounded-2xl border border-line-strong bg-gradient-to-b from-charcoal to-matte-black">
              {hasImage ? (
                <Image
                  src="/images/meetmepic.png"
                  alt="Emond, founder and lead mentor of Dominion Trades"
                  fill
                  className="object-cover"
                  style={{ objectPosition: 'center center' }}
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-end bg-[radial-gradient(circle_at_50%_25%,rgba(212,175,55,0.12),transparent_55%)] pb-6">
                  <svg viewBox="0 0 200 320" className="h-[80%] w-auto opacity-90" fill="none">
                    <ellipse cx="100" cy="60" rx="32" ry="36" fill="#1c1c1c" stroke="#d4af37" strokeOpacity="0.35" />
                    <path
                      d="M42 320 C42 224 62 176 100 176 C138 176 158 224 158 320 Z"
                      fill="#141414"
                      stroke="#d4af37"
                      strokeOpacity="0.35"
                    />
                  </svg>
                  <div className="mx-6 mt-4 rounded-lg border border-dashed border-gold/30 bg-matte-black/70 px-3 py-2 text-center">
                    <p className="text-[11px] leading-snug text-cream/50">
                      Drop <span className="text-gold/80">emond-portrait.png</span> into{" "}
                      <span className="text-gold/80">/public/images</span>
                    </p>
                  </div>
                </div>
              )}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-matte-black/60 via-transparent to-transparent" />
            </div>
          </Reveal>

          <div>
            <Reveal>
              <p className="text-[12px] font-semibold uppercase tracking-[0.2em] text-gold">{meetEmond.eyebrow}</p>
              <h2 className="mt-4 font-display text-[34px] font-bold leading-[1.1] tracking-tight text-cream sm:text-[42px]">
                {meetEmond.headlineLines.map((line, i) => (
                  <span key={i} className="block">
                    {line}
                  </span>
                ))}
              </h2>
            </Reveal>

            <div className="mt-6 space-y-4">
              {meetEmond.bio.map((p, i) => (
                <Reveal key={i} delay={0.1 + i * 0.1}>
                  <p className="text-[15px] leading-relaxed text-cream/60">{p}</p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.4}>
              <div className="mt-10 grid grid-cols-3 gap-4 border-t border-line pt-8">
                {meetEmond.stats.map((s, i) => (
                  <motion.div
                    key={s.label}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: i * 0.1 }}
                    className="glass rounded-xl border border-line px-4 py-5 text-center"
                  >
                    <div className="font-display text-4xl font-bold text-gold">{s.value}</div>
                    <div className="mt-1.5 text-[11px] uppercase tracking-wide text-cream/45">{s.label}</div>
                  </motion.div>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
