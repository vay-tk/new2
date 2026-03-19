"use client";

import { motion } from "framer-motion";
import { Users, Globe2, Rocket, ShieldCheck } from "lucide-react";
import React from "react";

const stats = [
  { label: "Elite Builders", value: "5,000+", icon: Users },
  { label: "AI Products", value: "200+", icon: Rocket },
  { label: "Global Reach", value: "40+", icon: Globe2 },
  { label: "Logic Security", value: "99.9%", icon: ShieldCheck },
];

export default function Collective() {
  return (
    <section className="py-32 px-6 bg-background">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            <div className="max-w-xl">
                 <span className="text-accent text-xs font-bold uppercase tracking-[0.4em] mb-4 block">Module 04 // Network</span>
                 <h2 className="font-heading text-[clamp(2.5rem,5vw,5rem)] leading-[0.9] tracking-tighter uppercase mb-8">
                    The Builder <br /><span className="text-accent">Collective</span>
                 </h2>
                 <p className="text-foreground/50 text-xl leading-relaxed mb-12">
                    We're not just a studio; we're a global node of AI engineers and architects. Join the ecosystem where elite builders collaborate on the next wave of intelligence.
                 </p>
                 
                 <div className="flex flex-wrap gap-4">
                    <button className="px-8 py-4 bg-foreground text-background rounded-full font-bold text-xs uppercase tracking-widest hover:bg-accent transition-colors">Join Collective</button>
                    <button className="px-8 py-4 rounded-full border border-foreground/10 hover:bg-foreground/5 font-bold text-xs uppercase tracking-widest transition-colors">View Directory</button>
                 </div>
            </div>

            <div className="grid grid-cols-2 gap-6">
                {stats.map((stat, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: i * 0.1 }}
                        className="p-10 rounded-[2.5rem] glass border border-foreground/5 hover:border-accent/20 transition-all group"
                    >
                        <stat.icon className="w-8 h-8 text-accent mb-6 group-hover:scale-110 transition-transform" />
                        <h3 className="font-heading text-4xl mb-2 tracking-tighter uppercase">{stat.value}</h3>
                        <p className="text-[10px] font-bold uppercase tracking-widest text-foreground/40">{stat.label}</p>
                    </motion.div>
                ))}
            </div>
        </div>
      </div>
    </section>
  );
}
