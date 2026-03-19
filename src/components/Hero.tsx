"use client";

import { motion } from "framer-motion";
import { ArrowRight, Terminal } from "lucide-react";
import HeroScene from "./HeroScene";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-6 pt-20">
      <HeroScene />
      
      <div className="container relative z-10 mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8 border border-accent/20"
        >
          <span className="flex h-2 w-2 rounded-full bg-accent animate-pulse" />
          <span className="text-xs font-semibold uppercase tracking-widest text-accent">NCP Evolution v2.0</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="font-heading text-[clamp(2.5rem,10vw,8rem)] leading-[0.85] tracking-tight mb-8"
        >
          BUILD AI PRODUCTS<br />
          <span className="glow-text">WITHOUT</span> HEAVY CODING
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-[clamp(1rem,2vw,1.4rem)] text-foreground/60 max-width-[800px] mx-auto mb-12 leading-relaxed"
        >
          Transform your business logic into intelligent systems.<br />
          The premium productized studio for the AI-first era.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <button className="group relative px-10 py-5 bg-foreground text-background rounded-full font-bold overflow-hidden transition-all hover:scale-105 active:scale-95">
            <span className="relative z-10 flex items-center gap-2 uppercase tracking-wider text-sm">
              Start Your Project <ArrowRight className="w-4 h-4 group-hover:translate-x-2 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-out" />
          </button>
          
          <button className="flex items-center gap-3 px-8 py-5 rounded-full border border-foreground/10 hover:bg-foreground/5 transition-colors uppercase tracking-wider text-sm font-bold">
            <Terminal className="w-4 h-4" />
            View What We Build
          </button>
        </motion.div>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-30">
        <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Scroll to Explore</span>
        <div className="w-[1px] h-12 bg-foreground/20 relative overflow-hidden">
          <motion.div 
            animate={{ y: ["-100%", "100%"] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
            className="absolute top-0 left-0 w-full h-1/2 bg-accent shadow-[0_0_10px_var(--accent)]"
          />
        </div>
      </div>
    </section>
  );
}
