"use client";

import { motion } from "framer-motion";
import { Book, Layout, Library, Package, Settings, Smartphone } from "lucide-react";
import React from "react";

const modules = [
  { title: "Stack Architect", icon: Layout, tag: "System v1.0" },
  { title: "Blueprint v1", icon: Package, tag: "Essential" },
  { title: "Platforms", icon: Smartphone, tag: "Omni-channel" },
  { title: "Logic Snippets", icon: Settings, tag: "Optimized" },
  { title: "Resource Bank", icon: Library, tag: "500+ Assets" },
  { title: "Protocol Library", icon: Book, tag: "Enterprise" },
];

export default function Infrastructure() {
  return (
    <section className="py-16 sm:py-24 lg:py-32 px-4 sm:px-6 bg-background relative overflow-hidden">
      <div className="container mx-auto relative">
        
        {/* Header */}
        <div className="flex flex-col items-center text-center mb-16 sm:mb-20 lg:mb-24">
          <span className="text-accent text-[10px] sm:text-xs font-bold uppercase tracking-[0.3em] sm:tracking-[0.4em] mb-3 sm:mb-4 block">
            Module 05 // Assets
          </span>

          <h2 className="font-heading text-[clamp(2rem,8vw,6rem)] leading-[0.9] tracking-tighter uppercase mb-6 sm:mb-8">
            Infrastructure <br />
            <span className="text-accent">Library</span>
          </h2>

          <p className="text-foreground/40 text-sm sm:text-base lg:text-lg max-w-xl sm:max-w-2xl">
            A curated ecosystem of modular blocks, system blueprints, and logic protocols designed for rapid AI deployment.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {modules.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="group flex items-center gap-4 sm:gap-6 lg:gap-8 p-5 sm:p-7 lg:p-10 rounded-3xl border border-foreground/5 hover:border-accent/40 bg-white shadow-sm hover:shadow-xl transition-all"
            >
              {/* Icon */}
              <div className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 rounded-xl sm:rounded-2xl bg-accent-muted flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all">
                <m.icon className="w-5 h-5 sm:w-6 sm:h-6 lg:w-7 lg:h-7" />
              </div>

              {/* Text */}
              <div>
                <span className="text-[8px] sm:text-[9px] font-bold uppercase tracking-widest text-accent mb-1 sm:mb-2 block opacity-60">
                  {m.tag}
                </span>
                <h3 className="font-heading text-base sm:text-lg lg:text-xl uppercase tracking-tighter group-hover:text-accent transition-colors">
                  {m.title}
                </h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Decorative Blur */}
      <div className="absolute top-1/2 left-0 w-64 sm:w-80 lg:w-96 h-64 sm:h-80 lg:h-96 bg-accent/5 rounded-full blur-[100px] sm:blur-[120px] -translate-x-1/2 -translate-y-1/2 pointer-events-none" />
    </section>
  );
}