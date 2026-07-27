import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { nav, site } from "@/lib/site-config";

// Simple inline brand glyphs (lucide no longer ships brand icons)
function InstagramIcon() {
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
function TikTokIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M16.6 5.82s.51.5 0 0A4.28 4.28 0 0115.54 3h-3.09v12.4a2.59 2.59 0 11-2.59-2.59c.27 0 .53.04.77.12V9.83a5.83 5.83 0 00-.77-.05A5.79 5.79 0 105.7 15.44V9.9a7.42 7.42 0 004.13 1.26V7.9a4.28 4.28 0 01-.24-.03V5.82z" transform="scale(0.9) translate(1.3,1.3)" />
    </svg>
  );
}
function XIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
      <path d="M18.9 2H22l-7.6 8.68L23.3 22H16.6l-5.24-6.86L5.35 22H2.24l8.13-9.29L1.5 2h6.87l4.74 6.27L18.9 2zm-1.18 18.17h1.7L7.36 3.75H5.53l12.19 16.42z" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-line bg-charcoal/40">
      <div className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
        <div className="flex flex-col items-center gap-8 md:flex-row md:items-start md:justify-between">
          <div className="flex flex-col items-center gap-3 md:items-start">
            <a href="#home" className="flex items-center gap-2.5">
              <Image
                src="/images/logo.PNG"
                alt="Dominion Trades"
                width={38}
                height={38}
                className="h-[38px] w-auto object-contain"
              />
              <span className="flex flex-col leading-none">
                <span className="font-display text-[15px] font-semibold tracking-wide text-cream">DOMINION</span>
                <span className="text-[10px] tracking-[0.3em] text-cream/50">TRADES</span>
              </span>
            </a>
            <p className="max-w-xs text-center text-[12.5px] leading-relaxed text-cream/40 md:text-left">
              Professional trading education, mentorship, and community.
            </p>
          </div>

          <nav className="flex flex-wrap items-center justify-center gap-x-7 gap-y-3">
            {nav.map((item) => (
              <a key={item.label} href={item.href} className="text-[13px] text-cream/50 hover:text-gold">
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <a
              href={site.social.discord}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Discord"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line-strong text-cream/60 transition-colors hover:border-gold/50 hover:text-gold"
            >
              <MessageCircle size={15} />
            </a>
            <a
              href={site.social.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line-strong text-cream/60 transition-colors hover:border-gold/50 hover:text-gold"
            >
              <InstagramIcon />
            </a>
            <a
              href={site.social.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line-strong text-cream/60 transition-colors hover:border-gold/50 hover:text-gold"
            >
              <TikTokIcon />
            </a>
            <a
              href={site.social.x}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-line-strong text-cream/60 transition-colors hover:border-gold/50 hover:text-gold"
            >
              <XIcon />
            </a>
          </div>
        </div>

        <div className="divider mt-12" />

        <div className="mt-8 flex flex-col items-center justify-between gap-4 text-[11.5px] text-cream/35 md:flex-row">
          <p>&copy; {new Date().getFullYear()} Dominion Trades. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-gold">Privacy</a>
            <a href="#" className="hover:text-gold">Terms</a>
          </div>
        </div>

        <p className="mx-auto mt-8 max-w-3xl text-center text-[10.5px] leading-relaxed text-cream/25">
          Trading involves substantial risk and is not suitable for every investor. Content shared by Dominion Trades
          is for educational purposes only and does not constitute personalized financial advice. Past performance
          does not guarantee future results.
        </p>
      </div>
    </footer>
  );
}
