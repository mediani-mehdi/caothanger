"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { Sparkles, Check, RefreshCw, ShoppingBag, ArrowRight, Compass, ShieldCheck } from "lucide-react";

type Question = {
  id: number;
  title: string;
  subtitle: string;
  options: {
    label: string;
    sublabel: string;
    targetHerb: "mint" | "thyme" | "saffron" | "verbena";
    icon: string;
  }[];
};

const questions: Question[] = [
  {
    id: 1,
    title: "What is your primary wellness objective right now?",
    subtitle: "Select the state of mind and body you wish to cultivate.",
    options: [
      {
        label: "Restful Deep Sleep & Unwinding",
        sublabel: "Lowering evening cortisol and inducing quiet mind state",
        targetHerb: "verbena",
        icon: "🌙",
      },
      {
        label: "Sharp Morning Focus & Vitality",
        sublabel: "Clean cognitive energy without caffeinated jitters",
        targetHerb: "mint",
        icon: "🌱",
      },
      {
        label: "Immune Protection & Resilience",
        sublabel: "Strengthening respiratory health and cellular defense",
        targetHerb: "thyme",
        icon: "🛡️",
      },
      {
        label: "Emotional Radiance & Serotonin Lift",
        sublabel: "Sustained mood elevation and golden inner warmth",
        targetHerb: "saffron",
        icon: "✨",
      },
    ],
  },
  {
    id: 2,
    title: "When do you feel your energy dip most significantly?",
    subtitle: "Understanding your circadian rhythm helps pin optimal extraction timing.",
    options: [
      {
        label: "Morning Sluggishness (7:00 AM - 10:00 AM)",
        sublabel: "Difficulty awakening fully or starting the day",
        targetHerb: "mint",
        icon: "☀️",
      },
      {
        label: "Post-Lunch Lethargy (1:00 PM - 3:00 PM)",
        sublabel: "Heavy stomach feeling and afternoon brain fog",
        targetHerb: "thyme",
        icon: "🍃",
      },
      {
        label: "Late Afternoon Fatigue (4:00 PM - 6:00 PM)",
        sublabel: "Work exhaustion and tension buildup in shoulders",
        targetHerb: "saffron",
        icon: "🌇",
      },
      {
        label: "Nighttime Restlessness (10:00 PM - Midnight)",
        sublabel: "Overactive thoughts keeping you awake in bed",
        targetHerb: "verbena",
        icon: "🕯️",
      },
    ],
  },
  {
    id: 3,
    title: "Which aromatic profile draws your senses?",
    subtitle: "Your innate taste preferences mirror what your body seeks.",
    options: [
      {
        label: "Crisp Spearmint & Cooling Botanicals",
        sublabel: "Fresh, invigorating, and sweet green leaves",
        targetHerb: "mint",
        icon: "🌿",
      },
      {
        label: "Sun-Baked Pine, Thyme & Earthy Clay",
        sublabel: "Robust, savory, and warming mountain air",
        targetHerb: "thyme",
        icon: "⛰️",
      },
      {
        label: "Honey Blossom & Crimson Saffron Threads",
        sublabel: "Delicate, floral, and luxurious golden nectar",
        targetHerb: "saffron",
        icon: "🌺",
      },
      {
        label: "Zesty Lemon Verbena & Soft Citrus Mist",
        sublabel: "Bright, relaxing, and soothing citrus blossom",
        targetHerb: "verbena",
        icon: "🍋",
      },
    ],
  },
];

