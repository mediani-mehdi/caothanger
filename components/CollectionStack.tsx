"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ShoppingBag, Star, Flame, Eye, Leaf, Check } from "lucide-react";

const botanicals = [
  {
    id: "mint",
    name: "Na'na Al-Maghribi",
    tagline: "High Atlas Spearmint",
    elevation: "1,950m Altitude",
    notes: "Sweet Spearmint • Cooling Menthol • Green Earth",
    price: "$34",
    weight: "75g Loose Leaf",
    color: "from-[#16281e] to-[#0c1a14]",
    accent: "#7da289",
    description:
      "Hand-harvested in small valleys near Marrakech. Naturally sweet with crisp essential menthol oils that uplift mind and body.",
    benefits: ["Instant Digestive Relief", "Mental Clarity & Focus", "Naturally Caffeine-Free"],
  },
  {
    id: "thyme",
    name: "Za'atar Al-Jabali",
    tagline: "Wild Mountain Thyme",
    elevation: "2,400m Altitude",
    notes: "Piny Pine • Earthy Thyme • Sun-baked Clay",
    price: "$38",
    weight: "60g Loose Leaf",
    color: "from-[#241c16] to-[#151210]",
    accent: "#c26d47",
    description:
      "Wild-foraged off high cliff faces. Packed with natural carvacrol, known for immune defense and respiratory opening.",
    benefits: ["Immune System Fortification", "Respiratory Cleanse", "Rich in Polyphenols"],
  },
  {
    id: "saffron",
    name: "Za'faran Taliouine",
    tagline: "High-Atlas Red Gold Saffron",
    elevation: "1,800m Altitude",
    notes: "Warm Honey • Floral Saffron • Crimson Earth",
    price: "$78",
    weight: "5g Pure Threads",
    color: "from-[#331c0e] to-[#1a0e07]",
    accent: "#e5a93c",
    description:
      "Harvested during a 2-week dawn window in autumn. Highly concentrated crocin content that infuses water with luminous golden hue.",
    benefits: ["Serotonin & Mood Elevation", "Radiant Skin Glow", "Potent Anti-Inflammatory"],
  },
  {
    id: "verbena",
    name: "Louiza Royale",
    tagline: "Imperial Lemon Verbena",
    elevation: "2,100m Altitude",
    notes: "Crisp Lemon • Sweet Blossom • Citrus Zest",
    price: "$36",
    weight: "50g Whole Leaf",
    color: "from-[#1d261a] to-[#0f140e]",
    accent: "#d99b50",
    description:
      "Whole-leaf lemon verbena dried in shade. Revered by Moroccan elders for soothing nervous tension and inducing deep restorative sleep.",
    benefits: ["Deep Sleep Architecture", "Soothes Nervous Tension", "Relieves Muscle Stress"],
  },
  {
    id: "chamomile",
    name: "Babounj Sahara",
    tagline: "Desert Golden Chamomile",
    elevation: "1,400m Oasis",
    notes: "Wild Honey • Apple Blossom • Warm Straw",
    price: "$32",
    weight: "65g Whole Heads",
    color: "from-[#292218] to-[#14110c]",
    accent: "#f7d794",
    description:
      "Whole golden chamomile flower heads hand-picked in desert oases. Delivers a thick, velvety sweet brew that calms digestion.",
    benefits: ["Stomach Comfort", "Calming Evening Brew", "Softens Anxiety"],
  },
  {
    id: "anise",
    name: "Yansoun Al-Makhzen",
    tagline: "Atlas Star Anise & Wild Fennel",
    elevation: "1,750m Altitude",
    notes: "Sweet Licorice • Fennel Seed • Warm Spice",
    price: "$34",
    weight: "80g Whole Spice",
    color: "from-[#1e1b24] to-[#100e14]",
    accent: "#a88bc4",
    description:
      "A comforting post-dinner elixir blending wild fennel seed with star anise. Warms the core and harmonizes post-feast digestion.",
    benefits: ["Post-Meal Digestion", "Harmonizes Gut Flora", "Warming Aromatics"],
  },
];

