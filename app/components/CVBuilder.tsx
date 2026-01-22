"use client";

import { useForm, useFieldArray } from "react-hook-form";
import { useRef, useState, useEffect } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

// --- Types ---
type Experience = { company: string; role: string; duration: string; description: string };
type Education = { school: string; degree: string; year: string; customField?: string };
type Skill = { name: string };

interface ProfessionalCV {
  name: string;
  jobTitle: string;
  email: string;
  phone: string;
  location: string;
  summary: string;
  experience: Experience[];
  education: Education[];
  skills: Skill[];
}

type TemplateType = "executive" | "classic" | "modern" | "minimal";

const STORAGE_KEY = "cv-builder-v110-pro";

const RICH_DUMMY: ProfessionalCV = {
  name: "Mandhoj Theeng",
  jobTitle: "Senior Full-Stack Engineer",
  email: "mandhoj.theeng@example.com",
  phone: "+977 980-0000000",
  location: "Kathmandu, Nepal",
  summary: "Results-driven Full-Stack Engineer with 8+ years of experience in architecting scalable systems. Proven expertise in React, Node.js, and Cloud Infrastructure, delivering high-impact solutions for enterprise-level applications.",
  experience: [
    { 
      company: "TechNova Solutions", 
      role: "Lead Software Engineer", 
      duration: "2021 – Present", 
      description: "Directed migration of legacy monolith to microservices.\nOptimized PostgreSQL performance reducing query latency by 40%." 
    },
    { 
      company: "Global Web Systems", 
      role: "Full-Stack Developer", 
      duration: "2017 – 2020", 
      description: "Developed real-time analytics dashboards for 500+ clients.\nLed a team of 5 developers to rebuild core authentication systems." 
    }
  ],
  education: [
    { school: "Tribhuvan University", degree: "B.Sc. Computer Science", year: "2017", customField: "GPA: 3.9/4.0" }
  ],
  skills: [
    { name: "React" }, { name: "Next.js" }, { name: "TypeScript" }, 
    { name: "Node.js" }, { name: "AWS" }, { name: "PostgreSQL" }
  ]
};

