"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Mountain, Sun, TestTube, Package, Sparkles } from "lucide-react";

const processSteps = [
  {
    step: "01",
    title: "Dawn High-Altitude Harvesting",
    subtitle: "05:30 AM Peak Oil Window",
    icon: Mountain,
    image: "/atlas-harvest.png",
    text: "Artisanal harvesters clip whole stems during early morning hours before sun intensity evaporates volatile botanical oils.",
    highlight: "100% Hand-Grown",
  },
  {
    step: "02",
    title: "Terracotta Solar Curing",
    subtitle: "72 Hours Low-Temp Curing",
    icon: Sun,
    image: "/solar-drying.png",
    text: "Leaves dry slowly on porous terracotta tiles warmed by mountain solar heat. Zero industrial ovens, zero artificial dehydrators.",
    highlight: "Zero Dehydration Heat",
  },
  {
    step: "03",
    title: "Lab Purity & HPLC Testing",
    subtitle: "Certified Zero Residue",
    icon: TestTube,
    image: "/saffron-verbena.png",
    text: "Every 10kg micro-batch undergoes High-Performance Liquid Chromatography (HPLC) testing to certify zero heavy metals or pesticides.",
    highlight: "ECOCERT & USDA Pure",
  },
  {
    step: "04",
    title: "Biophotonic UV Jar Sealing",
    subtitle: "Violet Glass Protection",
    icon: Package,
    image: "/hero-herbs.png",
    text: "Encased in dark violet Miron-grade glass jars. Filters visible light spectrum while permitting nourishing infrared & violet rays.",
    highlight: "3-Year Shelf Bio-Power",
  },
];

export default function ProcessTimeline() {
  const targetRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const totalWidth = containerRef.current?.scrollWidth || 0;
      const windowWidth = window.innerWidth;

      gsap.to(containerRef.current, {
        x: () => -(totalWidth - windowWidth + 100),
        ease: "none",
        scrollTrigger: {
          trigger: targetRef.current,
          pin: true,
          scrub: 1,
          end: () => `+=${totalWidth}`,
          invalidateOnRefresh: true,
        },
      });
    }, targetRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="process" ref={targetRef} className="relative h-screen bg-[#080605] overflow-hidden flex flex-col justify-center">
      {/* Header */}
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-8 mb-8 z-10">
        <div className="inline-flex items-center gap-2 text-xs font-mono text-[#d99b50] tracking-widest uppercase px-3.5 py-1.5 rounded-full bg-[#1c1815] border border-white/5">
          <Sparkles className="w-3.5 h-3.5 text-[#e5a93c]" />
          <span>FOUR-STAGE ARTISANAL PROTOCOL</span>
        </div>
        <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#faf7f2] mt-3">
          From Mountain Peak to Violet Glass Jar
        </h2>
      </div>

      {/* Horizontal Scrub Track */}
      <div className="w-full overflow-hidden">
        <div ref={containerRef} className="flex gap-8 px-4 sm:px-8 w-max">
          {processSteps.map((s) => {
            const Icon = s.icon;
            return (
              <div
                key={s.step}
                className="w-[340px] sm:w-[420px] shrink-0 glass-card p-8 sm:p-10 rounded-3xl border border-white/10 relative space-y-6 flex flex-col justify-between"
              >
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#c26d47]/20 to-[#d99b50]/20 flex items-center justify-center border border-[#c26d47]/30 text-[#e5a93c]">
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="font-serif text-5xl font-bold text-white/10">
                      {s.step}
                    </span>
                  </div>

                  <div>
                    <span className="text-xs font-mono text-[#d99b50] tracking-wider uppercase block">
                      {s.subtitle}
                    </span>
                    <h3 className="font-serif text-2xl text-[#faf7f2] font-semibold mt-1">
                      {s.title}
                    </h3>
                  </div>

                  {/* Stage Image Showcase */}
                  <div className="relative w-full h-36 rounded-xl overflow-hidden border border-white/10 my-2">
                    <Image
                      src={s.image}
                      alt={s.title}
                      fill
                      className="object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0c0a09]/80 via-transparent to-transparent" />
                  </div>

                  <p className="text-sm text-[#faf7f2]/70 font-light leading-relaxed">
                    {s.text}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-[#e5a93c]">
                  <span>GUARANTEE</span>
                  <span className="px-3 py-1 rounded-full bg-[#e5a93c]/10 border border-[#e5a93c]/20">
                    {s.highlight}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
