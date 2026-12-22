"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const GALLERY_TILES = [
  {
    src: "/images/hero-brunch.jpg",
    alt: "Burgundy velvet booths and marble tables at Pranita Cafe",
    caption: "The Velvet Salon",
    span: "md:col-span-2 md:row-span-2",
  },
  {
    src: "/images/signature-benedict.jpg",
    video: "/videos/benedict.mp4",
    alt: "Truffle Brioche Eggs Benedict on matte black stoneware",
    caption: "Truffle & Brioche",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    src: "/images/signature-pastry.jpg",
    video: "/videos/tart.mp4",
    alt: "Crimson raspberry chocolate entremet tart with gold leaf",
    caption: "Morning Patisserie",
    span: "md:col-span-1 md:row-span-1",
  },
  {
    src: "/images/signature-coffee.jpg",
    video: "/videos/elixir.mp4",
    alt: "Velvet Rose Espresso Elixir on black slate",
    caption: "Botanical Espresso",
    span: "md:col-span-2 md:row-span-1",
  },
];

export function GallerySection() {
  return (
    <section
      id="gallery"
      className="relative border-t border-[#6b0f24]/30 bg-[#141115] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end"
        >
          <div>
            <span className="text-xs font-medium uppercase tracking-[0.28em] text-[#d4b483]">
              Atmosphere &amp; Craft
            </span>
            <h2 className="mt-3 font-serif text-4xl font-medium text-[#f5efe6] sm:text-5xl">
              Inside <span className="italic text-[#d4b483]">Pranita Cafe</span>
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#a89ba0]">
            A glimpse into our burgundy-lit dining room, stoneware plating, and
            morning patisserie counter.
          </p>
        </motion.div>

        <div className="mt-10 sm:mt-12 grid grid-cols-1 auto-rows-[220px] sm:grid-cols-2 sm:auto-rows-[240px] gap-5 md:grid-cols-4">
          {GALLERY_TILES.map((tile, idx) => (
            <motion.figure
              key={tile.caption}
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`group relative overflow-hidden rounded-2xl border border-[#6b0f24]/40 bg-[#0b0a0c] ${tile.span}`}
            >
              {tile.video ? (
                <video
                  src={tile.video}
                  poster={tile.src}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="metadata"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              ) : (
                <Image
                  src={tile.src}
                  alt={tile.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              )}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#0b0a0c]/85 via-[#0b0a0c]/15 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95"
              />
              <figcaption className="absolute bottom-4 left-5 right-5 flex items-center justify-between">
                <span className="font-serif text-xl font-medium text-[#f5efe6]">
                  {tile.caption}
                </span>
                <span className="h-[1px] w-8 bg-[#d4b483]/70 transition-all duration-300 group-hover:w-14" />
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
