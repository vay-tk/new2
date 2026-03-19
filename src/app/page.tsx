"use client";

import { useState } from "react";
import { Calendar, ChevronDown, ChevronUp, Menu, X } from "lucide-react";

import Hero from "@/components/Hero";
import BuildersMaster from "@/components/BuildersMaster";
import AISolutions from "@/components/AISolutions";
import ThingsWeBuild from "@/components/ThingsWeBuild";
import Collective from "@/components/Collective";
import Infrastructure from "@/components/Infrastructure";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function Home() {
  const [open, setOpen] = useState(false);

  return (
    <main className="min-h-screen bg-background">
      
      {/* Navbar */}
      <nav className="fixed top-0 left-0 w-full h-16 sm:h-20 lg:h-24 flex items-center px-4 sm:px-6 lg:px-12 z-[100] glass border-b border-foreground/5">
        
        {/* Logo */}
        <div className="font-heading text-lg sm:text-xl tracking-tighter">
          NCP
        </div>

        {/* Desktop Menu */}
        <div className="ml-auto hidden md:flex items-center gap-8 lg:gap-12 font-bold text-[9px] sm:text-[10px] uppercase tracking-widest opacity-60">

          <a href="#" className="hover:text-accent transition-colors">
            Solutions
          </a>

          <a href="#" className="hover:text-accent transition-colors">
            Case Studies
          </a>

          {/* n8n Workshop */}
          <div className="relative group flex items-center h-full">

            {/* Trigger */}
            <div className="flex items-center gap-1 cursor-pointer hover:text-accent transition-colors">
              n8n Workshop

              {/* Icons toggle */}
              <ChevronDown size={12} className="group-hover:hidden opacity-60" />
              <ChevronUp size={12} className="hidden group-hover:block opacity-60" />
            </div>

            {/* Hover bridge (prevents flicker) */}
            <div className="absolute top-full left-0 w-full h-6"></div>

            {/* Dropdown */}
            <div className="absolute top-full left-0 pt-2 opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-200 pointer-events-none group-hover:pointer-events-auto">

              <div className="flex flex-col min-w-[160px]">

                <Link
                  href="/n8n-workshop/day01"
                  className="flex items-center gap-2 px-3 py-2 hover:text-accent transition-colors"
                >
                  <Calendar size={13} className="opacity-50" />
                  Day 01
                </Link>

                <Link
                  href="/n8n-workshop/day02"
                  className="flex items-center gap-2 px-3 py-2 hover:text-accent transition-colors"
                >
                  <Calendar size={13} className="opacity-50" />
                  Day 02
                </Link>

              </div>
            </div>
          </div>

          <a href="#" className="hover:text-accent transition-colors">
            Collective
          </a>

          <a href="#" className="hover:text-accent transition-colors">
            Library
          </a>
        </div>

        {/* Desktop Button */}
        <button className="ml-4 sm:ml-6 lg:ml-12 hidden md:block px-4 sm:px-5 lg:px-6 py-2 sm:py-3 bg-foreground text-background rounded-full text-[9px] sm:text-[10px] font-bold uppercase tracking-widest hover:bg-accent transition-colors">
          Discovery Call
        </button>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setOpen(!open)}
          className="ml-auto md:hidden p-2"
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 left-0 w-full h-screen bg-background z-[90] flex flex-col items-center justify-center gap-8 transition-transform duration-300 ${
          open ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <a href="#" onClick={() => setOpen(false)} className="text-lg font-bold uppercase tracking-widest">
          Solutions
        </a>
        <a href="#" onClick={() => setOpen(false)} className="text-lg font-bold uppercase tracking-widest">
          Case Studies
        </a>
        <a href="#" onClick={() => setOpen(false)} className="text-lg font-bold uppercase tracking-widest">
          Collective
        </a>
        <a href="#" onClick={() => setOpen(false)} className="text-lg font-bold uppercase tracking-widest">
          Library
        </a>

        <button className="mt-6 px-6 py-3 bg-foreground text-background rounded-full text-sm font-bold uppercase tracking-widest">
          Discovery Call
        </button>
      </div>

      {/* Sections (spacing fix for fixed navbar) */}
      <div className="pt-16 sm:pt-20 lg:pt-24">
        <Hero />
        <BuildersMaster />
        <AISolutions />
        <ThingsWeBuild />
        <Collective />
        <Infrastructure />
        <Footer />
      </div>
    </main>
  );
}