"use client";

import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/ui/animated-section";
import { Activity, CreditCard, LayoutDashboard, FileText, ArrowUpRight, BarChart3, Users, Award } from "lucide-react";

export default function Dashboards() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-start bg-slate-900 pt-32 pb-40 overflow-hidden">
      <div className="w-full max-w-[1400px] px-6">
        
        {/* Header */}
        <AnimatedSection className="text-center max-w-4xl mx-auto mb-32">
          <span className="text-indigo-400 font-bold tracking-widest uppercase text-sm md:text-base mb-4 block">Command Center</span>
          <h1 className="font-display font-extrabold text-[56px] md:text-[80px] leading-tight text-white tracking-tight">
            The DEZAI Engine
          </h1>
          <p className="mt-8 text-[20px] md:text-[24px] text-slate-400 font-medium">
            A unified, enterprise-grade portal managing global publications, university metrics, and student royalties.
          </p>
        </AnimatedSection>

        {/* Dashboard Showcase Layering */}
        <div className="relative w-full max-w-6xl mx-auto h-[1200px] md:h-[900px]">
          
          {/* Background Ambient Glows */}
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-indigo-500/20 blur-[120px] rounded-full pointer-events-none" />
          <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-purple-500/20 blur-[120px] rounded-full pointer-events-none" />

          {/* Student Dashboard (Foreground) */}
          <AnimatedSection delay={0.2} className="absolute left-0 right-0 md:left-auto md:right-12 top-0 z-30 w-full md:w-[600px]">
            <div className="bg-slate-950/80 backdrop-blur-2xl border border-slate-800 rounded-2xl shadow-2xl shadow-black overflow-hidden ring-1 ring-white/10 transition-transform hover:-translate-y-2 duration-500">
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/50">
                <div className="flex items-center gap-3">
                  <LayoutDashboard className="w-5 h-5 text-indigo-400" />
                  <span className="font-heading font-bold text-white">Student Portal</span>
                </div>
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-slate-700" />
                  <div className="w-3 h-3 rounded-full bg-slate-700" />
                  <div className="w-3 h-3 rounded-full bg-slate-700" />
                </div>
              </div>
              <div className="p-6 grid grid-cols-2 gap-4">
                <div className="col-span-2 p-6 rounded-xl bg-slate-900 border border-slate-800 flex justify-between items-center">
                  <div>
                    <p className="text-slate-400 text-sm font-medium mb-1">Total Royalties</p>
                    <p className="text-3xl font-display font-bold text-white">$1,240.50</p>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-indigo-500/20 flex items-center justify-center text-indigo-400">
                    <CreditCard className="w-6 h-6" />
                  </div>
                </div>
                <div className="p-5 rounded-xl bg-slate-900 border border-slate-800">
                  <FileText className="w-5 h-5 text-purple-400 mb-3" />
                  <p className="text-slate-400 text-sm font-medium">Publications</p>
                  <p className="text-2xl font-bold text-white mt-1">3 <span className="text-emerald-400 text-sm ml-2">+1 Pending</span></p>
                </div>
                <div className="p-5 rounded-xl bg-slate-900 border border-slate-800">
                  <Award className="w-5 h-5 text-amber-400 mb-3" />
                  <p className="text-slate-400 text-sm font-medium">Skill Passports</p>
                  <p className="text-2xl font-bold text-white mt-1">4 <span className="text-indigo-400 text-sm ml-2">Verified</span></p>
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* Campus Lead Dashboard (Midground) */}
          <AnimatedSection delay={0.4} className="absolute left-0 right-0 md:left-12 top-[400px] md:top-32 z-20 w-full md:w-[650px]">
            <div className="bg-slate-900/90 backdrop-blur-xl border border-slate-700/50 rounded-2xl shadow-2xl shadow-black/50 overflow-hidden ring-1 ring-white/5 opacity-90 transition-all hover:opacity-100 hover:-translate-y-2 duration-500 hover:z-40">
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-950/50">
                <div className="flex items-center gap-3">
                  <Activity className="w-5 h-5 text-purple-400" />
                  <span className="font-heading font-bold text-white">Campus Lead Center</span>
                </div>
              </div>
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-white font-medium">Live Submission Pipeline</h3>
                  <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 text-xs rounded-full border border-emerald-500/20 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> Live
                  </span>
                </div>
                <div className="space-y-3">
                  {[
                    { title: "Generative AI Architectures", author: "Sarah J.", status: "Under Review", color: "amber" },
                    { title: "DeFi Payment Protocols", author: "Michael T.", status: "Approved", color: "emerald" },
                    { title: "Spatial Computing UI", author: "Elena R.", status: "Transformation", color: "indigo" }
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between p-4 rounded-lg bg-slate-950/50 border border-slate-800">
                      <div>
                        <p className="text-white font-medium text-sm">{item.title}</p>
                        <p className="text-slate-500 text-xs mt-1">Author: {item.author}</p>
                      </div>
                      <span className={`text-${item.color}-400 text-xs px-2 py-1 bg-${item.color}-500/10 rounded-md`}>
                        {item.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </AnimatedSection>

          {/* University Dashboard (Background) */}
          <AnimatedSection delay={0.6} className="absolute left-0 right-0 md:left-[20%] top-[800px] md:top-80 z-10 w-full md:w-[700px]">
            <div className="bg-slate-800/80 backdrop-blur-lg border border-slate-700/30 rounded-2xl shadow-2xl shadow-black/40 overflow-hidden ring-1 ring-white/5 opacity-60 transition-all hover:opacity-100 hover:-translate-y-2 duration-500 hover:z-50 scale-95 hover:scale-100 origin-bottom">
              <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800/50 bg-slate-900/50">
                <div className="flex items-center gap-3">
                  <BarChart3 className="w-5 h-5 text-emerald-400" />
                  <span className="font-heading font-bold text-white">University Analytics</span>
                </div>
              </div>
              <div className="p-8 flex gap-8">
                <div className="w-1/3 space-y-6">
                  <div>
                    <p className="text-slate-400 text-sm font-medium mb-1">Global Ranking</p>
                    <p className="text-4xl font-display font-bold text-white flex items-center gap-2">
                      #4 <ArrowUpRight className="w-6 h-6 text-emerald-400" />
                    </p>
                  </div>
                  <div>
                    <p className="text-slate-400 text-sm font-medium mb-1">Active Students</p>
                    <p className="text-3xl font-bold text-white">1,204</p>
                  </div>
                </div>
                <div className="w-2/3 h-32 rounded-xl bg-slate-900 border border-slate-700/50 flex items-end p-4 gap-2">
                  {/* Mock Chart Bars */}
                  {[40, 70, 45, 90, 60, 100, 85].map((height, i) => (
                    <div key={i} className="flex-1 bg-indigo-500/20 hover:bg-indigo-500/40 transition-colors rounded-t-sm" style={{ height: `${height}%` }} />
                  ))}
                </div>
              </div>
            </div>
          </AnimatedSection>

        </div>

      </div>
    </main>
  );
}
