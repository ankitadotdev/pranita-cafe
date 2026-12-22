"use client";

import { motion } from "framer-motion";
import { MapPin, Clock, Phone, Calendar, Star } from "lucide-react";
import { CAFE_INFO, TESTIMONIALS } from "@/data/cafe-data";

interface TestimonialsAndVisitProps {
  onOpenReservation: () => void;
}

export function TestimonialsAndVisit({
  onOpenReservation,
}: TestimonialsAndVisitProps) {
  return (
    <section id="visit" className="relative bg-[#0b0a0c] py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Testimonials */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <span className="text-xs font-medium uppercase tracking-[0.28em] text-[#d4b483]">
            Guest Impressions
          </span>
          <h2 className="mt-3 font-serif text-4xl font-medium text-[#f5efe6] sm:text-5xl">
            Words From Our <span className="italic text-[#d4b483]">Salon</span>
          </h2>
        </motion.div>

        <div className="mt-14 grid gap-7 md:grid-cols-3">
          {TESTIMONIALS.map((item, idx) => (
            <motion.blockquote
              key={item.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.65,
                delay: idx * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col justify-between rounded-2xl border border-[#6b0f24]/40 bg-[#141115] p-7"
            >
              <div>
                <div className="flex gap-1 text-[#d4b483]">
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <p className="mt-5 font-serif text-xl italic leading-relaxed text-[#f5efe6]/90">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>
              <footer className="mt-6 border-t border-white/10 pt-4">
                <div className="text-sm font-medium text-[#f5efe6]">
                  {item.author}
                </div>
                <div className="text-xs uppercase tracking-[0.18em] text-[#a89ba0]">
                  {item.role}
                </div>
              </footer>
            </motion.blockquote>
          ))}
        </div>

        {/* Reservation CTA & Visit Card */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mt-24 overflow-hidden rounded-3xl border border-[#d4b483]/30 bg-gradient-to-br from-[#1c1015] via-[#141115] to-[#0b0a0c] p-8 sm:p-12 lg:p-16"
        >
          <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <span className="text-xs font-medium uppercase tracking-[0.28em] text-[#d4b483]">
                Plan Your Visit
              </span>
              <h2 className="mt-3 font-serif text-4xl font-medium leading-tight text-[#f5efe6] sm:text-5xl">
                Reserve Your{" "}
                <span className="italic text-[#d4b483]">Velvet Booth</span>
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#a89ba0]">
                Weekend brunch tables fill quickly. Reserve ahead for intimate
                two-tops, courtyard seating, or private celebratory brunches.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onOpenReservation}
                  className="inline-flex items-center gap-2.5 rounded-full border border-[#d4b483]/50 bg-[#6b0f24] px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#f5efe6] shadow-[0_12px_36px_rgba(107,15,36,0.55)] transition-all duration-300 hover:bg-[#8c1834] hover:border-[#d4b483] cursor-pointer"
                >
                  <Calendar className="h-4 w-4 text-[#d4b483]" />
                  Book a Table
                </button>
                <a
                  href={`tel:${CAFE_INFO.phone.replace(/\s+/g, "")}`}
                  className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-4 text-xs font-medium uppercase tracking-[0.18em] text-[#f5efe6] transition-colors hover:border-[#d4b483]/50 hover:text-[#d4b483]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#d4b483]" />
                  {CAFE_INFO.phone}
                </a>
              </div>
            </div>

            <div className="space-y-6 border-t border-white/10 pt-8 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
              <div className="flex items-start gap-4">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#d4b483]" />
                <div>
                  <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d4b483]">
                    Location
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#f5efe6]/85">
                    {CAFE_INFO.address}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-[#d4b483]" />
                <div className="w-full">
                  <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#d4b483]">
                    Brunch Hours
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-sm text-[#f5efe6]/85">
                    {CAFE_INFO.hours.map((row) => (
                      <li
                        key={row.day}
                        className="flex items-center justify-between gap-4 border-b border-white/5 pb-1.5 last:border-none last:pb-0"
                      >
                        <span className="text-[#a89ba0]">{row.day}</span>
                        <span>{row.time}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
