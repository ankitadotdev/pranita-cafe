"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, Calendar, MapPin } from "lucide-react";

interface HeroSectionProps {
  onOpenReservation: () => void;
}

export function HeroSection({ onOpenReservation }: HeroSectionProps) {
  const { scrollY } = useScroll();
  const imageScale = useTransform(scrollY, [0, 700], [1, 1.08]);
  const imageY = useTransform(scrollY, [0, 700], [0, 60]);
  const contentOpacity = useTransform(scrollY, [0, 450], [1, 0.2]);

  return (
    <section className="relative flex min-h-[100dvh] w-full items-center justify-center overflow-hidden bg-[#0b0a0c]">
      {/* Parallax Background Image */}
      <motion.div
        style={{ scale: imageScale, y: imageY }}
        className="absolute inset-0 z-0 will-change-transform"
      >
        <Image
          src="/images/hero-brunch.jpg"
          alt="Pranita Cafe luxury burgundy velvet booths and artisanal brunch spread"
          fill
          priority
          quality={90}
          sizes="100vw"
          className="object-cover object-center brightness-[0.58]"
        />
      </motion.div>

      {/* Atmospheric Burgundy & Obsidian Vignette Overlays */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-[#0b0a0c]/75 via-[#0b0a0c]/30 to-[#0b0a0c]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-10 bg-[radial-gradient(ellipse_at_center,rgba(107,15,36,0.32)_0%,rgba(11,10,12,0.82)_75%)]"
      />

      {/* Hero Foreground */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-20 mx-auto flex max-w-5xl flex-col items-center px-6 pt-24 pb-16 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-5 sm:mb-6 inline-flex items-center gap-2 rounded-full border border-[#d4b483]/35 bg-[#141115]/75 px-3.5 py-1.5 backdrop-blur-md"
        >
          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#d4b483]" />
          <span className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.2em] sm:tracking-[0.26em] text-[#d4b483]">
            Kunraghat, Gorakhpur • All-Day Luxury Brunch
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-4xl font-medium leading-[1.06] tracking-tight text-[#f5efe6] sm:text-6xl md:text-7xl lg:text-[5.25rem]"
        >
          Velvet Mornings,{" "}
          <span className="italic font-normal text-[#d4b483]">
            Artisanal
          </span>{" "}
          Brunch.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="mt-5 sm:mt-6 max-w-2xl text-sm leading-relaxed text-[#f5efe6]/78 sm:text-lg"
        >
          Step into an intimate sanctuary of deep burgundy velvet, black marble,
          and slow-crafted indulgence — where French-laminated viennoiserie
          meets single-origin espresso elixirs.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 sm:mt-10 flex w-full sm:w-auto flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-4"
        >
          <button
            type="button"
            onClick={onOpenReservation}
            className="group relative inline-flex w-full sm:w-auto items-center justify-center gap-2.5 overflow-hidden rounded-full border border-[#d4b483]/50 bg-[#6b0f24] px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#f5efe6] shadow-[0_12px_40px_rgba(107,15,36,0.6)] transition-all duration-300 hover:bg-[#8c1834] hover:border-[#d4b483] hover:shadow-[0_16px_48px_rgba(140,24,52,0.75)] active:scale-[0.98] cursor-pointer"
          >
            <Calendar className="h-4 w-4 text-[#d4b483]" />
            Reserve Your Table
          </button>

          <a
            href="#menu"
            className="inline-flex w-full sm:w-auto items-center justify-center rounded-full border border-[#f5efe6]/25 bg-[#141115]/60 px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#f5efe6] backdrop-blur-md transition-all duration-300 hover:border-[#d4b483]/70 hover:bg-[#1c161d] hover:text-[#d4b483]"
          >
            Explore the Menu
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.a
        href="#signatures"
        aria-label="Scroll to signature dishes"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2 flex flex-col items-center gap-2 text-[#d4b483]/75 transition-colors hover:text-[#d4b483]"
      >
        <span className="text-[10px] uppercase tracking-[0.28em]">Discover</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ArrowDown className="h-4 w-4" />
        </motion.div>
      </motion.a>
    </section>
  );
}
