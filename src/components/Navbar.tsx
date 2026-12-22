"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { Menu, X, Calendar } from "lucide-react";

interface NavbarProps {
  onOpenReservation: () => void;
}

const NAV_LINKS = [
  { label: "Signatures", href: "#signatures" },
  { label: "Menu", href: "#menu" },
  { label: "Our Story", href: "#story" },
  { label: "Gallery", href: "#gallery" },
  { label: "Visit", href: "#visit" },
];

export function Navbar({ onOpenReservation }: NavbarProps) {
  const { scrollY, scrollYProgress } = useScroll();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 48);
  });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        isScrolled
          ? "bg-[#0b0a0c]/88 backdrop-blur-xl border-b border-[#6b0f24]/45 py-3 shadow-[0_12px_40px_-10px_rgba(107,15,36,0.35)]"
          : "bg-gradient-to-b from-[#0b0a0c]/85 via-[#0b0a0c]/40 to-transparent py-5"
      }`}
    >
      {/* Scroll progress indicator */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX: scrollYProgress }}
        className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] origin-left bg-gradient-to-r from-[#6b0f24] via-[#d4b483] to-[#8c1834]"
      />
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        {/* Brand Logo & Name */}
        <a
          href="#"
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d4b483] rounded-sm"
        >
          <div className="relative h-11 w-11 sm:h-12 sm:w-12 shrink-0 overflow-hidden rounded-full border border-[#d4b483]/60 bg-[#6b0f24] shadow-[0_0_20px_rgba(107,15,36,0.55)] transition-transform duration-300 group-hover:scale-105 group-hover:border-[#d4b483]">
            <Image
              src="/images/logo.png"
              alt="Pranita Cafe Emblem"
              fill
              sizes="48px"
              priority
              className="object-cover scale-[1.06]"
            />
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-xl sm:text-2xl font-semibold tracking-[0.14em] uppercase text-[#f5efe6]">
              Pranita Cafe
            </span>
            <span className="text-[10px] uppercase tracking-[0.28em] text-[#d4b483]/85">
              Artisanal Brunch
            </span>
          </div>
        </a>

        {/* Desktop Links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative text-xs uppercase tracking-[0.2em] text-[#f5efe6]/80 transition-colors duration-200 hover:text-[#f5efe6] after:absolute after:-bottom-1.5 after:left-0 after:h-[1px] after:w-0 after:bg-[#d4b483] after:transition-all after:duration-300 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onOpenReservation}
            className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[#d4b483]/40 bg-[#6b0f24] px-5 py-2.5 text-xs font-medium uppercase tracking-[0.18em] text-[#f5efe6] shadow-[0_0_24px_rgba(107,15,36,0.5)] transition-all duration-300 hover:bg-[#8c1834] hover:border-[#d4b483] hover:shadow-[0_0_32px_rgba(140,24,52,0.7)] active:scale-[0.98] cursor-pointer"
          >
            <Calendar className="h-3.5 w-3.5 text-[#d4b483]" />
            Reserve a Table
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-full border border-[#6b0f24]/60 bg-[#141115]/80 text-[#f5efe6] transition-colors hover:bg-[#6b0f24]/50 cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden border-b border-[#6b0f24]/50 bg-[#0b0a0c]/95 backdrop-blur-2xl px-6 pb-7 pt-4"
          >
            <nav aria-label="Mobile" className="flex flex-col gap-4">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="border-b border-white/5 pb-3 font-serif text-xl tracking-wide text-[#f5efe6]/90 transition-colors hover:text-[#d4b483]"
                >
                  {link.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenReservation();
                }}
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#d4b483]/50 bg-[#6b0f24] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#f5efe6] transition-colors hover:bg-[#8c1834] cursor-pointer"
              >
                <Calendar className="h-4 w-4 text-[#d4b483]" />
                Reserve a Table
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
