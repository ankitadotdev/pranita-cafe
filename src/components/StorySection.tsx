"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Coffee, Flame, Wine } from "lucide-react";

const PILLARS = [
  {
    icon: Coffee,
    title: "Small-Batch Micro-Lots",
    detail: "Single-origin Arabica roasted weekly at 1,400m altitude profiles.",
  },
  {
    icon: Flame,
    title: "72-Hour Lamination",
    detail: "Cultured Normandy butter croissants baked fresh at dawn.",
  },
  {
    icon: Wine,
    title: "Velvet Salon Ambiance",
    detail: "Designed for unhurried mornings, candlelight, and intimate conversation.",
  },
];

export function StorySection() {
  return (
    <section
      id="story"
      className="relative overflow-hidden bg-[#0b0a0c] py-24 sm:py-32"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-12">
        {/* Left Image Frame */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-6"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[#6b0f24]/50 bg-[#141115] shadow-[0_28px_80px_-20px_rgba(107,15,36,0.45)]">
            <Image
              src="/images/signature-coffee.jpg"
              alt="Pranita Cafe signature rose espresso pour"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#0b0a0c]/85 via-transparent to-transparent"
            />
            <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 rounded-xl border border-[#d4b483]/30 bg-[#0b0a0c]/85 p-4 sm:p-5 backdrop-blur-md">
              <p className="font-serif text-base sm:text-xl italic text-[#f5efe6]">
                &ldquo;Brunch is not a meal; it is a slow-paced ritual of warmth,
                aroma, and velvet light.&rdquo;
              </p>
              <span className="mt-2 block text-[10px] sm:text-[11px] uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#d4b483]">
                — Pranita &amp; Ankita Mishra, Founders &amp; Directors
              </span>
            </div>
          </div>
        </motion.div>

        {/* Right Narrative */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <span className="text-xs font-medium uppercase tracking-[0.28em] text-[#d4b483]">
            Our Philosophy
          </span>
          <h2 className="mt-3 font-serif text-3xl font-medium leading-tight text-[#f5efe6] sm:text-5xl">
            Born From a Love of{" "}
            <span className="italic text-[#d4b483]">Moody Mornings</span>
          </h2>
          <p className="mt-5 sm:mt-6 text-sm sm:text-base leading-relaxed text-[#a89ba0]">
            Pranita Cafe was envisioned by Pranita and Ankita Mishra as an
            antidote to rushed city mornings. Draped in deep burgundy velvet and
            obsidian stone, our Kunraghat sanctuary near AIIMS pairs the
            intimacy of an evening lounge with the sunlit craft of a European
            brunch salon.
          </p>
          <p className="mt-4 text-base leading-relaxed text-[#a89ba0]">
            Whether you are lingering over a 24-hour Kyoto cold brew at the
            marble bar or sharing black truffle benedict in a corner booth,
            every detail is paced for savoring.
          </p>

          <div className="mt-10 space-y-5 border-t border-white/10 pt-8">
            {PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div key={pillar.title} className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#d4b483]/35 bg-[#6b0f24]/30 text-[#d4b483]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl font-medium text-[#f5efe6]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1 text-sm text-[#a89ba0]">
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
