"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { Brain, Cpu, Database, Network, PenTool, Zap } from "lucide-react";
import React, { useRef } from "react";

const cards = [
  {
    title: "AI Psychology",
    description: "Mastering the cognitive bridge between human intent and machine logic.",
    icon: Brain,
    span: "md:col-span-2 md:row-span-2",
  },
  {
    title: "LLM Stack",
    description: "Deep integration with GPT-4, Claude and open-source models.",
    icon: Cpu,
    span: "md:col-span-1 md:row-span-1",
  },
  {
    title: "Prompting",
    description: "Advanced techniques for high-fidelity enterprise outputs.",
    icon: PenTool,
    span: "md:col-span-1 md:row-span-1",
  },
  {
    title: "Automation",
    description: "Building resilient backends with Make and Zapier ecosystem.",
    icon: Zap,
    span: "md:col-span-1 md:row-span-2",
  },
  {
    title: "No-Code Dev",
    description: "Full-stack rapid prototyping without traditional friction.",
    icon: Database,
    span: "md:col-span-1 md:row-span-1",
  },
  {
    title: "AI Agents",
    description: "Architecting autonomous agents for complex business workflows.",
    icon: Network,
    span: "md:col-span-2 md:row-span-1",
  },
];

function BentoCard({ card }: { card: typeof cards[0] }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["10deg", "-10deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-10deg", "10deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: "preserve-3d",
      }}
      className={`${card.span} relative group bg-white border border-foreground/5 rounded-3xl p-8 transition-colors hover:border-accent/40 overflow-hidden shadow-sm hover:shadow-xl`}
    >
      <div style={{ transform: "translateZ(50px)" }} className="relative z-10">
        <div className="w-12 h-12 rounded-2xl bg-accent-muted flex items-center justify-center text-accent mb-6 group-hover:scale-110 transition-transform">
          <card.icon className="w-6 h-6" />
        </div>
        <h3 className="font-heading text-xl mb-3 uppercase tracking-tighter tracking-tight">{card.title}</h3>
        <p className="text-sm text-foreground/40 leading-relaxed">{card.description}</p>
      </div>
      
      {/* Glow Effect */}
      <motion.div 
        className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
        style={{
            background: "radial-gradient(circle at center, var(--color-accent-muted), transparent 70%)"
        }}
      />
    </motion.div>
  );
}

export default function BuildersMaster() {
  return (
    <section className="py-32 px-6 bg-background">
      <div className="container mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
            <div className="max-w-xl">
                <span className="text-accent text-xs font-bold uppercase tracking-[0.4em] mb-4 block">Module 01 // Capabilities</span>
                <h2 className="font-heading text-[clamp(2rem,5vw,4rem)] leading-[0.9] tracking-tighter uppercase mb-6">
                    What Builders <br /><span className="text-accent">Master</span> at NCP
                </h2>
                <p className="text-foreground/50 text-lg">Beyond coding. Learn the technical logic and human psychology required to build the future of intelligence.</p>
            </div>
            <div className="flex gap-4">
                <div className="px-6 py-4 rounded-full glass border border-accent/10 flex items-center gap-3">
                    <span className="font-bold text-xs uppercase tracking-widest text-accent">Active Collective</span>
                    <span className="text-xl font-heading">5K+</span>
                </div>
            </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-3 gap-6 perspective">
          {cards.map((card, i) => (
            <BentoCard key={i} card={card} />
          ))}
        </div>
      </div>
    </section>
  );
}
