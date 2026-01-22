"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUpRight, Plus, Minus, MoveRight, Layers, Fingerprint, Command } from "lucide-react";

export default function Home() {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const faqs = [
    {
      q: "Is this genuinely free?",
      a: "Yes. We believe a professional resume is a right, not a luxury. All core templates and PDF exports are free."
    },
    {
      q: "What makes these templates different?",
      a: "These aren't 'pretty' templates; they are architectural documents designed to be read by both humans and machines (ATS) with 100% accuracy."
    },
    {
      q: "Do I need an account?",
      a: "No. You can start building immediately. Your data is saved locally in your browser until you are ready to export."
    }
  ];

  return (
    <div className="min-h-screen bg-[#0E0E0E] text-[#E5E5E5] font-sans">
      
      {/* Editorial Header */}
      <nav className="mix-blend-difference fixed w-full z-50 px-6 py-8 flex justify-between items-center">
        <div className="flex flex-col">
          <span className="text-xl font-black tracking-tighter leading-none">RESUMECRAFT</span>
          <span className="text-[10px] tracking-[0.3em] font-light text-gray-400">STUDIO.OS</span>
        </div>
        <div className="flex gap-12 items-center">
          <Link href="#faq" className="text-[11px] font-bold tracking-widest uppercase hover:text-indigo-400 transition-colors hidden md:block">Questions</Link>
          {/* Added Cover Letter Nav Link */}
          <Link href="/cover-letter-builder" className="text-[11px] font-bold tracking-widest uppercase hover:text-indigo-400 transition-colors hidden md:block">Cover Letter</Link>
          <Link href="/cv-builder" className="group flex items-center gap-2 bg-white text-black px-6 py-3 rounded-full hover:bg-indigo-500 hover:text-white transition-all">
            <span className="text-xs font-black uppercase tracking-widest">Start Now</span>
            <ArrowUpRight className="w-4 h-4 group-hover:rotate-45 transition-transform" />
          </Link>
        </div>
      </nav>

      {/* Hero: Large Scale Typography */}
      <section className="relative min-h-screen flex flex-col justify-center px-6 pt-32">
        <div className="max-w-7xl mx-auto w-full">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-[14vw] md:text-[12vw] font-black leading-[0.85] tracking-tighter uppercase">
              The <span className="text-transparent border-t border-b border-white/20 px-4 inline-block italic font-serif" style={{ WebkitTextStroke: '1px white' }}>Resume</span> <br /> 
              Standard.
            </h1>
          </motion.div>

          <div className="mt-20 grid md:grid-cols-12 gap-10 items-start">
            <div className="md:col-span-4 border-l border-white/10 pl-6">
              <p className="text-gray-400 text-lg leading-relaxed font-light">
                We design documents that demand attention. Minimalist, high-contrast, and technically perfect.
              </p>
            </div>
            <div className="md:col-span-8 flex flex-col items-end gap-6">
              <Link href="/cv-builder" className="group text-4xl md:text-6xl font-bold flex items-center gap-6 hover:text-indigo-500 transition-colors">
                BUILD YOUR IDENTITY
                <MoveRight className="w-12 h-12 md:w-20 md:h-20 stroke-[1px] group-hover:translate-x-6 transition-transform" />
              </Link>
              {/* Added Cover Letter Hero Link */}
              <Link href="/cover-letter-builder" className="group text-xl md:text-2xl font-bold flex items-center gap-4 text-gray-500 hover:text-white transition-all">
                WRITE A COVER LETTER
                <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* The Guide: Step by Step */}
      <section className="py-40 bg-white text-black rounded-[3rem] md:rounded-[5rem]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-32">
            <span className="text-[10px] font-black uppercase tracking-[0.5em] text-gray-400">How it works</span>
            <h2 className="text-5xl md:text-7xl font-bold tracking-tight mt-4">Three steps <br /> to professional.</h2>
          </div>

          <div className="grid md:grid-cols-3 gap-1 px-4">
            {[
              { icon: <Command className="w-8 h-8"/>, title: "Structure", desc: "Select a framework based on your specific industry standards." },
              { icon: <Fingerprint className="w-8 h-8"/>, title: "Content", desc: "Input your data. Our system organizes it for maximum readability." },
              { icon: <Layers className="w-8 h-8"/>, title: "Export", desc: "Get a vector-perfect PDF that looks stunning on screen or paper." }
            ].map((step, i) => (
              <div key={i} className="group p-12 border border-black/5 hover:bg-black hover:text-white transition-all duration-500">
                <div className="mb-10 group-hover:scale-110 transition-transform duration-500">{step.icon}</div>
                <h3 className="text-2xl font-bold uppercase mb-4 tracking-tighter">{step.title}</h3>
                <p className="opacity-60 text-sm leading-loose">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section: Brutalist Style */}
      <section id="faq" className="py-40 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold mb-20 tracking-tighter uppercase text-center">Questions</h2>
          <div className="divide-y divide-white/10">
            {faqs.map((faq, index) => (
              <div key={index} className="py-8">
                <button 
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full flex items-center justify-between text-left group"
                >
                  <span className="text-xl md:text-2xl font-bold group-hover:text-indigo-400 transition-colors">{faq.q}</span>
                  {openFaq === index ? <Minus className="w-6 h-6" /> : <Plus className="w-6 h-6" />}
                </button>
                <AnimatePresence>
                  {openFaq === index && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-6 text-gray-400 leading-relaxed text-lg font-light"
                    >
                      {faq.a}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-black text-white border-t border-white/5 pt-40 pb-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end gap-20 mb-32">
            <h2 className="text-7xl md:text-9xl font-black tracking-tighter leading-none uppercase">
              Hire <br /> <span className="text-indigo-600">Now.</span>
            </h2>
            <div className="flex flex-col items-end gap-6">
              <p className="text-right text-gray-500 max-w-xs text-sm">
                A personal project dedicated to helping professionals tell their stories through design.
              </p>
              {/* Footer Links with Cover Letter added */}
              <div className="flex gap-8">
                <Link href="/cover-letter-builder" className="text-sm font-bold border-b border-white pb-1 hover:text-indigo-500 hover:border-indigo-500 transition-all uppercase tracking-widest">
                  Cover Letter
                </Link>
                <Link href="/cv-builder" className="text-sm font-bold border-b border-white pb-1 hover:text-indigo-500 hover:border-indigo-500 transition-all uppercase tracking-widest">
                  Launch App
                </Link>
              </div>
            </div>
          </div>

          <div className="pt-10 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-[10px] tracking-[0.4em] font-bold text-gray-500 uppercase">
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
    </div>
  );
}