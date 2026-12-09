"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, Compass, ShieldCheck, Sun } from "lucide-react";

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageWrapperRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Parallax zoom and clip-path reveal of hero image on scroll
      gsap.to(imageWrapperRef.current, {
        scale: 0.92,
        borderRadius: "32px",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 1,
        },
      });

      // Text scrub upward transition
      gsap.to(titleRef.current, {
        y: -40,
        opacity: 0.6,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "70% top",
          scrub: 0.5,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen pt-32 pb-20 px-4 sm:px-8 flex flex-col justify-between overflow-hidden bg-radial-glow"
    >
      {/* Background ambient lighting accents */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-[#c26d47]/20 to-[#e5a93c]/15 rounded-full blur-[140px] pointer-events-none -z-10" />

      {/* Top Banner Tag */}
      <div ref={badgeRef} className="max-w-7xl mx-auto w-full mb-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="inline-flex items-center gap-3 px-4 py-2 rounded-full glass-card border-white/10 text-xs font-mono text-[#d99b50]"
        >
          <Sun className="w-3.5 h-3.5 text-[#e5a93c] animate-spin-slow" />
          <span>EST. 1894 • HIGH ATLAS MOUNTAIN BOTANICAL PRESERVE</span>
        </motion.div>
      </div>

      {/* Hero Typography */}
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-end z-10 mb-12">
        <div className="lg:col-span-8 space-y-6">
          <motion.h1
            ref={titleRef}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-serif text-4xl sm:text-6xl md:text-7xl font-semibold tracking-tight text-[#faf7f2] leading-[1.08]"
          >
            Sacred Moroccan Flora. <br />
            <span className="text-gold-gradient italic font-normal">
              Restorative Mountain Alchemy.
            </span>
          </motion.h1>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-sm sm:text-base text-[#faf7f2]/70 leading-relaxed font-sans font-light"
          >
            Hand-harvested at 2,200 meters in the High Atlas peaks. Ancient solar-dried mint, wild mountain thyme, and raw saffron crafted for deep restoration and serene living.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <a
              href="#collection"
              className="px-7 py-3.5 rounded-full bg-[#faf7f2] text-[#0c0a09] font-medium text-xs uppercase tracking-widest hover:bg-[#e5a93c] transition-colors flex items-center gap-2 group shadow-xl"
            >
              <span>Explore Reserve</span>
              <ArrowDownRight className="w-4 h-4 transition-transform duration-300 group-hover:rotate-45" />
            </a>

            <a
              href="#heritage"
              className="px-6 py-3.5 rounded-full glass-panel border-white/15 text-[#faf7f2] font-medium text-xs uppercase tracking-widest hover:border-[#c26d47] transition-colors flex items-center gap-2"
            >
              <Compass className="w-4 h-4 text-[#d99b50]" />
              <span>Our Heritage</span>
            </a>
          </motion.div>
        </div>
      </div>

      {/* Hero Visual Imagery Showcase */}
      <div className="max-w-7xl mx-auto w-full relative">
        <div
          ref={imageWrapperRef}
          className="relative w-full h-[520px] sm:h-[620px] rounded-2xl overflow-hidden border border-white/10 shadow-[0_30px_100px_rgba(0,0,0,0.8)]"
        >
          <Image
            src="/hero-herbs.png"
            alt="Studio photography of wild Moroccan herbs, mint, and saffron"
            fill
            priority
            className="object-cover object-center transform scale-105 transition-transform duration-1000 hover:scale-100"
          />

          {/* Overlay Gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c0a09] via-transparent to-transparent opacity-80" />

          {/* Floating Badges inside Hero Image */}
          <div className="absolute bottom-6 left-6 right-6 flex flex-wrap items-center justify-between gap-4">
            <div className="glass-panel px-5 py-3 rounded-xl flex items-center gap-3 backdrop-blur-md">
              <div className="w-3 h-3 rounded-full bg-[#c26d47] animate-ping" />
              <span className="text-xs font-mono text-[#faf7f2]/90">
                WILD-HARVESTED: AUGUST 2026 BATCH
              </span>
            </div>

            <div className="hidden sm:flex items-center gap-6 glass-panel px-6 py-3 rounded-xl text-xs font-mono text-[#faf7f2]/80">
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#e5a93c]" /> 100% PURE ORGANIC
              </span>
              <span className="text-white/30">•</span>
              <span>2,200M HIGH ATLAS ELEVATION</span>
              <span className="text-white/30">•</span>
              <span className="text-[#d99b50]">SOLAR DRIED</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
