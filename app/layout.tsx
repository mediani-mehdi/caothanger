import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "MAKHZEN — Sacred Moroccan Botanical Herbs & Elixirs",
  description: "Studio-grade wild harvested Moroccan botanical herbs from 2,200m High Atlas peaks. Hand-picked mint, wild mountain thyme, saffron, and verbena for a serene and restorative life.",
  keywords: ["Moroccan herbs", "High Atlas mint", "Wild mountain thyme", "Moroccan saffron", "organic wellness", "restorative tea"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${playfair.variable} ${jakarta.variable} dark antialiased`}
    >
      <body className="min-h-screen bg-[#0c0a09] text-[#faf7f2] font-sans selection:bg-[#c26d47] selection:text-white">
        {children}
      </body>
    </html>
  );
}

