"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { nav, site } from "@/lib/site-config";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className={`fixed top-0 z-50 w-full transition-all duration-500 ${
        scrolled
          ? "glass-strong shadow-[0_10px_40px_-20px_rgba(0,0,0,0.8)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-6 lg:px-10">
        <a href="#home" className="flex items-center shrink-0">
          <Image
            src="/images/logo.PNG"
            alt="Dominion Trades"
            width={48}
            height={48}
            priority
            className="h-12 w-auto object-contain"
          />
        </a>

        <nav className="hidden items-center gap-9 lg:flex">
          {nav.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="text-[13.5px] font-medium text-cream/70 transition-colors hover:text-gold"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Button
            variant="outline"
            size="default"
            onClick={() => window.open(site.bookingUrl, "_blank", "noopener,noreferrer")}
          >
            Book 3-Hour Class
          </Button>
          <Button
            variant="gold"
            size="default"
            onClick={() => window.open(site.whopUrl, "_blank")}
          >
            Join Community
          </Button>
        </div>

        <button
          className="text-cream lg:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-label="Toggle menu"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          className="glass-strong lg:hidden"
        >
          <div className="flex flex-col gap-1 px-6 py-4">
            {nav.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setOpen(false)}
                className="py-3 text-[15px] font-medium text-cream/80 border-b border-line"
              >
                {item.label}
              </a>
            ))}
            <div className="flex flex-col gap-3 pt-5">
              <Button
                variant="outline"
                size="lg"
                className="w-full"
                onClick={() => window.open(site.bookingUrl, "_blank", "noopener,noreferrer")}
              >
                Book 3-Hour Class
              </Button>
              <Button
                variant="gold"
                size="lg"
                className="w-full"
                onClick={() => window.open(site.whopUrl, "_blank")}
              >
                Join Community
              </Button>
            </div>
          </div>
        </motion.div>
      )}
    </motion.header>
  );
}
