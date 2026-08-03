"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AnimatedSection } from "@/components/ui/animated-section";
import { BrainCircuit, LineChart, Palette, Rocket } from "lucide-react";
import { cn } from "@/lib/utils";

const domains = [
  {
    id: "ai",
    title: "Artificial Intelligence and Autonomous Systems",
    icon: <BrainCircuit className="w-8 h-8" />,
    color: "indigo",
    focus: "Applied machine learning, large language models, agentic workflows, and edge AI.",
    pillars: "Generative AI architectures, retrieval augmented generation (RAG), voice agent orchestration, multimodal pipelines, AI safety and alignment frameworks, computer vision in logistics, and edge device optimization.",
    deliverables: "Technical whitepapers, open source model evaluations, benchmark code repositories, prompt engineering frameworks, and operational deployment blueprints.",
    impact: "Prepares student authors for roles in AI research, autonomous software engineering, and high growth deep tech ventures through verified, code backed publishing.",
  },
  {
    id: "commerce",
    title: "Commerce and Digital Business Strategy",
    icon: <LineChart className="w-8 h-8" />,
    color: "emerald",
    focus: "FinTech, e-commerce infrastructure, growth modeling, and digital operations.",
    pillars: "Algorithmic commerce, programmatic marketing models, decentralized finance (DeFi) protocols, digital supply chain optimization, cross border payments, and customer acquisition economics.",
    deliverables: "Financial modeling frameworks, market research reports, unit economic calculators, go to market strategy playbooks, and case study analysis papers.",
    impact: "Bridges theoretical business education and modern digital enterprise strategy, giving students corporate grade strategic credentials.",
  },
  {
    id: "creative",
    title: "Arts, Graphic Design and Creative Technology",
    icon: <Palette className="w-8 h-8" />,
    color: "purple",
    focus: "Interactive media, UI/UX design systems, generative art, and spatial computing.",
    pillars: "Design system engineering, human computer interaction (HCI), spatial UI/UX for augmented reality, AI assisted graphic production, brand identity frameworks, and modern typography.",
    deliverables: "Interactive design prototypes, comprehensive UI component libraries, brand identity systems, spatial design guidelines, and visual asset frameworks.",
    impact: "Positions creative students as technical designers capable of building scalable digital products and leading modern creative technology teams.",
  },
  {
    id: "emerging",
    title: "Emerging and Interdisciplinary Technologies",
    icon: <Rocket className="w-8 h-8" />,
    color: "amber",
    focus: "Climate technology, computational biotechnology, quantum computing, and cybersecurity.",
    pillars: "Clean energy algorithms, computational biology, zero knowledge security protocols, smart city IoT architectures, and space technology engineering.",
    deliverables: "Cross disciplinary thesis frameworks, hardware software integration schematics, policy impact assessments, and experimental datasets.",
    impact: "Allows non traditional or multi disciplinary student researchers to commercialize breakthrough ideas outside standard departmental silos.",
  }
];

export default function Domains() {
  const [activeDomain, setActiveDomain] = useState(domains[0].id);

  return (
    <main className="flex min-h-screen flex-col items-center justify-start bg-background pt-32 pb-40">
      <div className="w-full max-w-[1400px] px-6">
        
        <AnimatedSection className="mb-20">
          <h1 className="font-display font-extrabold text-[56px] md:text-[80px] leading-tight text-slate-900 tracking-tight">
            Research Domains
          </h1>
          <p className="mt-6 text-[20px] md:text-[24px] text-slate-600 font-medium max-w-3xl">
            Select a domain to explore its core pillars, target deliverables, and the industry impact of its verified credentials.
          </p>
        </AnimatedSection>

        <AnimatedSection delay={0.2} className="flex flex-col xl:flex-row gap-8 min-h-[600px]">
          {/* Domain Selector Column */}
          <div className="flex flex-col gap-4 xl:w-1/3">
            {domains.map((domain) => {
              const isActive = activeDomain === domain.id;
              return (
                <button
                  key={domain.id}
                  onClick={() => setActiveDomain(domain.id)}
                  className={cn(
                    "flex items-center gap-6 p-6 rounded-[2rem] text-left transition-all duration-300 border-2",
                    isActive 
                      ? "bg-slate-900 text-white border-slate-900 shadow-xl shadow-slate-900/10 scale-[1.02]" 
                      : "bg-white text-slate-700 border-slate-100 hover:border-slate-300 hover:bg-slate-50"
                  )}
                >
                  <div className={cn(
                    "w-14 h-14 rounded-2xl flex items-center justify-center transition-colors",
                    isActive ? "bg-white/10 text-white" : "bg-slate-100 text-slate-500"
                  )}>
                    {domain.icon}
                  </div>
                  <h2 className="font-heading font-bold text-[20px] leading-tight flex-1">
                    {domain.title}
                  </h2>
                </button>
              );
            })}
          </div>

          {/* Domain Content Column */}
          <div className="flex-1 glass-panel rounded-[2.5rem] p-8 md:p-16 border-slate-200 relative overflow-hidden bg-slate-50/50">
            <AnimatePresence mode="wait">
              {domains.map((domain) => {
                if (domain.id !== activeDomain) return null;
                return (
                  <motion.div
                    key={domain.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.4 }}
                    className="flex flex-col h-full"
                  >
                    <div className="mb-12">
                      <h3 className="font-heading font-bold text-slate-400 tracking-widest uppercase text-sm mb-4">Focus Area</h3>
                      <p className="text-[24px] md:text-[32px] font-medium text-slate-900 leading-tight">
                        {domain.focus}
                      </p>
                    </div>

                    <div className="grid md:grid-cols-2 gap-12 mt-auto">
                      <div>
                        <h4 className="font-heading font-extrabold text-[20px] text-slate-900 mb-4 flex items-center gap-3">
                          <div className="w-2 h-2 rounded-full bg-indigo-500" /> Core Research Pillars
                        </h4>
                        <p className="text-slate-600 leading-relaxed text-[17px]">
                          {domain.pillars}
                        </p>
                      </div>
                      
                      <div>
                        <h4 className="font-heading font-extrabold text-[20px] text-slate-900 mb-4 flex items-center gap-3">
                          <div className="w-2 h-2 rounded-full bg-purple-500" /> Target Deliverables
                        </h4>
                        <p className="text-slate-600 leading-relaxed text-[17px]">
                          {domain.deliverables}
                        </p>
                      </div>

                      <div className="md:col-span-2 p-8 rounded-3xl bg-indigo-50 border border-indigo-100 mt-4">
                        <h4 className="font-heading font-extrabold text-[20px] text-indigo-900 mb-3">
                          Student & Industry Value
                        </h4>
                        <p className="text-indigo-800 leading-relaxed text-[18px]">
                          {domain.impact}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </AnimatedSection>
        
      </div>
    </main>
  );
}
