"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, CheckCircle2, Mail, Shield, Share2, Globe } from "lucide-react";

export default function FooterCTA() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
    }
  };

  return (
    <footer id="subscribe" className="relative bg-[#080605] pt-28 pb-12 px-4 sm:px-8 overflow-hidden border-t border-white/10">
      {/* Background Amber Radial */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-gradient-to-t from-[#c26d47]/20 via-[#e5a93c]/10 to-transparent rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-24 relative z-10">
        {/* Subscription Ritual Box Banner */}
        <div className="rounded-3xl p-8 sm:p-14 glass-panel border border-[#c26d47]/40 bg-gradient-to-br from-[#1a1411] via-[#120e0c] to-[#0c0a09] shadow-[0_30px_90px_rgba(0,0,0,0.8)] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#d99b50]/10 rounded-full blur-[100px] pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 text-xs font-mono text-[#d99b50] tracking-widest uppercase px-3.5 py-1.5 rounded-full bg-[#1c1815] border border-white/10">
                <Sparkles className="w-3.5 h-3.5 text-[#e5a93c]" />
                <span>SEASONAL MOUNTAIN HARVEST SUBSCRIPTION</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-5xl font-semibold text-[#faf7f2] leading-tight">
                Receive the High Atlas Harvest Every 30 Days.
              </h2>

              <p className="text-sm sm:text-base text-[#faf7f2]/70 font-light leading-relaxed">
                Join our private botanical circle. Each seasonal box includes 3 freshly hand-packed jars of rare mountain herbs, a hand-hammered brass infuser, and custom brewing notes.
              </p>

              <div className="flex flex-wrap gap-4 text-xs font-mono text-[#faf7f2]/70 pt-2">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#e5a93c]" /> Free Worldwide Express Shipping
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-[#c26d47]" /> Pause or Cancel Anytime
                </span>
              </div>
            </div>

            {/* Newsletter Input Box */}
            <div className="lg:col-span-5 space-y-4">
              {subscribed ? (
                <motion.div
                  initial={{ scale: 0.9, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="p-6 rounded-2xl bg-[#c26d47]/20 border border-[#c26d47]/50 text-center space-y-2"
                >
                  <CheckCircle2 className="w-8 h-8 text-[#e5a93c] mx-auto" />
                  <h4 className="font-serif text-xl text-[#faf7f2]">Welcome to Makhzen Sanctuary</h4>
                  <p className="text-xs text-[#faf7f2]/70 font-light">
                    Your seasonal harvest invitation code has been sent to <span className="text-[#e5a93c] font-mono">{email}</span>.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-[#d99b50] uppercase tracking-wider block">
                      Request Private Membership
                    </label>
                    <div className="relative">
                      <Mail className="w-5 h-5 text-white/40 absolute left-4 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter your email address..."
                        className="w-full pl-12 pr-4 py-4 rounded-xl bg-white/5 border border-white/10 text-sm text-[#faf7f2] placeholder-white/30 focus:outline-none focus:border-[#c26d47] transition-colors"
                      />
                    </div>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit"
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-[#c26d47] via-[#d99b50] to-[#e5a93c] text-[#0c0a09] font-medium text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-xl"
                  >
                    <span>Reserve Monthly Box — $85/Mo</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Footer Navigation */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-12 border-t border-white/10 text-xs text-[#faf7f2]/70">
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-[#c26d47] flex items-center justify-center font-serif text-[#0c0a09] font-bold">
                M
              </div>
              <span className="font-serif text-lg font-bold tracking-wider text-[#faf7f2]">
                MAKHZEN BOTANICALS
              </span>
            </div>
            <p className="text-xs text-[#faf7f2]/60 font-light leading-relaxed">
              Curators of wild-harvested High Atlas flora, solar-cured herbs, and restorative ancient elixirs for the health-conscious mind.
            </p>
            <div className="flex items-center gap-4 text-[#d99b50]">
              <a href="#" className="hover:text-white transition-colors" aria-label="Instagram">
                <Share2 className="w-4 h-4" />
              </a>
              <a href="#" className="hover:text-white transition-colors" aria-label="Global Website">
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="md:col-span-2 space-y-3 font-mono">
            <div className="text-white font-bold uppercase tracking-wider text-[11px]">Explore</div>
            <ul className="space-y-2">
              <li><a href="#heritage" className="hover:text-[#e5a93c] transition-colors">Our Origins</a></li>
              <li><a href="#collection" className="hover:text-[#e5a93c] transition-colors">Botanical Reserve</a></li>
              <li><a href="#rituals" className="hover:text-[#e5a93c] transition-colors">Daily Rituals</a></li>
              <li><a href="#process" className="hover:text-[#e5a93c] transition-colors">Craft Process</a></li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3 font-mono">
            <div className="text-white font-bold uppercase tracking-wider text-[11px]">Certifications</div>
            <ul className="space-y-2">
              <li className="flex items-center gap-2"><Shield className="w-3.5 h-3.5 text-[#e5a93c]" /> USDA Organic</li>
              <li className="flex items-center gap-2"><Shield className="w-3.5 h-3.5 text-[#e5a93c]" /> ECOCERT Bio-Certified</li>
              <li className="flex items-center gap-2"><Shield className="w-3.5 h-3.5 text-[#e5a93c]" /> High Atlas Fair Trade</li>
              <li className="flex items-center gap-2"><Shield className="w-3.5 h-3.5 text-[#e5a93c]" /> Miron Violet Glass</li>
            </ul>
          </div>

          <div className="md:col-span-3 space-y-3 font-mono">
            <div className="text-white font-bold uppercase tracking-wider text-[11px]">Sanctuary HQ</div>
            <p className="text-[11px] text-[#faf7f2]/60 leading-relaxed font-sans">
              Makhzen Botanical Estate<br />
              High Atlas Valley, Region of Imlil 42150<br />
              Kingdom of Morocco
            </p>
            <div className="text-[10px] text-[#d99b50]">
              concierge@makhzenbotanicals.ma
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-[#faf7f2]/40 gap-4">
          <div>© {new Date().getFullYear()} MAKHZEN BOTANICALS MOROCCO. ALL RIGHTS RESERVED.</div>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Botanical Reserve</a>
            <a href="#" className="hover:text-white transition-colors">Lab Certificate Directory</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
