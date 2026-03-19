"use client";

import { motion } from "framer-motion";
import { ArrowRight, Calendar, ChevronDown, ChevronUp, Github, Instagram, Twitter } from "lucide-react";
import Link from "next/link";
import React, { useState } from "react";

export default function Footer() {
    const [openWorkshop, setOpenWorkshop] = useState(false);
  return (
    <footer className="pt-40 pb-20 px-6 bg-background overflow-hidden">
      <div className="container mx-auto">
        {/* CTA SECTION */}
        <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="relative p-20 md:p-32 rounded-[4rem] bg-foreground text-background text-center overflow-hidden mb-40 border border-white/5 shadow-[0_40px_100px_rgba(0,0,0,0.2)]"
        >
            <div className="relative z-10 max-w-4xl mx-auto">
                <h2 className="font-heading text-[clamp(2rem,7vw,7rem)] leading-[0.85] tracking-tighter uppercase mb-12">
                   Let's Build the <br /><span className="text-accent underline underline-offset-8">Future Logic</span>
                </h2>
                <p className="text-white/40 text-xl mb-16 max-w-2xl mx-auto">Ready to automate your workflows and scale your business with productized AI? The collective is waiting.</p>
                <button className="px-12 py-6 bg-white text-black rounded-full font-bold uppercase tracking-widest text-sm hover:bg-accent hover:text-white hover:scale-105 transition-all flex items-center gap-3 mx-auto">
                    Start Your Project <ArrowRight className="w-5 h-5" />
                </button>
            </div>

            {/* Background Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full bg-accent/10 blur-[150px] opacity-30" />
            <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: "radial-gradient(circle at center, white 1px, transparent 0)", backgroundSize: "40px 40px" }} />
        </motion.div>

        {/* FOOTER NAV */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-16 md:gap-8 mb-20">
            <div className="col-span-1 md:col-span-2">
                <div className="font-heading text-4xl tracking-tighter mb-8">NCP</div>
                <p className="text-foreground/40 max-w-xs text-sm leading-relaxed mb-8">Building the next era of intelligent products with no-code logic and AI Native systems.</p>
                <div className="flex gap-4">
                    <a href="#" className="w-10 h-10 rounded-full glass border border-foreground/5 flex items-center justify-center hover:bg-accent hover:text-white transition-all"><Twitter className="w-4 h-4" /></a>
                    <a href="#" className="w-10 h-10 rounded-full glass border border-foreground/5 flex items-center justify-center hover:bg-accent hover:text-white transition-all"><Instagram className="w-4 h-4" /></a>
                    <a href="#" className="w-10 h-10 rounded-full glass border border-foreground/5 flex items-center justify-center hover:bg-accent hover:text-white transition-all"><Github className="w-4 h-4" /></a>
                </div>
            </div>

            <div>
                <h4 className="font-black text-[10px] uppercase tracking-widest mb-10 opacity-30">Navigation</h4>
                <div className="space-y-4 text-[13px] font-bold uppercase tracking-widest flex flex-col">
                    <Link href="#" className="hover:text-accent transition-colors">
                        Solutions
                    </Link>

                    <Link href="#" className="hover:text-accent transition-colors">
                        Case Studies
                    </Link>

                    {/* n8n Workshop */}
                    <div className="flex flex-col">

                    {/* Trigger */}
                    <button
                        onClick={() => setOpenWorkshop(!openWorkshop)}
                        className="flex items-center w-full hover:text-accent transition-colors"
                    >
                        <span>N8N Workshop</span>

                        {openWorkshop ? (
                        <ChevronUp size={14} className="opacity-60" />
                        ) : (
                        <ChevronDown size={14} className="opacity-60" />
                        )}
                    </button>

                    {/* Dropdown (inline expand) */}
                    <div
                        className={`flex flex-col overflow-hidden transition-all duration-300 ${
                        openWorkshop ? "max-h-40 mt-2" : "max-h-0"
                        }`}
                    >
                        <Link
                        href="/n8n-workshop/day01"
                        className="flex items-center gap-2 pl-4 py-2 hover:text-accent transition-colors"
                        >
                        <Calendar size={14} className="opacity-50" />
                        Day 01
                        </Link>

                        <Link
                        href="/n8n-workshop/day02"
                        className="flex items-center gap-2 pl-4 py-2 hover:text-accent transition-colors"
                        >
                        <Calendar size={14} className="opacity-50" />
                        Day 02
                        </Link>
                    </div>
                    </div>

                    <Link href="#" className="hover:text-accent transition-colors">
                        Collective
                    </Link>

                    <Link href="#" className="hover:text-accent transition-colors">
                        Library
                    </Link>
                </div>
                {/* <ul className="space-y-4 text-[13px] font-bold uppercase tracking-widest">
                    <li><a href="#" className="hover:text-accent transition-colors">Solutions</a></li>
                    <li><a href="#" className="hover:text-accent transition-colors">Case Studies</a></li>
                    <li><a href="#" className="hover:text-accent transition-colors">Collective</a></li>
                    <li><a href="#" className="hover:text-accent transition-colors">Library</a></li>
                </ul> */}
            </div>

            <div>
                <h4 className="font-black text-[10px] uppercase tracking-widest mb-10 opacity-30">Legal</h4>
                <ul className="space-y-4 text-[13px] font-bold uppercase tracking-widest">
                    <li><a href="#" className="hover:text-accent transition-colors">Privacy Policy</a></li>
                    <li><a href="#" className="hover:text-accent transition-colors">Terms of Service</a></li>
                    <li><a href="#" className="hover:text-accent transition-colors">Cookie Policy</a></li>
                </ul>
            </div>
        </div>

        <div className="pt-12 border-t border-foreground/5 flex flex-col md:flex-row justify-between items-center gap-8">
            <span className="text-[10px] font-bold uppercase tracking-widest opacity-20">© 2026 No Code Productions. All rights reserved.</span>
            <div className="flex gap-12 font-bold text-[10px] uppercase tracking-widest opacity-20">
                <span>Designed by Antigravity IDE</span>
                <span>Production v2.0-Alpha</span>
            </div>
        </div>
      </div>
    </footer>
  );
}
