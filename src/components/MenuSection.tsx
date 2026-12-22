"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { MENU_CATEGORIES } from "@/data/cafe-data";

const listVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.06,
    },
  },
  exit: {
    opacity: 0,
    transition: { duration: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export function MenuSection() {
  const [activeId, setActiveId] = useState(MENU_CATEGORIES[0].id);
  const activeCategory =
    MENU_CATEGORIES.find((cat) => cat.id === activeId) ?? MENU_CATEGORIES[0];

  return (
    <section
      id="menu"
      className="relative border-y border-[#6b0f24]/30 bg-[#141115] py-20 sm:py-32"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <span className="text-xs font-medium uppercase tracking-[0.28em] text-[#d4b483]">
            Seasonal Tasting &amp; Brunch
          </span>
          <h2 className="mt-3 font-serif text-3xl font-medium text-[#f5efe6] sm:text-5xl">
            The Culinary <span className="italic text-[#d4b483]">Menu</span>
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm text-[#a89ba0] sm:text-base">
            Every plate is prepared to order using organic pasture-raised eggs,
            cultured Normandy butter, and house-roasted micro-lots.
          </p>
        </motion.div>

        {/* Category Tabs */}
        <div
          role="tablist"
          aria-label="Menu Categories"
          className="mt-10 sm:mt-12 flex flex-wrap items-center justify-center gap-2 sm:gap-3"
        >
          {MENU_CATEGORIES.map((category) => {
            const isActive = category.id === activeId;
            return (
              <button
                key={category.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveId(category.id)}
                className={`relative rounded-full px-4 py-2 sm:px-5 sm:py-2.5 text-[11px] sm:text-xs font-medium uppercase tracking-[0.16em] sm:tracking-[0.18em] transition-colors duration-300 cursor-pointer ${
                  isActive
                    ? "text-[#f5efe6]"
                    : "text-[#a89ba0] hover:text-[#f5efe6]"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="menu-tab-pill"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full border border-[#d4b483]/50 bg-[#6b0f24] shadow-[0_0_24px_rgba(107,15,36,0.5)]"
                  />
                )}
                <span className="relative z-10">{category.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active Category Tagline */}
        <p className="mt-6 text-center font-serif text-base sm:text-lg italic text-[#d4b483]/85">
          {activeCategory.tagline}
        </p>

        {/* Menu Items Grid with Dish Thumbnails & Live Animations */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory.id}
            role="tabpanel"
            variants={listVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="mt-10 sm:mt-12 grid grid-cols-1 gap-5 sm:gap-7 md:grid-cols-2"
          >
            {activeCategory.items.map((item) => (
              <motion.div
                key={item.id}
                variants={itemVariants}
                whileHover={{ y: -3 }}
                className="group relative flex items-start gap-4 sm:gap-5 rounded-2xl border border-white/8 bg-[#0b0a0c]/55 p-4 sm:p-5 transition-all duration-300 hover:border-[#6b0f24]/80 hover:bg-[#0b0a0c]/90 hover:shadow-[0_14px_36px_-12px_rgba(107,15,36,0.5)]"
              >
                {/* Left burgundy accent bar on hover */}
                <span
                  aria-hidden="true"
                  className="absolute top-4 bottom-4 left-0 w-[2px] origin-center scale-y-0 rounded-full bg-gradient-to-b from-[#d4b483] via-[#8c1834] to-[#6b0f24] transition-transform duration-300 group-hover:scale-y-100"
                />

                {/* Photorealistic Dish Video or Thumbnail */}
                <div className="relative h-20 w-20 sm:h-24 sm:w-24 shrink-0 overflow-hidden rounded-xl border border-[#6b0f24]/60 bg-[#0b0a0c]">
                  {item.video ? (
                    <video
                      src={item.video}
                      poster={item.image}
                      autoPlay
                      loop
                      muted
                      playsInline
                      preload="metadata"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                    />
                  ) : (
                    <>
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        sizes="96px"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-110"
                      />
                    </>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b0a0c]/55 via-transparent to-transparent"
                  />
                </div>

                {/* Dish Details */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-2.5">
                    <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                      <h3 className="font-serif text-lg sm:text-xl font-medium leading-snug text-[#f5efe6] transition-colors duration-300 group-hover:text-[#d4b483]">
                        {item.name}
                      </h3>
                      {item.dietary?.map((tag) => (
                        <span
                          key={tag}
                          className={`rounded-full px-2 py-0.5 text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.12em] ${
                            tag === "Signature" || tag === "Chef's Pick"
                              ? "border border-[#d4b483]/40 bg-[#6b0f24]/60 text-[#d4b483]"
                              : "border border-white/15 bg-white/5 text-[#a89ba0]"
                          }`}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <span className="shrink-0 font-serif text-lg sm:text-xl font-semibold text-[#d4b483] transition-transform duration-300 group-hover:scale-105">
                      {item.price}
                    </span>
                  </div>
                  <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm leading-relaxed text-[#a89ba0]">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
