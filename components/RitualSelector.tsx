"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Sun, Sunset, Moon, Coffee, Sparkles, Clock, Thermometer, Droplets, HeartHandshake } from "lucide-react";

const rituals = [
  {
    id: "dawn",
    title: "Dawn Awakening",
    time: "07:00 AM — Morning Ritual",
    icon: Sun,
    tagline: "Vibrant Mental Clarity & Clean Vitality",
    blend: "Na'na Spearmint + Organic Honey Drops",
    temp: "88°C",
    steep: "3-4 Mins",
    vessel: "Traditional Hand-Hammered Moroccan Copper Pot",
    effect: "Awakens cognitive senses, aids morning hydration, replaces caffeine jitters with calm, sustained botanical energy.",
    color: "from-[#d99b50]/20 to-[#c26d47]/20",
    border: "border-[#d99b50]/40",
    accentText: "text-[#d99b50]",
  },
  {
    id: "midday",
    title: "Midday Renewal",
    time: "13:00 PM — Post-Lunch Cleansing",
    icon: Coffee,
    tagline: "Digestive Balance & Cellular Protection",
    blend: "Za'atar Wild Mountain Thyme + Lemon Zest",
    temp: "95°C",
    steep: "5 Mins",
    vessel: "Double-Walled Glass Goblet",
    effect: "Activates digestive enzymes, combats sluggishness after dining, delivers powerful antibacterial mountain carvacrol.",
    color: "from-[#c26d47]/20 to-[#e5a93c]/20",
    border: "border-[#c26d47]/40",
    accentText: "text-[#c26d47]",
  },
  {
    id: "sunset",
    title: "Sunset Twilight",
    time: "18:30 PM — Transition To Serenity",
    icon: Sunset,
    tagline: "Cortisol Reduction & Unwinding Tension",
    blend: "Louiza Lemon Verbena + Taliouine Saffron",
    temp: "90°C",
    steep: "6 Mins",
    vessel: "Unglazed Terracotta Teacup",
    effect: "Melts away evening stress, lowers heart rate variability, releases delicate notes of wild citrus blossom and saffron.",
    color: "from-[#e5a93c]/20 to-[#3a5343]/20",
    border: "border-[#e5a93c]/40",
    accentText: "text-[#e5a93c]",
  },
  {
    id: "night",
    title: "Sacred Deep Sleep",
    time: "22:00 PM — Restoration Protocol",
    icon: Moon,
    tagline: "Deep REM Induction & Muscle Relaxation",
    blend: "Babounj Golden Chamomile + Star Anise",
    temp: "92°C",
    steep: "7 Mins",
    vessel: "Ceramic Thermal Flask",
    effect: "Prepares neurotransmitters for restorative deep sleep, relaxes smooth muscle tissue, delivers gentle comforting warm warmth.",
    color: "from-[#3a5343]/20 to-[#16281e]/30",
    border: "border-[#3a5343]/40",
    accentText: "text-[#7da289]",
  },
];

