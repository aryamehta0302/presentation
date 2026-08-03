"use client";

import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/ui/animated-section";
import { X, Check, Building2, ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Partnerships() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-start bg-background pt-32 pb-40">
      <div className="w-full max-w-[1400px] px-6">
        
        {/* Header */}
        <AnimatedSection className="text-center max-w-4xl mx-auto mb-24">
          <span className="text-indigo-600 font-bold tracking-widest uppercase text-sm md:text-base mb-4 block">University Partnerships</span>
          <h1 className="font-display font-extrabold text-[56px] md:text-[80px] leading-tight text-slate-900 tracking-tight">
            Built for Global Scale. <br/> At Zero Cost.
          </h1>
          <p className="mt-8 text-[20px] md:text-[24px] text-slate-600 font-medium">
            Join an elite global network of institutions empowering students to publish, commercialize, and credentialize their research.
          </p>
        </AnimatedSection>

        {/* Traditional vs DEZAI Comparison */}
        <AnimatedSection delay={0.2} className="max-w-6xl mx-auto mb-32">
          <div className="grid md:grid-cols-2 gap-8">
            
            {/* Traditional Card */}
            <div className="p-10 md:p-14 rounded-[2.5rem] bg-slate-50 border border-slate-200">
              <h3 className="font-heading font-bold text-slate-400 text-[24px] mb-8">Traditional Research</h3>
              <ul className="space-y-6">
                {[
                  "Research dies in physical archives",
                  "Limited departmental reach",
                  "No commercial verification or microcredentials",
                  "Host university bears publishing costs",
                  "Zero royalty distribution to students"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-4 text-slate-500 text-[18px]">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-slate-200 flex items-center justify-center mt-0.5">
                      <X className="w-3.5 h-3.5 text-slate-500" />
                    </div>
                    {item}
                  </li>
                ))}
              </ul>
            </div>

            {/* DEZAI Card */}
            <div className="p-10 md:p-14 rounded-[2.5rem] bg-slate-900 text-white shadow-2xl shadow-indigo-900/20 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/20 blur-[80px] rounded-full" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-500/20 blur-[80px] rounded-full" />
              
              <div className="relative z-10">
                <h3 className="font-heading font-extrabold text-white text-[32px] mb-8 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-indigo-500 flex items-center justify-center">
                    <Check className="w-5 h-5 text-white" />
                  </div>
                  DEZAI Club & Labs
                </h3>
                <ul className="space-y-6">
                  {[
                    "Published globally and commercialized",
                    "Transforms papers into interactive assets",
                    "Verifiable cryptographic microcredentials",
                    "Zero cost to the host university",
                    "Continuous royalty payouts to authors"
                  ].map((item, i) => (
                    <li key={i} className="flex items-start gap-4 text-indigo-50 font-medium text-[20px]">
                      <div className="flex-shrink-0 w-6 h-6 rounded-full bg-indigo-500/20 flex items-center justify-center mt-1">
                        <Check className="w-4 h-4 text-indigo-300" />
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

          </div>
        </AnimatedSection>

        {/* Enterprise Onboarding CTA */}
        <AnimatedSection delay={0.4} className="max-w-4xl mx-auto text-center">
          <div className="glass-panel p-12 md:p-20 rounded-[3rem] bg-indigo-50/50 border border-indigo-100 flex flex-col items-center">
            <Building2 className="w-16 h-16 text-indigo-600 mb-8" />
            <h2 className="font-heading font-extrabold text-[40px] text-slate-900 mb-6">
              Establish a DEZAI Chapter
            </h2>
            <p className="text-[20px] text-slate-600 mb-10 max-w-2xl">
              Submit an Expression of Interest (EOI) on behalf of your university administration or faculty board.
            </p>
            <Link 
              href="#"
              className="group flex h-16 items-center justify-center gap-3 rounded-full bg-slate-900 px-10 text-[18px] font-bold text-white transition-all hover:bg-indigo-600 shadow-xl shadow-indigo-900/20"
            >
              Submit Expression of Interest
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </AnimatedSection>

      </div>
    </main>
  );
}