export default function ProfessionalCVBuilder() {
  const [isDownloading, setIsDownloading] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [template, setTemplate] = useState<TemplateType>("executive");
  const [previewScale, setPreviewScale] = useState(0.5);
  
  const { register, control, watch, reset } = useForm<ProfessionalCV>({ defaultValues: RICH_DUMMY });
  const { fields: expFields, append: addExp, remove: removeExp } = useFieldArray({ control, name: "experience" });
  const { fields: eduFields, append: addEdu, remove: removeEdu } = useFieldArray({ control, name: "education" });
  const { fields: skillFields, append: addSkill, remove: removeSkill } = useFieldArray({ control, name: "skills" });

  const values = watch();
  const printableRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current) {
        const width = containerRef.current.offsetWidth;
        setPreviewScale(Math.min((width - 32) / 794, 0.9));
      }
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    reset(saved ? JSON.parse(saved) : RICH_DUMMY);
    setIsLoaded(true);
  }, [reset]);

  useEffect(() => {
    if (isLoaded) localStorage.setItem(STORAGE_KEY, JSON.stringify(values));
  }, [values, isLoaded]);

  const handleDownload = async () => {
    if (!printableRef.current) return;
    setIsDownloading(true);
    const canvas = await html2canvas(printableRef.current, { scale: 4, useCORS: true, backgroundColor: "#ffffff" });
    const pdf = new jsPDF("p", "mm", "a4");
    pdf.addImage(canvas.toDataURL("image/png"), "PNG", 0, 0, 210, 297);
    pdf.save(`${values.name}_Resume.pdf`);
    setIsDownloading(false);
  };

  const inputStyles = "w-full bg-zinc-900 border-b border-zinc-800 p-3 focus:border-indigo-500 outline-none text-white text-sm mb-4 rounded-t-sm";
  const labelStyles = "text-[10px] text-zinc-500 uppercase tracking-widest mb-2 block font-black";

  const DataSections = ({ accent, text, head }: { accent: string, text: string, head: string }) => (
    <div style={{ textAlign: 'left' }}>
      <h2 style={{ fontSize: '11pt', fontWeight: '800', textTransform: 'uppercase', color: head, paddingBottom: '4px', marginBottom: '10px' }}>Professional Summary</h2>
      <p style={{ fontSize: '9.5pt', lineHeight: '1.6', color: text, marginBottom: '20px' }}>{values.summary}</p>

      <h2 style={{ fontSize: '11pt', fontWeight: '800', textTransform: 'uppercase', color: head, paddingBottom: '4px', marginBottom: '15px' }}>Experience</h2>
      {values.experience.map((e, i) => (
        <div key={i} style={{ marginBottom: '18px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '700', fontSize: '10.5pt', color: head }}>
            <span>{e.role}</span><span style={{ fontSize: '9pt' }}>{e.duration}</span>
          </div>
          <div style={{ color: accent, fontWeight: '700', fontSize: '9.5pt' }}>{e.company}</div>
          <p style={{ fontSize: '9pt', marginTop: '5px', whiteSpace: 'pre-line', color: text, lineHeight: '1.5' }}>{e.description}</p>
        </div>
      ))}

      <h2 style={{ fontSize: '11pt', fontWeight: '800', textTransform: 'uppercase', color: head, paddingBottom: '4px', marginBottom: '10px' }}>Education</h2>
      {values.education.map((edu, i) => (
        <div key={i} style={{ marginBottom: '10px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: '700', fontSize: '10pt', color: head }}>
            <span>{edu.degree}</span><span>{edu.year}</span>
          </div>
          <div style={{ fontSize: '9.5pt', color: text }}>{edu.school} {edu.customField && `— ${edu.customField}`}</div>
        </div>
      ))}
    </div>
  );

  const ResumeContent = ({ type }: { type: TemplateType }) => {
    const indigo = "#4f46e5";
    const dark = "#1e293b";

    if (type === "executive") {
      return (
        <div style={{ width: '210mm', minHeight: '297mm', display: 'flex', background: '#fff', fontFamily: 'sans-serif', alignItems: 'flex-start' }}>
          <div style={{ width: '75mm', background: dark, color: '#fff', padding: '15mm 10mm', alignSelf: 'stretch' }}>
            <h1 style={{ fontSize: '24pt', fontWeight: '900', textTransform: 'uppercase', marginBottom: '5px' }}>{values.name}</h1>
            <p style={{ fontSize: '10pt', color: indigo, fontWeight: '700', marginBottom: '30px' }}>{values.jobTitle}</p>
            <div style={{ fontSize: '8.5pt', opacity: 0.8, lineHeight: '2', marginBottom: '40px' }}>{values.email}<br/>{values.phone}<br/>{values.location}</div>
            
            <h3 style={{ fontSize: '9pt', fontWeight: '800', textTransform: 'uppercase', letterSpacing: '1px', borderBottom: '1px solid rgba(255,255,255,0.2)', paddingBottom: '5px', marginBottom: '15px' }}>Technical Skills</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {values.skills.map((s, i) => (
                <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <div style={{ width: '4px', height: '4px', backgroundColor: indigo, borderRadius: '50%' }}></div>
                  <span style={{ fontSize: '9pt', fontWeight: '500', color: '#f8fafc' }}>{s.name}</span>
                </div>
              ))}
            </div>
          </div>
          <div style={{ width: '135mm', padding: '15mm 12mm' }}>
            <DataSections accent={indigo} head={dark} text="#475569" />
          </div>
        </div>
      );
    }

    if (type === "modern") {
      return (
        <div style={{ width: '210mm', minHeight: '297mm', padding: '20mm', background: '#fff', color: '#1e293b', fontFamily: 'sans-serif' }}>
          <div style={{ borderLeft: `10px solid ${indigo}`, paddingLeft: '20px', marginBottom: '40px' }}>
            <h1 style={{ fontSize: '28pt', fontWeight: '900', margin: 0 }}>{values.name}</h1>
            <p style={{ fontSize: '14pt', color: indigo, fontWeight: '700' }}>{values.jobTitle}</p>
            <div style={{ fontSize: '9pt', color: '#64748b' }}>{values.email} • {values.phone} • {values.location}</div>
          </div>
          <DataSections accent={indigo} head="#1e293b" text="#475569" />
          <h2 style={{ fontSize: '11pt', fontWeight: '800', textTransform: 'uppercase', color: '#1e293b', paddingBottom: '4px', marginTop: '20px', marginBottom: '10px' }}>Skills</h2>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
            {values.skills.map((s, i) => <span key={i} style={{ background: '#f1f5f9', padding: '5px 12px', borderRadius: '4px', fontSize: '9pt', fontWeight: '600' }}>{s.name}</span>)}
          </div>
        </div>
      );
    }

    if (type === "classic") {
      return (
        <div style={{ width: '210mm', minHeight: '297mm', padding: '15mm', background: '#fff', color: '#000', fontFamily: 'serif', textAlign: 'center' }}>
          <h1 style={{ fontSize: '26pt', fontWeight: '700', textTransform: 'uppercase', marginBottom: '5px' }}>{values.name}</h1>
          <div style={{ fontSize: '10pt', paddingBottom: '10px', marginBottom: '20px' }}>{values.email} | {values.phone} | {values.location}</div>
          <DataSections accent="#000" head="#000" text="#000" />
          <h2 style={{ fontSize: '11pt', fontWeight: '800', textTransform: 'uppercase', textAlign: 'left', paddingBottom: '4px', marginTop: '20px' }}>Technical Skills</h2>
          <div style={{ textAlign: 'left', fontSize: '10pt', marginTop: '10px' }}>{values.skills.map(s => s.name).join(' • ')}</div>
        </div>
      );
    }

    return ( // Minimal Template
      <div style={{ width: '210mm', minHeight: '297mm', padding: '25mm', background: '#fff', color: '#111', fontFamily: 'Helvetica, Arial, sans-serif' }}>
        <h1 style={{ fontSize: '22pt', fontWeight: '800', letterSpacing: '2px', textTransform: 'uppercase', marginBottom: '5px', color: '#000' }}>{values.name}</h1>
        <p style={{ fontSize: '10.5pt', letterSpacing: '1px', color: '#333', marginBottom: '40px', fontWeight: '600' }}>{values.jobTitle} — {values.email}</p>
        <DataSections accent="#000" head="#000" text="#111" />
        <h2 style={{ fontSize: '10pt', fontWeight: '900', textTransform: 'uppercase', marginTop: '25px', marginBottom: '10px', color: '#000' }}>Core Skills</h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '8px', fontSize: '9.5pt', fontWeight: '500', color: '#111' }}>
          {values.skills.map((s, i) => <div key={i}>• {s.name}</div>)}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-black text-white selection:bg-indigo-500/30 overflow-x-hidden">
      <style jsx global>{`
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #000; }
        ::-webkit-scrollbar-thumb { background: #333; border-radius: 10px; }
        ::-webkit-scrollbar-thumb:hover { background: #4f46e5; }
      `}</style>

      <div className="max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-2 h-screen">
        <div className="h-full overflow-y-auto p-8 lg:p-16 border-r border-zinc-900">
          <h2 className="text-2xl font-black text-indigo-500 mb-10">CV.ENGINE PRO</h2>
          <div className="flex gap-4 mb-12 overflow-x-auto pb-4">
            {(["executive", "modern", "classic", "minimal"] as const).map((t) => (
              <button key={t} onClick={() => setTemplate(t)} className={`px-6 py-2 text-[10px] font-black uppercase tracking-tighter border transition-all whitespace-nowrap ${template === t ? 'bg-indigo-600 border-indigo-600' : 'border-zinc-800 text-zinc-500'}`}>{t}</button>
            ))}
          </div>

          <div className="space-y-12">
            <section className="bg-zinc-900/20 p-6 rounded-lg">
              <label className={labelStyles}>Personal Information</label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input {...register("name")} placeholder="Full Name" className={inputStyles} />
                <input {...register("jobTitle")} placeholder="Job Title" className={inputStyles} />
                <input {...register("email")} placeholder="Email" className={inputStyles} />
                <input {...register("phone")} placeholder="Phone" className={inputStyles} />
              </div>
              <textarea {...register("summary")} placeholder="Summary" className={`${inputStyles} h-32`} />
            </section>

            <section className="bg-zinc-900/20 p-6 rounded-lg">
              <div className="flex justify-between items-center mb-6"><label className={labelStyles}>Experience</label><button onClick={() => addExp({ company: "", role: "", duration: "", description: "" })} className="text-[10px] bg-white text-black px-3 py-1 font-bold">ADD +</button></div>
              {expFields.map((f, i) => (
                <div key={f.id} className="mb-8 border-b border-zinc-800 pb-4">
                  <input {...register(`experience.${i}.role`)} placeholder="Role" className={inputStyles} />
                  <input {...register(`experience.${i}.company`)} placeholder="Company" className={inputStyles} />
                  <input {...register(`experience.${i}.duration`)} placeholder="Duration" className={inputStyles} />
                  <textarea {...register(`experience.${i}.description`)} placeholder="Description" className={`${inputStyles} h-24`} />
                  <button onClick={() => removeExp(i)} className="text-[9px] text-red-500 uppercase font-bold">Remove</button>
                </div>
              ))}
            </section>

            <section className="bg-zinc-900/20 p-6 rounded-lg">
              <div className="flex justify-between items-center mb-6"><label className={labelStyles}>Skills</label><button onClick={() => addSkill({ name: "" })} className="text-[10px] bg-white text-black px-3 py-1 font-bold">ADD +</button></div>
              <div className="grid grid-cols-2 gap-3">
                {skillFields.map((f, i) => (
                  <div key={f.id} className="flex gap-2">
                    <input {...register(`skills.${i}.name`)} placeholder="Skill" className={inputStyles} />
                    <button onClick={() => removeSkill(i)} className="text-zinc-700 mb-4">✕</button>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>

        <div className="h-full bg-zinc-950 flex flex-col items-center justify-center p-6 relative">
          <div ref={containerRef} className="w-full h-[80vh] flex justify-center items-start overflow-hidden">
            <div className="transition-transform duration-300 origin-top" style={{ transform: `scale(${previewScale})` }}>
              <ResumeContent type={template} />
            </div>
          </div>
          <button onClick={handleDownload} disabled={isDownloading} className="w-full max-w-md mt-10 py-5 bg-white text-black font-black uppercase text-xs tracking-widest hover:bg-indigo-600 hover:text-white transition-all">
            {isDownloading ? "Generating HD PDF..." : "Download Professional Resume"}
          </button>
        </div>
      </div>
      <div className="fixed -left-[9999px] -top-[9999px]"><div ref={printableRef}><ResumeContent type={template} /></div></div>
    </div>
  );
}