import Image from "next/image";
import { CAFE_INFO } from "@/data/cafe-data";

export function Footer() {
  return (
    <footer className="border-t border-[#6b0f24]/40 bg-[#080709] py-14 text-[#a89ba0]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-5 sm:px-8 md:flex-row">
        <div className="flex items-center gap-3.5">
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-[#d4b483]/55 bg-[#6b0f24] shadow-[0_0_18px_rgba(107,15,36,0.45)]">
            <Image
              src="/images/logo.png"
              alt="Pranita Cafe Emblem"
              fill
              sizes="48px"
              className="object-cover scale-[1.06]"
            />
          </div>
          <div>
            <div className="font-serif text-xl tracking-[0.14em] uppercase text-[#f5efe6]">
              {CAFE_INFO.name}
            </div>
            <div className="text-[11px] uppercase tracking-[0.22em] text-[#d4b483]/80">
              {CAFE_INFO.tagline}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-xs uppercase tracking-[0.18em]">
          <a href="#signatures" className="transition-colors hover:text-[#d4b483]">
            Signatures
          </a>
          <a href="#menu" className="transition-colors hover:text-[#d4b483]">
            Menu
          </a>
          <a href="#story" className="transition-colors hover:text-[#d4b483]">
            Story
          </a>
          <a href="#gallery" className="transition-colors hover:text-[#d4b483]">
            Gallery
          </a>
          <a href="#visit" className="transition-colors hover:text-[#d4b483]">
            Visit
          </a>
        </div>

        <div className="text-center text-xs md:text-right">
          <p className="text-[#f5efe6]/70">{CAFE_INFO.email}</p>
          <p className="mt-1 text-[#a89ba0]/70">
            © 2026 {CAFE_INFO.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
