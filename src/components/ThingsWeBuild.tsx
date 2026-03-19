"use client";

import { motion } from "framer-motion";
import { ArrowUpRight, Box, Code2, Cpu } from "lucide-react";

const projects = [
  {
    title: "LexiFlow AI",
    category: "Legal Tech",
    description: "Modular document analysis system for multi-state litigation workflows. Built on custom RAG layers.",
    tech: ["OpenAI", "Pinecone", "Next.js"],
    color: "#2F5BFF",
  },
  {
    title: "MailMinder",
    category: "Enterprise Automation",
    description: "Autonomous inbox triage system that handles 40% of tier-1 support across 500+ daily tickets.",
    tech: ["Python", "Azure", "Llama 3"],
    color: "#10b981",
  },
  {
    title: "Synapse Search",
    category: "Product Intelligence",
    description: "Real-time market analytics engine that identifies emerging trends using semantic vector mapping.",
    tech: ["ElasticSearch", "GPT-4o", "Vercel"],
    color: "#f59e0b",
  }
];

export default function ThingsWeBuild() {
  return (
    <section
      className="relative py-40 bg-foreground text-background overflow-hidden"
      style={{ position: "relative" }}
    >
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mb-32">
            <span className="text-accent text-xs font-bold uppercase tracking-[0.4em] mb-4 block">Archive 03 // Secret Lab</span>
            <h2 className="font-heading text-[clamp(2.5rem,8vw,7rem)] leading-[0.85] tracking-tighter uppercase mb-12">
                Things We Are <br /><span className="text-white">Building</span>
            </h2>
            <p className="text-white/40 text-xl max-w-2xl leading-relaxed">Confidential protocols currently in development. From document intelligence to autonomous operations.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              className="group relative h-[600px] flex flex-col justify-end p-10 rounded-[3rem] border border-white/5 hover:border-white/20 transition-all duration-700 bg-gradient-to-t from-black to-white/5"
            >
              <div className="absolute top-10 right-10 flex items-center gap-2 opacity-30 group-hover:opacity-100 transition-opacity">
                 <span className="text-[10px] font-bold uppercase tracking-widest">Confidential</span>
                 <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
              </div>

              <div className="relative z-10">
                 <div className="flex gap-2 mb-6">
                    {project.tech.map(t => (
                        <span key={t} className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[9px] uppercase font-bold tracking-widest text-white/40">{t}</span>
                    ))}
                 </div>
                 <span className="text-accent text-xs font-bold uppercase tracking-widest mb-4 block">{project.category}</span>
                 <h3 className="font-heading text-4xl mb-6 tracking-tight tracking-tighter group-hover:text-accent transition-colors">{project.title}</h3>
                 <p className="text-sm text-white/50 leading-relaxed mb-8 max-w-xs">{project.description}</p>
                 
                 <button className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest group-hover:gap-4 transition-all">
                    Explore Stack <ArrowUpRight className="w-4 h-4" />
                 </button>
              </div>

              {/* Blueprint Aesthetic Overlay */}
              <div className="absolute inset-x-0 bottom-0 h-[1px] bg-white/5 transition-all group-hover:bg-accent/40" />
              <div className="absolute inset-y-0 right-0 w-[1px] bg-white/5 transition-all group-hover:bg-accent/40" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Decorative Atmosphere */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-accent/5 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-64 h-64 bg-accent/10 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)", backgroundSize: "100px 100px" }} />
    </section>
  );
}
