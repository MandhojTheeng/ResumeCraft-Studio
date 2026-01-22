"use client";

import { useForm } from "react-hook-form";
import { useRef, useState, useEffect } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

interface LetterForm {
  yourName: string;
  yourAddress: string;
  date: string;
  employerName: string;
  companyName: string;
  employerAddress: string;
  salutation: string;
  introduction: string;
  body: string;
  conclusion: string;
}

type TemplateId = 'minimalist' | 'modern' | 'classic';

export default function CoverLetterBuilder() {
  const [activeTemplate, setActiveTemplate] = useState<TemplateId>('minimalist');
  const [isDownloading, setIsDownloading] = useState(false);
  const [isOverflowing, setIsOverflowing] = useState(false);
  const contentRef = useRef<HTMLDivElement>(null);
  
  const introRef = useRef<HTMLTextAreaElement | null>(null);
  const bodyRef = useRef<HTMLTextAreaElement | null>(null);
  const concRef = useRef<HTMLTextAreaElement | null>(null);

  const { register, watch, reset, setValue } = useForm<LetterForm>({
    defaultValues: {
      yourName: "",
      yourAddress: "",
      date: new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' }),
      employerName: "",
      companyName: "",
      employerAddress: "",
      salutation: "Hiring Manager",
      introduction: "",
      body: "",
      conclusion: "",
    },
  });

  const values = watch();

  useEffect(() => {
    const savedDraft = localStorage.getItem("cover-letter-draft");
    if (savedDraft) {
      const parsed = JSON.parse(savedDraft);
      Object.keys(parsed).forEach((key) => {
        setValue(key as keyof LetterForm, parsed[key]);
      });
    }
  }, [setValue]);

  useEffect(() => {
    const subscription = watch((value) => {
      localStorage.setItem("cover-letter-draft", JSON.stringify(value));
    });
    return () => subscription.unsubscribe();
  }, [watch]);

  useEffect(() => {
    if (contentRef.current) {
      const element = contentRef.current;
      setIsOverflowing(element.scrollHeight > element.offsetHeight);
    }
  }, [values, activeTemplate]);

  const fillSampleData = () => {
    setValue("yourName", "Alex Rivera");
    setValue("yourAddress", "123 Innovation Drive\nSan Francisco, CA 94105\nalex.rivera@email.com");
    setValue("employerName", "Sarah Jenkins");
    setValue("companyName", "TechFlow Solutions");
    setValue("employerAddress", "500 Market Street\nSan Francisco, CA 94102");
    setValue("salutation", "Hiring Manager");
    setValue("introduction", "I am writing to express my strong interest in the Senior Developer position at TechFlow Solutions. Having followed your company's recent expansion into AI-driven analytics, I am eager to bring my five years of full-stack experience to your innovative team.");
    setValue("body", "In my previous role at DataSync, I led the migration of a legacy monolithic architecture to a high-performance microservices environment, resulting in a 40% reduction in server latency. I specialize in React, Node.js, and cloud infrastructure.");
    setValue("conclusion", "I am confident that my background in scalable systems makes me an ideal fit for TechFlow Solutions. Thank you for your consideration.");
  };

  const clearDraft = () => {
    localStorage.removeItem("cover-letter-draft");
    reset();
  };

  const handleDownload = async () => {
    if (!contentRef.current) return;
    setIsDownloading(true);

    try {
      const element = contentRef.current;
      const canvas = await html2canvas(element, {
        scale: 3, 
        useCORS: true,
        logging: false,
        backgroundColor: "#ffffff",
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({ orientation: "portrait", unit: "mm", format: "a4" });
      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      
      pdf.addImage(imgData, "PNG", 0, 0, pdfWidth, pdfHeight);
      pdf.save(`${values.yourName.replace(/\s+/g, '-').toLowerCase() || 'cover-letter'}.pdf`);
    } catch (error) {
      console.error("Download failed:", error);
    } finally {
      setIsDownloading(false);
    }
  };

  const scrollToBottom = (ref: React.RefObject<HTMLTextAreaElement | null>) => {
    if (ref.current) {
      ref.current.scrollTo({ top: ref.current.scrollHeight, behavior: 'smooth' });
    }
  };

  const inputStyles = "w-full bg-transparent border-b border-[#333333] p-4 focus:border-[#6366f1] outline-none transition-colors text-[#ffffff] placeholder:text-[#4b5563] font-light uppercase text-xs tracking-widest resize-none custom-scrollbar";
  const wordCount = (text: string) => text.trim() ? text.trim().split(/\s+/).length : 0;
  const totalWords = wordCount(values.introduction) + wordCount(values.body) + wordCount(values.conclusion);

  const { ref: introFormRef, ...introReg } = register("introduction");
  const { ref: bodyFormRef, ...bodyReg } = register("body");
  const { ref: concFormRef, ...concReg } = register("conclusion");

  const templates = [
    { 
      id: 'minimalist', 
      name: 'Minimal', 
      color: 'bg-white',
      accent: 'border-black',
      description: 'Clean & Sharp'
    },
    { 
      id: 'modern', 
      name: 'Modern', 
      color: 'bg-zinc-900',
      accent: 'border-indigo-500',
      description: 'Bold Header'
    },
    { 
      id: 'classic', 
      name: 'Classic', 
      color: 'bg-[#f4f1ea]',
      accent: 'border-sepia-900',
      description: 'Traditional'
    },
  ] as const;

  return (
    <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 lg:gap-24 items-start px-6 py-12">
      
      <style jsx global>{`
        .custom-scrollbar::-webkit-scrollbar { width: 4px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #333333; border-radius: 10px; }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: #6366f1; }
        .preview-container { --preview-scale: 1; }
        @media (max-width: 639px) { .preview-container { --preview-scale: 0.35; } }
        @media (min-width: 640px) and (max-width: 1023px) { .preview-container { --preview-scale: 0.60; } }
        @media (min-width: 1024px) { .preview-container { --preview-scale: 0.40; } }
        @media (min-width: 1280px) { .preview-container { --preview-scale: 0.50; } }
      `}</style>

      {/* FORM SECTION */}
      <div className="space-y-8 w-full order-2 lg:order-1">
        
        {/* TEMPLATE SELECTOR */}
        <div className="mb-10">
          <p className="text-[10px] text-[#6b7280] uppercase tracking-widest mb-6 border-b border-[#222] pb-2">Select Visual Style</p>
          <div className="grid grid-cols-3 gap-6">
            {templates.map((t) => (
              <button
                key={t.id}
                onClick={() => setActiveTemplate(t.id)}
                className="flex flex-col items-center gap-3 group outline-none"
              >
                <div className={`relative w-full aspect-[3/4] rounded-lg overflow-hidden border-2 transition-all duration-500 transform ${
                  activeTemplate === t.id 
                    ? 'border-[#6366f1] scale-105' 
                    : 'border-[#222] opacity-60 hover:opacity-100 hover:border-[#444]'
                } ${t.color}`}>
                  <div className="p-2 space-y-1">
                    <div className={`h-1 w-2/3 ${t.id === 'modern' ? 'bg-white' : 'bg-black'} rounded-full`}></div>
                    <div className={`h-[1px] w-full ${t.id === 'modern' ? 'bg-zinc-700' : 'bg-gray-200'}`}></div>
                    <div className="space-y-[2px] mt-2">
                       {[1,2,3,4].map(i => <div key={i} className={`h-[1px] w-full ${t.id === 'modern' ? 'bg-zinc-800' : 'bg-gray-100'}`}></div>)}
                    </div>
                  </div>
                  {activeTemplate === t.id && (
                    <div className="absolute inset-0 bg-indigo-500/5 flex items-center justify-center">
                       <div className="bg-[#6366f1] text-white rounded-full p-1 shadow-lg">
                         <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                       </div>
                    </div>
                  )}
                </div>
                <div className="text-center">
                  <span className={`block text-[10px] uppercase font-bold tracking-tighter transition-colors ${activeTemplate === t.id ? 'text-[#6366f1]' : 'text-[#4b5563]'}`}>{t.name}</span>
                  <span className="text-[8px] text-[#333] uppercase tracking-widest">{t.description}</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-between items-end border-l border-[#6366f1] pl-4 mb-6">
          <div>
            <h2 className="text-xl font-black uppercase tracking-tighter text-[#E5E5E5]">Drafting</h2>
            <p className="text-[10px] text-[#6b7280] uppercase tracking-widest mt-1">
              Words: <span className={totalWords > 400 ? "text-orange-500" : "text-inherit"}>{totalWords}</span> / 450
            </p>
          </div>
          <div className="flex gap-4">
            <button onClick={fillSampleData} className="text-[10px] text-[#6366f1] hover:text-white uppercase tracking-widest transition-colors">Sample</button>
            <button onClick={clearDraft} className="text-[10px] text-[#4b5563] hover:text-white uppercase tracking-widest transition-colors">Reset</button>
          </div>
        </div>

        <div className="space-y-4">
          <input {...register("yourName")} placeholder="YOUR FULL NAME" className={inputStyles} />
          <textarea {...register("yourAddress")} placeholder="YOUR CONTACT INFO" rows={2} className={inputStyles} />
          <div className="grid sm:grid-cols-2 gap-4">
            <input {...register("employerName")} placeholder="RECIPIENT NAME" className={inputStyles} />
            <input {...register("companyName")} placeholder="COMPANY NAME" className={inputStyles} />
          </div>
          <textarea {...register("employerAddress")} placeholder="COMPANY ADDRESS" rows={2} className={inputStyles} />
          <input {...register("salutation")} placeholder="SALUTATION" className={inputStyles} />
          
          <div className="relative group">
            <textarea {...introReg} ref={(e) => { introFormRef(e); introRef.current = e; }} placeholder="INTRODUCTION" className={`${inputStyles} normal-case text-sm tracking-normal h-32 overflow-y-auto`} />
            <button type="button" onClick={() => scrollToBottom(introRef)} className="absolute right-4 bottom-4 p-2 rounded-lg bg-[#111] border border-[#333] text-[#6366f1] opacity-0 group-hover:opacity-100 transition-all">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3" /></svg>
            </button>
          </div>

          <div className="relative group">
            <textarea {...bodyReg} ref={(e) => { bodyFormRef(e); bodyRef.current = e; }} placeholder="CORE CONTENT" className={`${inputStyles} normal-case text-sm tracking-normal h-48 overflow-y-auto`} />
            <button type="button" onClick={() => scrollToBottom(bodyRef)} className="absolute right-4 bottom-4 p-2 rounded-lg bg-[#111] border border-[#333] text-[#6366f1] opacity-0 group-hover:opacity-100 transition-all">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3" /></svg>
            </button>
          </div>

          <div className="relative group">
            <textarea {...concReg} ref={(e) => { concFormRef(e); concRef.current = e; }} placeholder="CLOSING REMARKS" className={`${inputStyles} normal-case text-sm tracking-normal h-32 overflow-y-auto`} />
            <button type="button" onClick={() => scrollToBottom(concRef)} className="absolute right-4 bottom-4 p-2 rounded-lg bg-[#111] border border-[#333] text-[#6366f1] opacity-0 group-hover:opacity-100 transition-all">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}><path strokeLinecap="round" strokeLinejoin="round" d="M19.5 13.5L12 21m0 0l-7.5-7.5M12 21V3" /></svg>
            </button>
          </div>
        </div>
      </div>

      {/* PREVIEW SECTION */}
      <div className="lg:sticky lg:top-10 flex flex-col gap-8 order-1 lg:order-2 w-full">
        <div className="w-full flex justify-center items-start overflow-hidden">
          <div className="relative w-full" style={{ aspectRatio: '210/297' }}>
            {isOverflowing && (
              <div className="absolute top-4 right-4 z-50 bg-red-600 text-white text-[10px] font-bold px-3 py-1 uppercase tracking-widest animate-pulse">
                Content exceeds A4 Page
              </div>
            )}
            <div 
              ref={contentRef} 
              className="bg-white text-black p-12 md:p-14 flex flex-col absolute top-0 left-0 origin-top-left preview-container transition-all duration-500 shadow-2xl"
              style={{ 
                width: '210mm', height: '297mm',
                color: '#000000', backgroundColor: '#ffffff',
                transform: 'scale(var(--preview-scale, 1))',
                fontFamily: activeTemplate === 'classic' ? 'Georgia, serif' : 'Arial, sans-serif'
              }}
            >
              <div className="flex flex-col h-full">
                {activeTemplate === 'modern' ? (
                  <div className="mb-10">
                    <div className="bg-black text-white p-8 -mx-14 -mt-14 mb-10">
                      <h1 className="text-[26pt] font-bold uppercase tracking-[0.2em]">{values.yourName || "Your Name"}</h1>
                      <div className="flex justify-between mt-4 text-[8pt] uppercase tracking-widest opacity-80">
                        <span>{values.date}</span>
                        <span className="max-w-[50%] text-right">{values.yourAddress.replace(/\n/g, ' • ')}</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className={`mb-8 ${activeTemplate === 'classic' ? 'text-center border-double border-b-4 border-black pb-6' : 'border-b-[3px] border-black pb-6'}`}>
                    <h1 className={`font-black uppercase tracking-tighter mb-1 ${activeTemplate === 'classic' ? 'text-[32pt]' : 'text-[24pt]'}`}>
                      {values.yourName || "Your Name"}
                    </h1>
                    <div className={`flex justify-between items-end text-[9pt] font-bold uppercase text-[#333333] ${activeTemplate === 'classic' ? 'flex-col items-center mt-2' : ''}`}>
                      <p className="max-w-[60%] leading-tight whitespace-pre-line">{values.yourAddress}</p>
                      <p>{values.date}</p>
                    </div>
                  </div>
                )}

                <div className="mb-8 text-[10pt]">
                  <p className="font-bold uppercase tracking-tight">To: {values.employerName || "Recipient Name"}</p>
                  <p className="font-bold">{values.companyName || "Company Name"}</p>
                  <p className="text-[#555555] whitespace-pre-line">{values.employerAddress || "Company Address"}</p>
                </div>

                <div className="text-[11pt] leading-[1.6] text-[#111111]">
                  <p className="mb-6 font-bold">Dear {values.salutation || "Hiring Manager"},</p>
                  <div className="space-y-5 text-justify">
                    <p className="whitespace-pre-line">{values.introduction}</p>
                    <p className="whitespace-pre-line">{values.body}</p>
                    <p className="whitespace-pre-line">{values.conclusion}</p>
                  </div>

                  <div className={`mt-12 ${activeTemplate === 'classic' ? 'text-center' : ''}`}>
                    <p className="text-[8pt] uppercase tracking-[0.3em] mb-2 font-bold text-[#999999]">Sincerely</p>
                    <p className="font-black text-[20pt] tracking-tighter uppercase leading-none">{values.yourName || "Your Name"}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={handleDownload}
          disabled={isDownloading}
          className={`w-full py-6 text-xs font-black uppercase tracking-[0.5em] transition-all duration-300 border border-white hover:-translate-y-1 active:translate-y-0 disabled:opacity-50
            ${isOverflowing ? 'bg-orange-600 text-white' : 'bg-white text-black hover:bg-[#6366f1] hover:text-white'}`}
        >
          {isDownloading ? "RENDERING HIGH-RES PDF..." : isOverflowing ? "PAGE OVERFLOW WARNING" : "DOWNLOAD AS PDF"}
        </button>
      </div>
    </div>
  );
}