const matchResults = {
  mint: {
    name: "Na'na Al-Maghribi",
    subtitle: "High Atlas Spearmint Reserve",
    matchPercentage: "98%",
    elevation: "1,950m Altitude",
    image: "/hero-herbs.png",
    accentColor: "#7da289",
    summary:
      "Your profile aligns perfectly with our high-altitude spearmint. Naturally rich in menthol essential oils, it provides clean, jitter-free cognitive clarity and calms morning stomach tension.",
    brewing: "Steep 2g at 88°C for 4 minutes. Ideal for early morning focus or post-meal refreshment.",
  },
  thyme: {
    name: "Za'atar Al-Jabali",
    subtitle: "Wild Mountain Thyme",
    matchPercentage: "96%",
    elevation: "2,400m Altitude",
    image: "/atlas-harvest.png",
    accentColor: "#c26d47",
    summary:
      "Your body is calling for high-carvacrol mountain thyme. Foraged off High Atlas cliff faces, this raw botanical fortifies your immune reserve and restores digestive equilibrium.",
    brewing: "Steep 2g at 95°C for 5 minutes. Best consumed during midday or when feeling early fatigue.",
  },
  saffron: {
    name: "Za'faran Taliouine",
    subtitle: "High-Atlas Red Gold Saffron",
    matchPercentage: "99%",
    elevation: "1,800m Altitude",
    image: "/saffron-verbena.png",
    accentColor: "#e5a93c",
    summary:
      "Your sensory profile matches pure Taliouine red saffron. Concentrated in crocin and safranal, a few threads infused in hot water produce a glowing golden elixir that elevates mood and releases deep stress.",
    brewing: "Infuse 4-5 threads at 90°C for 6 minutes. Perfect for late afternoon tranquility.",
  },
  verbena: {
    name: "Louiza Royale",
    subtitle: "Imperial Lemon Verbena",
    matchPercentage: "97%",
    elevation: "2,100m Altitude",
    image: "/solar-drying.png",
    accentColor: "#d99b50",
    summary:
      "Your lifestyle calls for whole-leaf Imperial Lemon Verbena. Revered for centuries in Morocco, its citrus essential oils lower nervous tension and usher in deep, restorative REM sleep.",
    brewing: "Steep 3 whole leaves at 90°C for 7 minutes before bedtime.",
  },
};

