"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { SIGNATURE_HIGHLIGHTS } from "@/data/cafe-data";

export function SignatureSection() {
  return (
    <section
      id="signatures"
      className="relative overflow-hidden bg-[#0b0a0c] py-20 sm:py-32"
    >
      {/* Subtle ambient burgundy glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[380px] w-[760px] -translate-x-1/2 rounded-full bg-[#6b0f24]/20 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="text-xs font-medium uppercase tracking-[0.28em] text-[#d4b483]">
            Curated House Icons
          </span>
          <h2 className="mt-3 font-serif text-3xl font-medium tracking-tight text-[#f5efe6] sm:text-5xl">
            The Signature <span className="italic text-[#d4b483]">Trio</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#a89ba0] sm:text-base">
            Crafted each morning with heritage ingredients, single-origin beans,
            and French patisserie precision.
          </p>
        </motion.div>

        {/* 3-Column Luxury Dish Cards (Supports real MP4 video or photorealistic Image) */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 gap-7 sm:gap-8 md:grid-cols-2 lg:grid-cols-3">
          {SIGNATURE_HIGHLIGHTS.map((item, idx) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 36, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={{ y: -8 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.14,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#6b0f24]/45 bg-[#141115] transition-[border-color,box-shadow] duration-500 hover:border-[#d4b483]/60 hover:shadow-[0_28px_70px_-15px_rgba(107,15,36,0.55)]"
            >
              {/* Ambient hover glow behind dish */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-[radial-gradient(circle_at_50%_20%,rgba(140,24,52,0.28),transparent_65%)]"
              />

              {/* Media Container: Real Video if provided, else Photorealistic Studio Photo + subtle motion */}
              <div className="relative z-10 aspect-[4/3] w-full overflow-hidden bg-[#0b0a0c]">
                {item.video ? (
                  <video
                    src={item.video}
                    poster={item.image}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="metadata"
                    className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                ) : (
                  <>
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                  </>
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141115] via-transparent to-black/20"
                />
                <motion.span
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + idx * 0.1, duration: 0.5 }}
                  className="absolute top-4 left-4 inline-flex items-center gap-2 rounded-full border border-[#d4b483]/40 bg-[#0b0a0c]/85 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.2em] text-[#d4b483] backdrop-blur-md"
                >
                  <span className="h-1 w-1 rounded-full bg-[#d4b483]" />
                  {item.tag}
                </motion.span>
              </div>

              {/* Card Body */}
              <div className="relative z-10 flex flex-1 flex-col justify-between p-5 sm:p-7">
                <div>
                  <div className="flex items-baseline justify-between gap-3">
                    <span className="text-[11px] uppercase tracking-[0.22em] text-[#d4b483]/85">
                      {item.subtitle}
                    </span>
                    <span className="font-serif text-xl font-semibold text-[#f5efe6] transition-transform duration-300 group-hover:scale-110 group-hover:text-[#d4b483]">
                      {item.price}
                    </span>
                  </div>
                  <h3 className="mt-2 font-serif text-2xl font-medium text-[#f5efe6] transition-colors duration-300 group-hover:text-[#d4b483]">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#a89ba0]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/5 pt-4 text-[11px] uppercase tracking-[0.2em] text-[#d4b483]/80">
                  <span className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#8c1834] transition-transform duration-300 group-hover:scale-150 group-hover:bg-[#d4b483]" />
                    Available All Day
                  </span>
                  <span className="h-[1px] w-6 bg-[#d4b483]/40 transition-all duration-300 group-hover:w-12 group-hover:bg-[#d4b483]" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
