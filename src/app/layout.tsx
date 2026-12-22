import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pranita Cafe | Luxury Artisanal Brunch & Specialty Coffee",
  description:
    "An intimate burgundy-and-obsidian luxury brunch sanctuary in Gorakhpur. Savor slow-fermented viennoiserie, truffle brunch classics, and single-origin espresso elixirs.",
  icons: {
    icon: "/images/logo.png",
    apple: "/images/logo.png",
  },
  keywords: [
    "Pranita Cafe",
    "Luxury Brunch Cafe",
    "Artisanal Coffee",
    "Table Reservation",
    "Fine Dining Brunch",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${plusJakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#0b0a0c] text-[#f5efe6] selection:bg-[#6b0f24] selection:text-[#f5efe6]">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
