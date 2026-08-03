"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/ui/animated-section";
import Link from "next/link";
import { ArrowRight, BookOpen, Globe2, Sparkles, GraduationCap, Building2, Workflow } from "lucide-react";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-start overflow-hidden bg-background">
      
      {/* SECTION 1: The Strong Story & Hero */}
      <section className="relative w-full max-w-[1400px] mx-auto min-h-[90vh] flex flex-col items-center justify-center px-6 pt-20">
        <AnimatedSection className="text-center max-w-5xl mx-auto flex flex-col items-center">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-slate-500 font-medium tracking-widest uppercase text-sm md:text-base mb-8"
          >
            A Global Innovation Initiative
          </motion.p>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="font-display font-bold text-[60px] leading-[1.1] tracking-tight text-slate-900 md:text-[90px] lg:text-[110px]"
          >
            Research should not die inside university archives.
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="mt-12 max-w-3xl text-[20px] md:text-[28px] font-medium leading-relaxed text-slate-600"
          >
            The next generation of innovation belongs to students. We transform academic research into global microcredentials, commercial publications, and career opportunities.
          </motion.p>
        </AnimatedSection>
      </section>

      {/* SECTION 2: The Cinematic Ecosystem Animation (Before CTA) */}
      <section className="relative w-full max-w-[1400px] mx-auto py-24 px-6 flex justify-center">
        <AnimatedSection delay={0.2} className="w-full max-w-5xl">
          <div className="glass-panel rounded-[2rem] p-8 md:p-16 flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-indigo-500/10 blur-[100px] rounded-full pointer-events-none" />
            
            {[
              { label: "Research", icon: <BookOpen className="w-6 h-6 text-indigo-600" /> },
              { label: "Review", icon: <Sparkles className="w-6 h-6 text-purple-600" /> },
              { label: "Transformation", icon: <Workflow className="w-6 h-6 text-blue-600" /> },
              { label: "Publication", icon: <Globe2 className="w-6 h-6 text-indigo-600" /> }
            ].map((step, index) => (
              <motion.div 
                key={step.label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: index * 0.3 }}
                viewport={{ once: true }}
                className="flex flex-col items-center text-center gap-4 relative z-10"
              >
                <div className="w-16 h-16 rounded-2xl bg-white shadow-xl shadow-slate-200/50 flex items-center justify-center border border-slate-100">
                  {step.icon}
                </div>
                <span className="font-heading font-bold text-slate-900">{step.label}</span>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.5 }}
            className="mt-16 flex justify-center"
          >
            <Link 
              href="/how-it-works"
              className="group flex h-16 items-center justify-center gap-3 rounded-full bg-slate-900 px-10 text-[18px] font-bold text-white transition-all hover:bg-indigo-600 shadow-xl shadow-indigo-900/20"
            >
              Explore the Platform
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </AnimatedSection>
      </section>

      {/* SECTION 3: Reveal DEZAI Club & Labs */}
      <section className="relative w-full py-40 border-t border-slate-100 bg-slate-50">
        <div className="max-w-[1400px] mx-auto px-6">
          <AnimatedSection className="flex flex-col items-center text-center">
            <div className="relative w-32 h-32 mb-10 rounded-2xl overflow-hidden shadow-2xl shadow-slate-200/50 border border-slate-100 ring-4 ring-white">
              <Image 
                src="/Dezai logo.jpeg" 
                alt="DEZAI Idea Logo" 
                fill 
                className="object-cover"
              />
            </div>
            <h2 className="font-heading font-extrabold text-[40px] md:text-[64px] text-slate-900 leading-tight">
              Welcome to <span className="text-gradient-premium">DEZAI Club & Labs</span>
            </h2>
            <p className="mt-6 text-xl md:text-[24px] text-slate-600 max-w-3xl leading-relaxed">
              The world's first multi-disciplinary student research, microcredential co-creation, and institutional publishing network.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* SECTION 4: Future of Research (Traditional vs Next-Gen) */}
      <section className="relative w-full max-w-[1400px] mx-auto py-40 px-6">
        <AnimatedSection className="mb-20 text-center">
          <h2 className="font-heading font-extrabold text-[40px] md:text-[56px] text-slate-900">
            The Future of Research
          </h2>
        </AnimatedSection>

        <div className="grid md:grid-cols-2 gap-8 md:gap-16 relative">
          <AnimatedSection delay={0.2} className="relative p-10 md:p-16 rounded-[2.5rem] bg-slate-100 border border-slate-200 opacity-70">
            <h3 className="font-heading font-bold text-slate-500 text-[24px] mb-8">Traditional Lifecycle</h3>
            <ul className="space-y-6">
              {[
                "Built for physical archives",
                "Limited departmental reach",
                "No commercial verification",
                "Host university bears publishing costs"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-4 text-slate-600 text-[18px]">
                  <div className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-2.5" />
                  {item}
                </li>
              ))}
            </ul>
          </AnimatedSection>

          <AnimatedSection delay={0.4} className="relative p-10 md:p-16 rounded-[2.5rem] bg-white border border-indigo-100 shadow-2xl shadow-indigo-900/5 ring-1 ring-indigo-50">
            <div className="absolute top-0 right-0 p-8">
              <Sparkles className="w-8 h-8 text-indigo-500" />
            </div>
            <h3 className="font-heading font-extrabold text-indigo-600 text-[32px] mb-8">Next-Generation Lifecycle</h3>
            <ul className="space-y-6">
              {[
                "Built for global impact and distribution",
                "Transforms papers into interactive assets",
                "Verifiable cryptographic microcredentials",
                "Zero cost to the host university"
              ].map((item, i) => (
                <li key={i} className="flex items-start gap-4 text-slate-900 font-medium text-[20px]">
                  <div className="w-2 h-2 rounded-full bg-indigo-500 mt-2.5 shadow-[0_0_10px_rgba(79,70,229,0.5)]" />
                  {item}
                </li>
              ))}
            </ul>
          </AnimatedSection>
        </div>
      </section>

      {/* SECTION 5: Platform Vision Metrics */}
      <section className="relative w-full bg-slate-900 py-40">
        <div className="max-w-[1400px] mx-auto px-6">
          <AnimatedSection className="mb-24 text-center">
            <span className="text-indigo-400 font-bold tracking-widest uppercase text-sm md:text-base">Platform Vision</span>
            <h2 className="mt-4 font-heading font-extrabold text-[40px] md:text-[64px] text-white">
              Building the Global Ecosystem
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { number: "100+", label: "Universities", icon: <Building2 className="w-8 h-8" /> },
              { number: "10,000+", label: "Researchers", icon: <GraduationCap className="w-8 h-8" /> },
              { number: "1M+", label: "Learners Impacted", icon: <Globe2 className="w-8 h-8" /> }
            ].map((metric, i) => (
              <AnimatedSection key={i} delay={i * 0.2}>
                <div className="p-12 rounded-[2.5rem] bg-slate-800/50 border border-slate-700/50 backdrop-blur-xl flex flex-col items-center text-center">
                  <div className="w-16 h-16 rounded-2xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center mb-8">
                    {metric.icon}
                  </div>
                  <div className="font-display font-bold text-[56px] text-white mb-2">{metric.number}</div>
                  <div className="text-slate-400 font-medium text-[20px]">{metric.label}</div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: Launch Across Campuses Network */}
      <section className="relative w-full max-w-[1400px] mx-auto py-40 px-6 text-center">
        <AnimatedSection>
          <h2 className="font-heading font-extrabold text-[40px] md:text-[56px] text-slate-900 mb-20">
            A Growing Network
          </h2>
          
          <div className="relative flex flex-col items-center">
            {/* Simplified Network Visualization */}
            <div className="flex flex-col items-center gap-12 relative z-10">
              {['University', 'Campus Chapter', 'Domain Leads', 'Researchers', 'Publications', 'Microcredentials'].map((node, i) => (
                <motion.div 
                  key={node}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.2 }}
                  viewport={{ once: true }}
                  className="px-8 py-4 rounded-full bg-white border border-slate-200 shadow-xl shadow-slate-200/50 font-heading font-bold text-slate-800 text-[20px] md:text-[24px]"
                >
                  {node}
                </motion.div>
              ))}
            </div>
            {/* Connecting Line */}
            <div className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-[2px] bg-gradient-to-b from-indigo-100 via-purple-500 to-indigo-100 z-0" />
          </div>
        </AnimatedSection>
      </section>

    </main>
  );
}
