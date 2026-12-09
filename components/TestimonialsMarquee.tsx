"use client";

import { motion } from "framer-motion";
import { Star, ShieldCheck, Award, CheckCircle2 } from "lucide-react";

const reviews = [
  {
    quote: "The aroma of Makhzen’s High Atlas spearmint is incomparable to commercial teas. It retains pure resinous sweetness that elevates our post-tasting digestive service.",
    author: "Chef Youssef Al-Mansoor",
    title: "3 Michelin Star Executive Chef, Paris",
    rating: 5,
  },
  {
    quote: "As a naturopathic physician, I demand absolute pesticide purity and peak active volatile compounds. Makhzen's wild thyme is laboratory gold.",
    author: "Dr. Sophia Vance, ND",
    title: "Holistic Health Director, Zurich",
    rating: 5,
  },
  {
    quote: "A sensory masterclass. Opening the Miron violet glass jar releases a bouquet that transports you directly to sunrise over Mount Toubkal.",
    author: "Vogue Living & Wellness",
    title: "Annual Design & Craft Award 2026",
    rating: 5,
  },
  {
    quote: "The Taliouine saffron threads transform evening steepings into luminous crimson elixir. My sleep metrics have improved noticeably.",
    author: "Marcus Sterling",
    title: "Founding Partner, Lumina Capital",
    rating: 5,
  },
];

const accreditations = [
  { name: "USDA Organic", code: "NOP-9042" },
  { name: "ECOCERT Certified", code: "EC-MA-102" },
  { name: "High Atlas Fair Trade Guild", code: "BERBER-CRAFT" },
  { name: "Miron Violet UV Glass", code: "BIOPHOTONIC" },
  { name: "100% Pesticide Free", code: "HPLC-LAB-CLEAN" },
];

export default function TestimonialsMarquee() {
  return (
    <section id="reviews" className="py-28 px-4 sm:px-8 bg-[#0c0a09] relative overflow-hidden border-t border-white/5">
      {/* Background radial highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[#c26d47]/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-[#d99b50] tracking-widest uppercase px-3.5 py-1.5 rounded-full bg-[#1c1815] border border-white/5">
            <Award className="w-3.5 h-3.5 text-[#e5a93c]" />
            <span>GLOBAL ENDORSEMENTS & ACCREDITATION</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#faf7f2]">
            Celebrated by Michelin Chefs & Wellness Pioneers
          </h2>

          <p className="text-sm sm:text-base text-[#faf7f2]/70 font-light leading-relaxed">
            From three-star dining rooms in Paris to restorative private sanctuaries in Tokyo.
          </p>
        </div>

        {/* Accreditations Row */}
        <div className="flex flex-wrap items-center justify-center gap-4 max-w-5xl mx-auto">
          {accreditations.map((acc, i) => (
            <div
              key={i}
              className="glass-card px-5 py-2.5 rounded-xl border border-white/10 flex items-center gap-2.5 text-xs font-mono text-[#faf7f2]/80"
            >
              <ShieldCheck className="w-4 h-4 text-[#e5a93c]" />
              <span>{acc.name}</span>
              <span className="text-[10px] text-[#d99b50]/60">({acc.code})</span>
            </div>
          ))}
        </div>

        {/* Testimonials Grid Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {reviews.map((rev, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className="glass-card p-8 rounded-3xl border border-white/10 space-y-6 relative flex flex-col justify-between hover:border-[#c26d47]/40 transition-colors"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-1 text-[#e5a93c]">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>

                <p className="font-serif text-lg text-[#faf7f2] italic font-normal leading-relaxed">
                  "{rev.quote}"
                </p>
              </div>

              <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                <div>
                  <div className="font-serif text-base text-[#faf7f2] font-semibold">
                    {rev.author}
                  </div>
                  <div className="text-xs font-mono text-[#d99b50]">{rev.title}</div>
                </div>
                <CheckCircle2 className="w-5 h-5 text-[#c26d47]/80" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
