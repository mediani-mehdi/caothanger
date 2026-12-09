"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mountain, Flame, Sprout, Sparkles } from "lucide-react";

const storyCards = [
  {
    number: "01",
    icon: Mountain,
    title: "Glacial Altitude & High-Atlas Terroir",
    subtitle: "2,200 Meters Elevation",
    description:
      "Grown in pristine mountain soil fed by snowmelt from Mount Toubkal. High diurnal temperature swings force herbs to concentrate up to 40% more polyphenols and essential aromatic oils than lowland varieties.",
    stat: "+40% Antioxidant Density",
  },
  {
    number: "02",
    icon: Flame,
    title: "Terracotta Solar-Bed Drying",
    subtitle: "Zero Artificial Heat",
    description:
      "Leaves are laid upon unglazed terracotta tiles under the gentle High Atlas morning sun. The porous clay absorbs ambient moisture, allowing slow, low-temp curing that locks in vibrant color and essential flavors.",
    stat: "100% Raw Solar Cured",
  },
  {
    number: "03",
    icon: Sprout,
    title: "Ancestral Herbal Craft",
    subtitle: "Centuries of Berber Lore",
    description:
      "Hand-harvested by local women artisans who have preserved native botanical knowledge for generations. Every stem is inspected, whole-leaf graded, and packaged without crushing.",
    stat: "Whole-Leaf Hand Graded",
  },
];

export default function HeritageSplit() {
  const containerRef = useRef<HTMLDivElement>(null);
  const leftPinRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Pin the left sticky title on desktop scroll
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top 15%",
        end: "bottom 85%",
        pin: leftPinRef.current,
        pinSpacing: false,
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="heritage"
      ref={containerRef}
      className="relative py-28 px-4 sm:px-8 border-t border-white/5 bg-[#0e0b0a]"
    >
      {/* Background Subtle Glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-[#c26d47]/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Column: Pinned Story Header */}
        <div ref={leftPinRef} className="lg:col-span-5 space-y-6">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-[#d99b50] tracking-widest uppercase px-3 py-1.5 rounded-full bg-[#1c1815] border border-white/5">
            <Sparkles className="w-3.5 h-3.5 text-[#e5a93c]" />
            <span>OUR SANCTUARY ORIGINS</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#faf7f2] leading-[1.15]">
            Forged by Glacial Water, Sun & Mountain Wind.
          </h2>

          <p className="text-sm sm:text-base text-[#faf7f2]/70 leading-relaxed font-sans font-light">
            In the remote villages of the High Atlas, herbs are not cultivated in industrial fields—they are wild-foraged from rocky cliff sides where they have thrived naturally for thousands of years.
          </p>

          {/* Visual Showcase Card */}
          <div className="relative w-full h-56 sm:h-64 rounded-2xl overflow-hidden border border-white/10 shadow-2xl my-4">
            <Image
              src="/atlas-harvest.png"
              alt="High Atlas mountain wild herb harvest landscape"
              fill
              className="object-cover object-center transform group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0e0b0a] via-transparent to-transparent opacity-60" />
            <div className="absolute bottom-4 left-4 right-4 text-[10px] font-mono text-[#d99b50] glass-panel px-3 py-1.5 rounded-lg border border-white/10">
              HIGH ATLAS HARVEST REGION • MOUNT TOUBKAL PURE WATER
            </div>
          </div>

          <div className="pt-2 flex items-center gap-6 border-t border-white/10 text-xs font-mono text-[#faf7f2]/60">
            <div>
              <span className="block text-2xl font-serif text-[#e5a93c] font-bold">2,200m</span>
              <span>Atlas Altitude</span>
            </div>
            <div className="h-8 w-[1px] bg-white/10" />
            <div>
              <span className="block text-2xl font-serif text-[#c26d47] font-bold">0%</span>
              <span>Chemical Pesticides</span>
            </div>
          </div>
        </div>

        {/* Right Column: Scrubbing Story Cards */}
        <div className="lg:col-span-7 space-y-8">
          {storyCards.map((card, i) => {
            const Icon = card.icon;
            return (
              <motion.div
                key={card.number}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: false, margin: "-100px" }}
                transition={{ duration: 0.8, delay: i * 0.15 }}
                className="glass-card p-8 rounded-2xl relative group hover:border-[#c26d47]/40 transition-colors"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#c26d47]/20 to-[#d99b50]/20 flex items-center justify-center border border-[#c26d47]/30 text-[#e5a93c]">
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-xs font-mono text-[#d99b50] uppercase tracking-wider">
                        {card.subtitle}
                      </span>
                      <h3 className="font-serif text-xl sm:text-2xl text-[#faf7f2] font-medium">
                        {card.title}
                      </h3>
                    </div>
                  </div>
                  <span className="font-serif text-3xl font-bold text-white/10 group-hover:text-[#c26d47]/30 transition-colors">
                    {card.number}
                  </span>
                </div>

                <p className="text-sm text-[#faf7f2]/70 leading-relaxed font-light mb-6">
                  {card.description}
                </p>

                <div className="inline-block px-3.5 py-1.5 rounded-lg bg-[#c26d47]/10 text-[#d99b50] text-xs font-mono border border-[#c26d47]/20">
                  ⚡ {card.stat}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
