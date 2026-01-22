"use client";

import Link from "next/link";
import { useState } from "react";
import CoverLetterBuilder from "../components/CoverLetterBuilder";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export default function CoverLetterPage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <main className="min-h-screen bg-[#0E0E0E] text-[#E5E5E5] font-sans selection:bg-indigo-500 selection:text-white overflow-x-hidden">
      
      {/* Editorial Header */}
      <nav className="w-full px-6 py-8 flex justify-between items-center border-b border-white/5 relative z-50">
        <Link href="/" className="flex flex-col group">
          <span className="text-xl font-black tracking-tighter leading-none group-hover:text-indigo-400 transition-colors">RESUMECRAFT</span>
          <span className="text-[10px] tracking-[0.3em] font-light text-gray-400 uppercase">STUDIO.OS</span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden md:flex gap-12 items-center">
          <Link href="/" className="text-[11px] font-bold tracking-widest uppercase hover:text-indigo-400 transition-colors">Home</Link>
          <Link href="/cv-builder" className="text-[11px] font-bold tracking-widest uppercase hover:text-indigo-400 transition-colors">CV Builder</Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 w-full bg-[#0E0E0E] border-b border-white/10 p-8 flex flex-col gap-6 md:hidden z-50 shadow-2xl"
            >
              <Link href="/" onClick={() => setIsMenuOpen(false)} className="text-sm font-bold tracking-widest uppercase">Home</Link>
              <Link href="/cv-builder" onClick={() => setIsMenuOpen(false)} className="text-sm font-bold tracking-widest uppercase">CV Builder</Link>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12 md:py-24">
        {/* Page Title Section */}
        <header className="mb-12 md:mb-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl sm:text-6xl md:text-8xl font-black tracking-tighter uppercase leading-none">
              The Cover <br /> 
              <span className="text-transparent italic font-serif" style={{ WebkitTextStroke: '1px white' }}>Letter Builder</span>
            </h1>
          </motion.div>
        </header>

        {/* The Actual Component Container */}
        <section className="relative z-10 w-full overflow-hidden mb-20">
          <CoverLetterBuilder />
        </section>
      </div>

      {/* Simplified Footer */}
      <footer className="bg-black text-white border-t border-white/5 py-12 md:py-16">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-[10px] tracking-[0.4em] font-bold text-gray-500 uppercase text-center md:text-left">
              © 2026 ResumeCraft / Studio
            </div>
            
            <div className="px-6 py-2 bg-white/5 border border-white/10 rounded-full">
              <span className="text-[10px] tracking-[0.2em] font-bold uppercase">
                Designed by <span className="text-indigo-500">Mandhoj Theeng</span>
              </span>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}