export default function CollectionStack() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [selectedItem, setSelectedItem] = useState<string | null>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const cards = gsap.utils.toArray<HTMLElement>(".collection-card");

    cards.forEach((card, i) => {
      if (i < cards.length - 1) {
        gsap.to(card, {
          scale: 0.94 - (cards.length - 1 - i) * 0.02,
          y: i * 10,
          opacity: 0.7,
          scrollTrigger: {
            trigger: cards[i + 1],
            start: "top 70%",
            end: "top 25%",
            scrub: true,
          },
        });
      }
    });
  }, []);

  return (
    <section id="collection" ref={containerRef} className="py-28 px-4 sm:px-8 bg-[#0c0a09] relative">
      <div className="max-w-7xl mx-auto mb-16 text-center space-y-4">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-[#d99b50] tracking-widest uppercase px-3.5 py-1.5 rounded-full bg-[#1c1815] border border-white/5">
          <Leaf className="w-3.5 h-3.5 text-[#e5a93c]" />
          <span>CURATED BOTANICAL PRESERVE</span>
        </div>

        <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#faf7f2]">
          The 6 Essential Mountain Elixirs
        </h2>

        <p className="max-w-2xl mx-auto text-sm sm:text-base text-[#faf7f2]/70 font-light leading-relaxed">
          Whole-leaf botanicals harvested in hyper-small micro-batches from the High Atlas. Every jar preserves peak essential oils and raw medicinal power.
        </p>
      </div>

      {/* Sticky Stacked Cards */}
      <div className="max-w-5xl mx-auto space-y-8 relative">
        {botanicals.map((item, index) => (
          <div
            key={item.id}
            className="collection-card sticky top-28 rounded-3xl p-8 sm:p-12 border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.6)] backdrop-blur-xl transition-shadow hover:shadow-[0_25px_80px_rgba(194,109,71,0.2)] bg-gradient-to-br"
            style={{
              backgroundImage: `linear-gradient(135deg, rgba(25,21,18,0.95), rgba(12,10,9,0.98))`,
            }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 space-y-6">
                <div className="flex items-center gap-3">
                  <span
                    className="px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-widest border"
                    style={{
                      borderColor: `${item.accent}40`,
                      color: item.accent,
                      backgroundColor: `${item.accent}15`,
                    }}
                  >
                    {item.elevation}
                  </span>
                  <span className="text-xs font-mono text-[#faf7f2]/40">
                    {item.weight}
                  </span>
                </div>

                <div>
                  <span className="text-xs font-mono text-[#d99b50] tracking-wider uppercase">
                    {item.tagline}
                  </span>
                  <h3 className="font-serif text-3xl sm:text-4xl text-[#faf7f2] font-semibold mt-1">
                    {item.name}
                  </h3>
                </div>

                <p className="text-sm text-[#faf7f2]/75 font-light leading-relaxed">
                  {item.description}
                </p>

                {/* Flavor Profile Notes */}
                <div className="p-4 rounded-xl glass-panel text-xs font-mono text-[#faf7f2]/80 space-y-1">
                  <span className="text-[#d99b50] block text-[10px] uppercase tracking-wider">
                    Aroma & Flavor Profile
                  </span>
                  <span>{item.notes}</span>
                </div>

                {/* Key Benefits */}
                <div className="flex flex-wrap gap-2 pt-2">
                  {item.benefits.map((b, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-white/5 text-[11px] font-sans text-[#faf7f2]/80 border border-white/5"
                    >
                      <Check className="w-3 h-3 text-[#e5a93c]" />
                      {b}
                    </span>
                  ))}
                </div>
              </div>

              {/* Card Actions & Pricing */}
              <div className="lg:col-span-5 flex flex-col justify-between items-start lg:items-end space-y-6 border-t lg:border-t-0 lg:border-l border-white/10 pt-6 lg:pt-0 lg:pl-8">
                <div className="space-y-1 text-left lg:text-right">
                  <span className="text-xs font-mono text-[#faf7f2]/50 uppercase tracking-widest">
                    Reserve Price
                  </span>
                  <div className="font-serif text-4xl font-bold text-[#faf7f2]">
                    {item.price}{" "}
                    <span className="text-xs font-sans text-[#faf7f2]/40 font-normal">
                      USD / Jar
                    </span>
                  </div>
                </div>

                <div className="w-full space-y-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedItem(item.id)}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-[#c26d47] to-[#d99b50] text-[#0c0a09] font-medium text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-lg"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add To Botanical Box</span>
                  </motion.button>

                  <button
                    onClick={() => setSelectedItem(item.id)}
                    className="w-full py-3 rounded-xl glass-panel text-[#faf7f2]/80 font-medium text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:border-[#c26d47]/50 transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5 text-[#d99b50]" />
                    <span>View Brewing Guide</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Modal for Brewing Guide */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedItem(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel max-w-lg w-full p-8 rounded-3xl border border-white/20 space-y-6 text-center"
            >
              <div className="w-12 h-12 rounded-full bg-[#c26d47]/20 text-[#e5a93c] flex items-center justify-center mx-auto">
                <Star className="w-6 h-6" />
              </div>
              <h3 className="font-serif text-2xl text-[#faf7f2]">
                Brewing Protocol: {botanicals.find((b) => b.id === selectedItem)?.name}
              </h3>
              <div className="grid grid-cols-3 gap-4 text-xs font-mono text-[#faf7f2]/80">
                <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                  <span className="block text-[#d99b50] text-[10px]">TEMP</span>
                  90°C / 195°F
                </div>
                <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                  <span className="block text-[#d99b50] text-[10px]">STEEP</span>
                  4 - 6 Mins
                </div>
                <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                  <span className="block text-[#d99b50] text-[10px]">LEAF RATIO</span>
                  2g / 250ml
                </div>
              </div>
              <p className="text-xs text-[#faf7f2]/70 leading-relaxed font-light">
                Use spring water for optimal mineral balance. Cover vessel during steeping to capture volatile aromatic essential oil vapors.
              </p>
              <button
                onClick={() => setSelectedItem(null)}
                className="w-full py-3 rounded-xl bg-[#faf7f2] text-[#0c0a09] text-xs font-bold uppercase tracking-wider"
              >
                Close Guide
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
