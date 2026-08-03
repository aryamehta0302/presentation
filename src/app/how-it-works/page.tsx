"use client";

import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/ui/animated-section";
import { FileText, Microscope, Cog, Send, ShieldCheck } from "lucide-react";

const pipelineStages = [
  {
    step: "01",
    title: "Call for Papers & Submission",
    description: "Students select their publishing domain and submit research frameworks or concept papers during our bi-annual calls.",
    icon: <FileText className="w-8 h-8 text-indigo-500" />,
    color: "bg-indigo-50 border-indigo-100",
    iconBg: "bg-indigo-100",
  },
  {
    step: "02",
    title: "Technical Domain Review",
    description: "Technical domain leads and academic advisors evaluate originality and real-world industry application.",
    icon: <Microscope className="w-8 h-8 text-purple-500" />,
    color: "bg-purple-50 border-purple-100",
    iconBg: "bg-purple-100",
  },
  {
    step: "03",
    title: "DEZAI Expressive Engine",
    description: "Automated transformation of static paper frameworks into interactive, commercial-grade learning modules.",
    icon: <Cog className="w-8 h-8 text-blue-500" />,
    color: "bg-blue-50 border-blue-100",
    iconBg: "bg-blue-100",
  },
  {
    step: "04",
    title: "Co-Branded Campus Launch",
    description: "Publication across regional campus networks featuring both university and author co-branding.",
    icon: <Send className="w-8 h-8 text-emerald-500" />,
    color: "bg-emerald-50 border-emerald-100",
    iconBg: "bg-emerald-100",
  },
  {
    step: "05",
    title: "Royalty & Skill Passport",
    description: "Continuous royalty payouts to student authors and the issuance of verified cryptographic skill badges.",
    icon: <ShieldCheck className="w-8 h-8 text-amber-500" />,
    color: "bg-amber-50 border-amber-100",
    iconBg: "bg-amber-100",
  }
];

export default function HowItWorks() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-start bg-slate-50 pt-32 pb-40">
      <div className="w-full max-w-[1400px] px-6">
        
        {/* Header */}
        <AnimatedSection className="text-center max-w-4xl mx-auto mb-24">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-display font-extrabold text-[56px] md:text-[80px] leading-tight text-slate-900 tracking-tight"
          >
            The Transformation Pipeline
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-8 text-[20px] md:text-[24px] text-slate-600 font-medium"
          >
            How we convert academic research frameworks into verified microcredentials and interactive assets.
          </motion.p>
        </AnimatedSection>

        {/* Pipeline Visual Experience */}
        <div className="relative max-w-6xl mx-auto">
          {/* Continuous vertical line for desktop */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-1 -translate-x-1/2 bg-gradient-to-b from-indigo-100 via-purple-300 to-indigo-100 rounded-full" />
          
          <div className="flex flex-col gap-12 md:gap-24">
            {pipelineStages.map((stage, index) => {
              const isEven = index % 2 === 0;
              return (
                <AnimatedSection 
                  key={stage.step}
                  delay={0.2}
                  className={`flex flex-col md:flex-row items-center gap-8 md:gap-16 relative ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'}`}
                >
                  {/* Timeline Node */}
                  <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-white border-4 border-slate-100 items-center justify-center z-10 shadow-lg shadow-slate-200/50">
                    <span className="font-heading font-bold text-slate-400 text-xl">{stage.step}</span>
                  </div>

                  {/* Content Card */}
                  <div className={`w-full md:w-1/2 flex ${isEven ? 'md:justify-end' : 'md:justify-start'}`}>
                    <div className={`glass-panel p-8 md:p-12 rounded-[2.5rem] border w-full max-w-xl ${stage.color} hover:scale-[1.02] transition-transform duration-500`}>
                      <div className="flex items-center gap-6 mb-6">
                        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${stage.iconBg}`}>
                          {stage.icon}
                        </div>
                        <h3 className="font-heading font-bold text-[28px] text-slate-900 leading-tight">
                          {stage.title}
                        </h3>
                      </div>
                      <p className="text-slate-600 text-[18px] leading-relaxed">
                        {stage.description}
                      </p>
                    </div>
                  </div>

                  {/* Visual Abstract side (Blank for now, but creates structural balance) */}
                  <div className="hidden md:block w-full md:w-1/2" />
                </AnimatedSection>
              );
            })}
          </div>
        </div>

      </div>
    </main>
  );
}
