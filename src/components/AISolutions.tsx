"use client";

import { motion } from "framer-motion";
import { Globe, Layers, LineChart, MessageSquare, Monitor, Share2 } from "lucide-react";
import React, { useState } from "react";

const solutions = [
  {
    id: "websites",
    title: "AI Websites",
    description: "Responsive, conversion-focused websites with integrated AI search and personalization layers.",
    icon: Globe,
    tags: ["Personalization", "RAG", "Next.js"],
  },
  {
    id: "workflows",
    title: "Logic Workflows",
    description: "Optimizing team operations with custom-built internal tools and Zapier/Make automation.",
    icon: Layers,
    tags: ["Automation", "Optimization", "API"],
  },
  {
    id: "dashboards",
    title: "AI Dashboards",
    description: "Real-time data visualization driven by predictive models for actionable business insights.",
    icon: LineChart,
    tags: ["Data", "Predictive", "BI"],
  },
  {
    id: "agents",
    title: "Intelligent Agents",
    description: "Autonomous agents that handle customer support, lead gen, and complex data entry tasks.",
    icon: MessageSquare,
    tags: ["Agents", "Support", "Automation"],
  },
];

export default function AISolutions() {
  const [activeTab, setActiveTab] = useState(solutions[0].id);

  return (
    <section className="py-32 px-6 bg-foreground text-background">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row gap-20 items-center">
          {/* Left: Interactive Visualization */}
          <div className="flex-1 w-full relative aspect-square">
            <div className="absolute inset-0 flex items-center justify-center">
               <div className="w-[80%] h-[80%] border border-background/10 rounded-full animate-[spin_20s_linear_infinite]" />
               <div className="absolute w-[60%] h-[60%] border border-background/5 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
            </div>

            <div className="relative z-10 w-full h-full flex items-center justify-center">
                {solutions.map((s) => (
                    <motion.div
                        key={s.id}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ 
                            opacity: activeTab === s.id ? 1 : 0,
                            scale: activeTab === s.id ? 1 : 0.8,
                            y: activeTab === s.id ? 0 : 20
                        }}
                        className={`absolute inset-0 flex items-center justify-center p-12`}
                    >
                        <div className="w-full h-full glass-dark rounded-[3rem] p-12 flex flex-col items-center justify-center text-center border-accent/20">
                            <div className="w-20 h-20 rounded-3xl bg-accent flex items-center justify-center mb-8 shadow-[0_0_30px_rgba(47,91,255,0.4)]">
                                <s.icon className="w-10 h-10 text-white" />
                            </div>
                            <h3 className="font-heading text-4xl mb-6 uppercase tracking-tight">{s.title}</h3>
                            <div className="flex gap-3 flex-wrap justify-center">
                                {s.tags.map(t => (
                                    <span key={t} className="px-4 py-1 rounded-full border border-background/10 text-[10px] uppercase font-bold tracking-widest opacity-50">{t}</span>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>
            
            {/* Blueprint Grid Decor */}
            <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: "radial-gradient(circle at 2px 2px, white 1px, transparent 0)", backgroundSize: "40px 40px" }} />
          </div>

          {/* Right: Selection List */}
          <div className="flex-1 max-w-xl">
             <span className="text-accent text-xs font-bold uppercase tracking-[0.4em] mb-4 block">Module 02 // Infrastructure</span>
             <h2 className="font-heading text-[clamp(2.5rem,5vw,5rem)] leading-[0.9] tracking-tighter uppercase mb-12">
                Modular <br /><span className="glow-text text-accent">Solutions</span>
             </h2>

             <div className="space-y-4">
                {solutions.map((s) => (
                    <button
                        key={s.id}
                        onMouseEnter={() => setActiveTab(s.id)}
                        className={`w-full group text-left p-8 rounded-2xl border transition-all duration-300 ${
                            activeTab === s.id 
                            ? "bg-accent/10 border-accent/40 translate-x-4" 
                            : "border-transparent hover:border-background/10"
                        }`}
                    >
                        <div className="flex items-center justify-between">
                            <div>
                                <h4 className={`font-bold text-xl mb-2 transition-colors ${activeTab === s.id ? "text-accent" : "text-background"}`}>{s.title}</h4>
                                <p className={`text-sm max-w-sm transition-opacity duration-300 ${activeTab === s.id ? "opacity-60" : "opacity-30"}`}>{s.description}</p>
                            </div>
                            <Share2 className={`w-5 h-5 transition-all duration-300 ${activeTab === s.id ? "text-accent translate-x-0" : "opacity-0 -translate-x-4"}`} />
                        </div>
                    </button>
                ))}
             </div>
          </div>
        </div>
      </div>
    </section>
  );
}