export default function HerbMatchmaker() {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [result, setResult] = useState<keyof typeof matchResults | null>(null);

  const handleSelectOption = (targetHerb: "mint" | "thyme" | "saffron" | "verbena") => {
    const updatedAnswers = [...answers, targetHerb];
    setAnswers(updatedAnswers);

    if (currentStep < questions.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Calculate most frequent herb
      const counts: Record<string, number> = {};
      updatedAnswers.forEach((h) => (counts[h] = (counts[h] || 0) + 1));
      let topHerb = targetHerb;
      let maxCount = 0;
      Object.entries(counts).forEach(([herb, count]) => {
        if (count > maxCount) {
          maxCount = count;
          topHerb = herb as any;
        }
      });
      setResult(topHerb as keyof typeof matchResults);
    }
  };

  const handleReset = () => {
    setCurrentStep(0);
    setAnswers([]);
    setResult(null);
  };

  return (
    <section id="matchmaker" className="py-28 px-4 sm:px-8 bg-[#0c0a09] relative border-t border-white/5">
      {/* Background Amber Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[450px] bg-[#c26d47]/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-5xl mx-auto space-y-12 relative z-10">
        {/* Header */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-[#d99b50] tracking-widest uppercase px-3.5 py-1.5 rounded-full bg-[#1c1815] border border-white/5">
            <Compass className="w-3.5 h-3.5 text-[#e5a93c]" />
            <span>AI BOTANICAL PRESCRIBER</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#faf7f2]">
            Discover Your Matched Mountain Elixir
          </h2>

          <p className="text-sm sm:text-base text-[#faf7f2]/70 font-light leading-relaxed">
            Answer 3 quick questions about your daily rhythm and wellness priorities. Our botanical algorithm will match you with your optimal High Atlas herb.
          </p>
        </div>

        {/* Quiz Box */}
        <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-white/10 shadow-[0_25px_80px_rgba(0,0,0,0.7)] bg-[#120f0d]/90 relative overflow-hidden">
          <AnimatePresence mode="wait">
            {!result ? (
              <motion.div
                key={currentStep}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="space-y-8"
              >
                {/* Progress bar */}
                <div className="flex items-center justify-between text-xs font-mono text-[#d99b50]">
                  <span>QUESTION {currentStep + 1} OF 3</span>
                  <span>{Math.round(((currentStep + 1) / 3) * 100)}% COMPLETED</span>
                </div>

                <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <motion.div
                    className="h-full bg-gradient-to-r from-[#c26d47] to-[#e5a93c]"
                    initial={{ width: `${(currentStep / 3) * 100}%` }}
                    animate={{ width: `${((currentStep + 1) / 3) * 100}%` }}
                    transition={{ duration: 0.4 }}
                  />
                </div>

                <div className="space-y-2">
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#faf7f2] font-medium">
                    {questions[currentStep].title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#faf7f2]/60 font-light">
                    {questions[currentStep].subtitle}
                  </p>
                </div>

                {/* Options Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {questions[currentStep].options.map((option, idx) => (
                    <motion.button
                      key={idx}
                      whileHover={{ scale: 1.02, backgroundColor: "rgba(194, 109, 71, 0.12)" }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleSelectOption(option.targetHerb)}
                      className="p-5 rounded-2xl bg-white/5 border border-white/10 text-left transition-colors flex items-start gap-4 group"
                    >
                      <span className="text-2xl p-2 rounded-xl bg-white/5 shrink-0 group-hover:scale-110 transition-transform">
                        {option.icon}
                      </span>
                      <div className="space-y-1">
                        <div className="font-serif text-base text-[#faf7f2] font-semibold group-hover:text-[#e5a93c] transition-colors">
                          {option.label}
                        </div>
                        <div className="text-xs text-[#faf7f2]/60 font-light leading-relaxed">
                          {option.sublabel}
                        </div>
                      </div>
                    </motion.button>
                  ))}
                </div>
              </motion.div>
            ) : (
              /* Quiz Result Display */
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="space-y-8"
              >
                <div className="flex flex-col md:flex-row gap-8 items-center">
                  <div className="relative w-full md:w-64 h-64 rounded-2xl overflow-hidden border border-white/15 shrink-0 shadow-2xl">
                    <Image
                      src={matchResults[result].image}
                      alt={matchResults[result].name}
                      fill
                      className="object-cover object-center"
                    />
                    <div className="absolute top-3 left-3 px-3 py-1 rounded-full glass-panel text-[10px] font-mono text-[#e5a93c] border border-white/10">
                      {matchResults[result].matchPercentage} BOTANICAL MATCH
                    </div>
                  </div>

                  <div className="space-y-4 text-left">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#c26d47]/20 text-[#e5a93c] text-xs font-mono border border-[#c26d47]/30">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>YOUR CUSTOM PRESCRIBED HERB</span>
                    </div>

                    <div>
                      <span className="text-xs font-mono text-[#d99b50] block uppercase tracking-wider">
                        {matchResults[result].subtitle} • {matchResults[result].elevation}
                      </span>
                      <h3 className="font-serif text-3xl sm:text-4xl text-[#faf7f2] font-bold">
                        {matchResults[result].name}
                      </h3>
                    </div>

                    <p className="text-xs sm:text-sm text-[#faf7f2]/80 leading-relaxed font-light">
                      {matchResults[result].summary}
                    </p>

                    <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-xs font-mono text-[#faf7f2]/90 space-y-1">
                      <span className="text-[#e5a93c] block text-[10px] uppercase font-bold">
                        Tailored Extraction Protocol
                      </span>
                      <span>{matchResults[result].brewing}</span>
                    </div>

                    <div className="flex flex-wrap gap-4 pt-2">
                      <motion.a
                        whileHover={{ scale: 1.03 }}
                        whileTap={{ scale: 0.97 }}
                        href="#collection"
                        className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#c26d47] to-[#e5a93c] text-[#0c0a09] font-medium text-xs uppercase tracking-widest flex items-center gap-2 shadow-lg"
                      >
                        <ShoppingBag className="w-4 h-4" />
                        <span>Add Prescribed Jar To Box</span>
                      </motion.a>

                      <button
                        onClick={handleReset}
                        className="px-5 py-3.5 rounded-xl glass-panel border border-white/15 text-[#faf7f2] font-medium text-xs uppercase tracking-widest flex items-center gap-2 hover:border-[#c26d47] transition-colors"
                      >
                        <RefreshCw className="w-3.5 h-3.5 text-[#d99b50]" />
                        <span>Retake Prescriber</span>
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