export default function RitualSelector() {
  const [activeTab, setActiveTab] = useState("dawn");

  const activeRitual = rituals.find((r) => r.id === activeTab) || rituals[0];

  return (
    <section id="rituals" className="py-28 px-4 sm:px-8 bg-[#0a0807] relative border-t border-white/5">
      {/* Subtle Background Glow */}
      <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-[#e5a93c]/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-[#d99b50] tracking-widest uppercase px-3.5 py-1.5 rounded-full bg-[#1c1815] border border-white/5">
            <Sparkles className="w-3.5 h-3.5 text-[#e5a93c]" />
            <span>DAILY BOTANICAL CHRONOLOGY</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#faf7f2]">
            Curate Your Daily Restorative Ritual
          </h2>

          <p className="text-sm sm:text-base text-[#faf7f2]/70 font-light leading-relaxed">
            Align your herb consumption with your circadian rhythm. Select your time of day to discover the ideal infusion pairing.
          </p>
        </div>

        {/* Tab Buttons */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 max-w-4xl mx-auto">
          {rituals.map((r) => {
            const Icon = r.icon;
            const isActive = activeTab === r.id;
            return (
              <button
                key={r.id}
                onClick={() => setActiveTab(r.id)}
                className={`p-4 rounded-2xl border transition-all text-left space-y-2 relative overflow-hidden ${
                  isActive
                    ? "glass-panel border-[#c26d47] bg-[#1c1815] shadow-lg"
                    : "bg-[#120f0d] border-white/5 hover:border-white/15 opacity-70 hover:opacity-100"
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTabGlow"
                    className="absolute inset-0 bg-gradient-to-r from-[#c26d47]/10 to-[#e5a93c]/10 pointer-events-none"
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <div className="flex items-center justify-between">
                  <Icon className={`w-5 h-5 ${isActive ? r.accentText : "text-white/40"}`} />
                  <span className="text-[10px] font-mono text-[#faf7f2]/40">
                    {r.id.toUpperCase()}
                  </span>
                </div>
                <div className="font-serif text-base text-[#faf7f2] font-medium">{r.title}</div>
                <div className="text-[11px] font-mono text-[#d99b50] truncate">{r.time}</div>
              </button>
            );
          })}
        </div>

        {/* Tab Display Panel */}
        <div className="max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeRitual.id}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className={`p-8 sm:p-12 rounded-3xl glass-panel border ${activeRitual.border} bg-gradient-to-br ${activeRitual.color} space-y-8`}
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-6 border-b border-white/10">
                <div className="space-y-1">
                  <span className="text-xs font-mono text-[#d99b50] uppercase tracking-widest">
                    {activeRitual.time}
                  </span>
                  <h3 className="font-serif text-3xl text-[#faf7f2] font-semibold">
                    {activeRitual.title}
                  </h3>
                  <p className="text-sm text-[#faf7f2]/70 font-light italic">
                    "{activeRitual.tagline}"
                  </p>
                </div>

                <div className="px-5 py-3 rounded-2xl glass-card border-white/10 text-xs font-mono text-[#faf7f2] space-y-1">
                  <span className="text-[#d99b50] block text-[10px] uppercase">Master Blend</span>
                  <span className="font-medium text-[#e5a93c]">{activeRitual.blend}</span>
                </div>
              </div>

              {/* Ritual Metrics Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="p-5 rounded-2xl glass-card border-white/5 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#d99b50]">
                    <Thermometer className="w-4 h-4 text-[#c26d47]" />
                    <span>BREWING TEMP</span>
                  </div>
                  <div className="font-serif text-2xl font-bold text-[#faf7f2]">
                    {activeRitual.temp}
                  </div>
                  <p className="text-[11px] text-[#faf7f2]/60 font-light">
                    Preserves essential oils without scorching delicate leaves.
                  </p>
                </div>

                <div className="p-5 rounded-2xl glass-card border-white/5 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#d99b50]">
                    <Clock className="w-4 h-4 text-[#e5a93c]" />
                    <span>STEEP DURATION</span>
                  </div>
                  <div className="font-serif text-2xl font-bold text-[#faf7f2]">
                    {activeRitual.steep}
                  </div>
                  <p className="text-[11px] text-[#faf7f2]/60 font-light">
                    Optimal extraction time for maximum antioxidant density.
                  </p>
                </div>

                <div className="p-5 rounded-2xl glass-card border-white/5 space-y-2">
                  <div className="flex items-center gap-2 text-xs font-mono text-[#d99b50]">
                    <Droplets className="w-4 h-4 text-[#7da289]" />
                    <span>VESSEL SUGGESTION</span>
                  </div>
                  <div className="font-sans text-xs font-medium text-[#faf7f2] leading-tight pt-1">
                    {activeRitual.vessel}
                  </div>
                  <p className="text-[11px] text-[#faf7f2]/60 font-light">
                    Holds thermal equilibrium during extraction.
                  </p>
                </div>
              </div>

              {/* Wellness Outcome */}
              <div className="p-6 rounded-2xl bg-[#0c0a09]/80 border border-white/10 flex items-start gap-4">
                <div className="p-3 rounded-xl bg-[#c26d47]/20 text-[#e5a93c] shrink-0">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <div className="space-y-1">
                  <span className="text-xs font-mono text-[#d99b50] uppercase tracking-wider">
                    Expected Body & Mind Effect
                  </span>
                  <p className="text-sm text-[#faf7f2]/80 font-light leading-relaxed">
                    {activeRitual.effect}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
