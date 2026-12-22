# Pranita Cafe

A luxury brunch cafe showcase and table reservation web application built for **Pranita Cafe** (Kunraghat, Near AIIMS, Gorakhpur), designed in a moody **Burgundy & Obsidian Black** aesthetic with **Champagne Gold** accents.

## Features

- **Editorial Luxury Design**: Deep burgundy (`#6b0f24`) and obsidian black (`#0b0a0c`) palette paired with *Cormorant Garamond* serif headings and *Plus Jakarta Sans* body typography.
- **Signature Trio Showcase**: Auto-playing looping dish videos (`benedict.mp4`, `elixir.mp4`, `tart.mp4`) with high-resolution poster fallbacks.
- **Interactive Culinary Menu**: Category tabs (*Signature Brunch*, *Coffee & Elixirs*, *Patisserie*, *Afternoon Grazing*) with smooth spring transitions, dish thumbnails/videos, and dietary badges.
- **Our Story & Atmosphere Gallery**: Brand narrative by founders **Pranita & Ankita Mishra**, craftsmanship pillars, and a responsive bento gallery.
- **Table Reservation Modal**: Accessible native `<dialog>` booking flow with date, party size, preferred time slots, seating options (*Velvet Booth*, *Marble Bar*, *Courtyard Garden*), and confirmation state.
- **Smooth Motion & Responsiveness**: Built with Framer Motion (`reducedMotion="user"`) and Lenis smooth scrolling, tailored for mobile, tablet, and desktop viewports.

## Tech Stack

- **Framework**: Next.js 16 (App Router, Turbopack) + React 19 + TypeScript
- **Styling**: Tailwind CSS v4
- **Animation**: Framer Motion + Lenis
- **Icons**: Lucide React

## Project Structure

```text
src/
├── app/
│   ├── globals.css        # Burgundy & Obsidian theme tokens and dialog styles
│   ├── icon.png           # App favicon
│   ├── layout.tsx         # Root layout, Google Fonts, metadata
│   └── page.tsx           # Entry page
├── components/
│   ├── CafeShowcase.tsx
│   ├── Footer.tsx
│   ├── GallerySection.tsx
│   ├── HeroSection.tsx
│   ├── MenuSection.tsx
│   ├── Navbar.tsx
│   ├── ReservationDialog.tsx
│   ├── SignatureSection.tsx
│   ├── SmoothScrollProvider.tsx
│   ├── StorySection.tsx
│   └── TestimonialsAndVisit.tsx
└── data/
    └── cafe-data.ts       # Cafe info, signature items, menu categories, reviews
```
