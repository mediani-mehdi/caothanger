"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ShoppingBag, Sparkles, Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-8 py-4 transition-all duration-300">
      <div
        className={`max-w-7xl mx-auto rounded-full px-6 py-3.5 transition-all duration-500 flex items-center justify-between ${
          scrolled
            ? "glass-panel bg-[#110e0c]/85 shadow-[0_10px_30px_rgba(0,0,0,0.5)] border-white/10 backdrop-blur-xl"
            : "bg-transparent border-transparent"
        }`}
      >
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#c26d47] to-[#d99b50] p-[1px] transition-transform duration-300 group-hover:scale-105">
            <div className="w-full h-full bg-[#0c0a09] rounded-full flex items-center justify-center">
              <span className="font-serif text-[#e5a93c] text-sm font-bold tracking-tighter">M</span>
            </div>
          </div>
          <div className="flex flex-col">
            <span className="font-serif text-lg font-bold tracking-wider text-[#faf7f2] group-hover:text-[#e5a93c] transition-colors">
              MAKHZEN
            </span>
            <span className="text-[9px] uppercase tracking-[0.25em] text-[#d99b50]/80 -mt-1 font-mono">
              Botanicals
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center gap-7 text-xs tracking-widest uppercase text-[#faf7f2]/70 font-medium">
          <a href="#heritage" className="hover:text-[#e5a93c] transition-colors py-1">
            Origins
          </a>
          <a href="#collection" className="hover:text-[#e5a93c] transition-colors py-1">
            Botanicals
          </a>
          <a href="#matchmaker" className="hover:text-[#e5a93c] transition-colors py-1 text-[#d99b50] font-semibold flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-[#e5a93c]" /> Prescriber
          </a>
          <a href="#rituals" className="hover:text-[#e5a93c] transition-colors py-1">
            Daily Rituals
          </a>
          <a href="#process" className="hover:text-[#e5a93c] transition-colors py-1">
            Craft
          </a>
          <a href="#reviews" className="hover:text-[#e5a93c] transition-colors py-1">
            Reviews
          </a>
        </nav>

        {/* CTA Actions */}
        <div className="flex items-center gap-4">
          <motion.a
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            href="#subscribe"
            className="hidden sm:flex items-center gap-2 text-xs font-semibold uppercase tracking-wider px-5 py-2.5 rounded-full bg-gradient-to-r from-[#c26d47] via-[#d99b50] to-[#e5a93c] text-[#0c0a09] shadow-[0_4px_20px_rgba(194,109,71,0.35)] hover:shadow-[0_6px_28px_rgba(229,169,60,0.5)] transition-shadow"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Ritual Box</span>
          </motion.a>

          <button
            className="p-2 rounded-full glass-card hover:border-[#c26d47]/50 text-[#faf7f2] relative transition-colors"
            aria-label="View Cart"
          >
            <ShoppingBag className="w-4 h-4" />
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#c26d47] text-[#faf7f2] text-[10px] font-bold flex items-center justify-center">
              0
            </span>
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-[#faf7f2]"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          className="md:hidden absolute top-20 left-4 right-4 glass-panel bg-[#0c0a09]/95 rounded-2xl p-6 border border-white/10 flex flex-col gap-4 text-center font-serif text-lg text-[#faf7f2]"
        >
          <a href="#heritage" onClick={() => setMobileMenuOpen(false)}>Origins</a>
          <a href="#collection" onClick={() => setMobileMenuOpen(false)}>Botanicals</a>
          <a href="#rituals" onClick={() => setMobileMenuOpen(false)}>Daily Rituals</a>
          <a href="#process" onClick={() => setMobileMenuOpen(false)}>Craft</a>
          <a href="#reviews" onClick={() => setMobileMenuOpen(false)}>Reviews</a>
        </motion.div>
      )}
    </header>
  );
}
