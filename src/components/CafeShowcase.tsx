"use client";

import { useState } from "react";
import { Navbar } from "./Navbar";
import { HeroSection } from "./HeroSection";
import { SignatureSection } from "./SignatureSection";
import { MenuSection } from "./MenuSection";
import { StorySection } from "./StorySection";
import { GallerySection } from "./GallerySection";
import { TestimonialsAndVisit } from "./TestimonialsAndVisit";
import { Footer } from "./Footer";
import { ReservationDialog } from "./ReservationDialog";

export function CafeShowcase() {
  const [reservationOpen, setReservationOpen] = useState(false);
  const [defaultDate, setDefaultDate] = useState("");

  const handleOpenReservation = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setDefaultDate(tomorrow.toISOString().split("T")[0]);
    setReservationOpen(true);
  };

  return (
    <>
      <Navbar onOpenReservation={handleOpenReservation} />
      <main>
        <HeroSection onOpenReservation={handleOpenReservation} />
        <SignatureSection />
        <MenuSection />
        <StorySection />
        <GallerySection />
        <TestimonialsAndVisit onOpenReservation={handleOpenReservation} />
      </main>
      <Footer />
      <ReservationDialog
        open={reservationOpen}
        defaultDate={defaultDate}
        onClose={() => setReservationOpen(false)}
      />
    </>
  );
}
