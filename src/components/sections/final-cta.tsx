"use client";

import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { CandlestickBackground } from "@/components/candlestick-bg";
import { site } from "@/lib/site-config";

export function FinalCTA() {
  return (
    <section className="relative overflow-hidden py-32">
      <div className="absolute inset-0 -z-20 bg-[radial-gradient(ellipse_at_center,rgba(212,175,55,0.14),transparent_65%)]" />
      <CandlestickBackground
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[220px] -z-10"
        opacity={0.07}
        seed={19}
      />

      <div className="mx-auto max-w-3xl px-6 text-center lg:px-10">
        <Reveal>
          <h2 className="font-display text-[34px] font-bold leading-[1.1] tracking-tight text-cream sm:text-[46px]">
            Ready To Level Up{" "}
            <span className="text-gradient-gold">Your Trading?</span>
          </h2>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mx-auto mt-6 max-w-[54ch] text-[15.5px] leading-relaxed text-cream/60">
            Join Dominion Trades for live market guidance, community support, and personalized mentorship designed to
            help you become a more disciplined trader.
          </p>
        </Reveal>
        <Reveal delay={0.3}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Button variant="gold" size="lg" onClick={() => window.open(site.whopUrl, "_blank")}>
              Join Community
            </Button>
            <Button variant="outline" size="lg" onClick={() => window.open(site.bookingUrl, "_blank", "noopener,noreferrer")}>
              Book 3-Hour Class
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
