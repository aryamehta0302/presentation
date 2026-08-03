"use client";

import { AnimatedSection } from "@/components/ui/animated-section";
import { Users, BrainCircuit, LineChart, Palette, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";

const roles = [
  {
    title: "Campus Lead (HoD)",
    term: "Interview selection, one year term",
    responsibilities: "Overall chapter operations, university administration liaison, campus strategy, and target delivery.",
    icon: <Users className="w-8 h-8 text-slate-900" />,
    color: "bg-slate-100 border-slate-200",
    primary: true
  },
  {
    title: "Domain Lead: AI",
    term: "Competitive application, one year term",
    responsibilities: "Managing AI paper calls, hosting prompt engineering buildathons, and technical paper reviews.",
    icon: <BrainCircuit className="w-6 h-6 text-indigo-600" />,
    color: "bg-indigo-50 border-indigo-100",
  },
  {
    title: "Domain Lead: Commerce",
    term: "Competitive application, one year term",
    responsibilities: "Leading commerce paper calls, e-commerce challenges, and local business sponsorship outreach.",
    icon: <LineChart className="w-6 h-6 text-emerald-600" />,
    color: "bg-emerald-50 border-emerald-100",
  },
  {
    title: "Domain Lead: Creative Tech",
    term: "Competitive application, one year term",
    responsibilities: "Directing UI/UX design challenges, typography workshops, and visual marketing asset creation.",
    icon: <Palette className="w-6 h-6 text-purple-600" />,
    color: "bg-purple-50 border-purple-100",
  },
  {
    title: "Head of Media & Community",
    term: "Open selection, ongoing term",
    responsibilities: "Managing campus WhatsApp groups, LinkedIn announcements, event coverage, and community growth.",
    icon: <MessageSquare className="w-6 h-6 text-pink-600" />,
    color: "bg-pink-50 border-pink-100",
  }
];

export default function Leadership() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-start bg-background pt-32 pb-40">
      <div className="w-full max-w-[1400px] px-6">
        
        <AnimatedSection className="text-center max-w-4xl mx-auto mb-24">
          <h1 className="font-display font-extrabold text-[56px] md:text-[80px] leading-tight text-slate-900 tracking-tight">
            Operational Structure
          </h1>
          <p className="mt-6 text-[20px] md:text-[24px] text-slate-600 font-medium">
            The leadership framework driving the DEZAI ecosystem across our global campus network.
          </p>
        </AnimatedSection>

        {/* Visual Hierarchy Diagram */}
        <div className="relative flex flex-col items-center max-w-5xl mx-auto">
          
          {/* Top Node: Campus Lead */}
          <AnimatedSection delay={0.2} className="relative z-10 w-full max-w-2xl">
            <div className={`glass-panel p-8 md:p-10 rounded-[2.5rem] border flex flex-col items-center text-center ${roles[0].color} shadow-2xl shadow-slate-200/50`}>
              <div className="w-20 h-20 rounded-[2rem] bg-white flex items-center justify-center mb-6 shadow-sm">
                {roles[0].icon}
              </div>
              <h2 className="font-heading font-extrabold text-[32px] text-slate-900 mb-4">{roles[0].title}</h2>
              <p className="text-slate-500 font-bold tracking-wide uppercase text-sm mb-4">{roles[0].term}</p>
              <p className="text-slate-700 text-[18px] leading-relaxed">{roles[0].responsibilities}</p>
            </div>
          </AnimatedSection>

          {/* Connection Lines */}
          <AnimatedSection delay={0.4} className="relative w-full h-24 hidden md:block">
            <div className="absolute left-1/2 top-0 bottom-0 w-[2px] bg-slate-200 -translate-x-1/2" />
            <div className="absolute top-1/2 left-[12.5%] right-[12.5%] h-[2px] bg-slate-200" />
            <div className="absolute top-1/2 bottom-0 left-[12.5%] w-[2px] bg-slate-200" />
            <div className="absolute top-1/2 bottom-0 left-[37.5%] w-[2px] bg-slate-200" />
            <div className="absolute top-1/2 bottom-0 left-[62.5%] w-[2px] bg-slate-200" />
            <div className="absolute top-1/2 bottom-0 left-[87.5%] w-[2px] bg-slate-200" />
          </AnimatedSection>
          
          {/* Mobile spacing */}
          <div className="h-8 md:hidden" />

          {/* Sub Nodes */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 w-full relative z-10">
            {roles.slice(1).map((role, i) => (
              <AnimatedSection key={role.title} delay={0.5 + (i * 0.1)} className="flex">
                <div className={`w-full p-8 rounded-[2rem] border bg-white hover:-translate-y-2 transition-transform duration-300 shadow-xl shadow-slate-100 ${role.color.split(' ')[1]}`}>
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${role.color.split(' ')[0]}`}>
                    {role.icon}
                  </div>
                  <h3 className="font-heading font-bold text-[20px] text-slate-900 mb-3">{role.title}</h3>
                  <p className="text-slate-400 font-bold text-xs uppercase tracking-wide mb-4 line-clamp-2">{role.term}</p>
                  <p className="text-slate-600 text-[15px] leading-relaxed">{role.responsibilities}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>

        </div>
      </div>
    </main>
  );
}
