'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { SearchCheck, Compass, Layout, Code, ShieldCheck, Rocket, ArrowRight } from 'lucide-react';
import { PROCESS_STEPS } from '@/data/portfolioData';

export default function Process() {
  const iconMap: Record<string, React.ElementType> = {
    SearchCheck,
    Compass,
    Figma: Layout,
    Code,
    ShieldCheck,
    Rocket,
  };

  return (
    <section id="process" className="relative py-24 bg-slate-950/90 border-t border-slate-800/60 overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute top-1/3 left-10 w-[450px] h-[450px] bg-cyan-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono uppercase tracking-widest">
            <span>Execution Methodology</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-100 tracking-tight">
            My <span className="text-gradient-electric">6-Step Workflow</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-400">
            A battle-tested, structured execution process designed to deliver zero-defect software and predictable growth.
          </p>
        </div>

        {/* 6-Step Process Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 relative">
          {PROCESS_STEPS.map((item, idx) => {
            const IconComponent = iconMap[item.icon] || SearchCheck;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="group p-8 rounded-3xl glass-panel glass-panel-hover border border-slate-800/80 flex flex-col justify-between space-y-6 relative"
              >
                {/* Step Number Badge */}
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-center text-cyan-400 font-mono font-extrabold text-lg group-hover:scale-110 group-hover:border-cyan-500/40 transition-all">
                    {item.step}
                  </div>
                  <span className="text-xs font-mono text-slate-500 uppercase tracking-wider">
                    {item.subtitle}
                  </span>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center space-x-3 text-slate-100">
                    <IconComponent className="w-5 h-5 text-blue-400 group-hover:text-cyan-400 transition-colors" />
                    <h3 className="text-xl font-bold">{item.title}</h3>
                  </div>
                  <p className="text-sm text-slate-400 leading-relaxed">{item.description}</p>
                </div>

                {/* Bottom Progress Connector Line */}
                <div className="w-full h-1 bg-slate-900 rounded-full overflow-hidden border border-slate-800">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: '100%' }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: idx * 0.15 }}
                    className="h-full bg-gradient-to-r from-blue-500 to-cyan-400"
                  />
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
