'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Code2, TrendingUp, Compass, Sparkles, CheckCircle2 } from 'lucide-react';
import { SKILLS_DATA, SkillCategory } from '@/data/portfolioData';

export default function Skills() {
  const [activeTab, setActiveTab] = useState<number>(0);

  const categoryIcons: Record<string, React.ElementType> = {
    'Software Engineering': Code2,
    'Digital Marketing': TrendingUp,
    'Product Management': Compass,
  };

  return (
    <section id="skills" className="relative py-24 bg-[#030712] overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-xs font-mono uppercase tracking-widest">
            <span>Capabilities & Mastery</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-100 tracking-tight">
            Categorized <span className="text-gradient-electric">Skills Matrix</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-400">
            A comprehensive overview of technical tools, marketing engines, and product frameworks refined over 10+ years of active industry practice.
          </p>
        </div>

        {/* Tab Navigation Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {SKILLS_DATA.map((cat, idx) => {
            const IconComp = categoryIcons[cat.title] || Code2;
            const isActive = activeTab === idx;
            return (
              <button
                key={cat.title}
                onClick={() => setActiveTab(idx)}
                className={`flex items-center space-x-2.5 px-6 py-3.5 rounded-2xl text-sm font-semibold transition-all duration-300 ${
                  isActive
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-500 text-white shadow-xl shadow-blue-500/25 scale-105'
                    : 'bg-slate-900/80 text-slate-400 hover:text-slate-200 border border-slate-800/80 hover:bg-slate-800'
                }`}
              >
                <IconComp className="w-4 h-4" />
                <span>{cat.title}</span>
              </button>
            );
          })}
        </div>

        {/* Tab Content Display */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="space-y-8"
          >
            {/* Category Description Banner */}
            <div className="p-6 rounded-2xl glass-panel border border-slate-800/80 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="space-y-1">
                <h3 className="text-xl font-bold text-slate-100 flex items-center gap-2">
                  <span>{SKILLS_DATA[activeTab].title}</span>
                  <Sparkles className="w-4 h-4 text-cyan-400" />
                </h3>
                <p className="text-sm text-slate-400">{SKILLS_DATA[activeTab].description}</p>
              </div>
              <span className="text-xs font-mono px-3 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700/80">
                {SKILLS_DATA[activeTab].skills.length} Specializations
              </span>
            </div>

            {/* Grid of Skill Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
              {SKILLS_DATA[activeTab].skills.map((skill, idx) => (
                <motion.div
                  key={skill.name}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.3, delay: idx * 0.03 }}
                  className={`p-5 rounded-2xl glass-panel glass-panel-hover border relative group flex flex-col justify-between space-y-4 ${
                    skill.highlight
                      ? 'border-blue-500/40 bg-gradient-to-b from-blue-950/20 to-slate-900/60'
                      : 'border-slate-800/80'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <CheckCircle2
                        className={`w-4 h-4 ${
                          skill.highlight ? 'text-cyan-400' : 'text-blue-500/70'
                        }`}
                      />
                      <span className="font-bold text-slate-100 text-sm sm:text-base group-hover:text-cyan-400 transition-colors">
                        {skill.name}
                      </span>
                    </div>

                    {skill.highlight && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                        Top Skill
                      </span>
                    )}
                  </div>

                  {/* Level Bar */}
                  <div className="space-y-1.5 pt-2">
                    <div className="flex justify-between text-xs text-slate-400 font-mono">
                      <span>Proficiency</span>
                      <span className="text-slate-200">{skill.level}%</span>
                    </div>
                    <div className="h-2 w-full bg-slate-950 rounded-full overflow-hidden p-0.5 border border-slate-800">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: idx * 0.03 }}
                        className={`h-full rounded-full ${
                          skill.highlight
                            ? 'bg-gradient-to-r from-blue-500 via-cyan-400 to-purple-500'
                            : 'bg-blue-600'
                        }`}
                      />
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
