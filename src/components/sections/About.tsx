'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Award, Briefcase, Users, TrendingUp, DollarSign, CheckCircle, Zap } from 'lucide-react';
import { STATS, PERSONAL_INFO } from '@/data/portfolioData';

export default function About() {
  const iconMap: Record<string, React.ElementType> = {
    'Years Experience': Award,
    'Projects Delivered': Briefcase,
    'Happy Clients': Users,
    'Brands Worked With': Zap,
    'Revenue Influenced': DollarSign,
  };

  return (
    <section id="about" className="relative py-24 bg-slate-950/80 border-y border-slate-800/60 overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[130px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-[350px] h-[350px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono uppercase tracking-widest">
            <span>Storytelling & Impact</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-100 tracking-tight">
            Engineering Rigor Meets <br />
            <span className="text-gradient-electric">Digital Growth Strategy</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-400">
            Over a decade of transforming complex technical challenges into profitable, user-first digital ecosystems.
          </p>
        </div>

        {/* Narrative Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          {/* Secondary Photo Visual */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 relative"
          >
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden glass-panel border border-slate-800/80 shadow-2xl group">
              <Image
                src="/images/_0D43163.jpg"
                alt="Emmanuel Obinezu working"
                fill
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />

              {/* Floating Quote overlay */}
              <div className="absolute bottom-6 left-6 right-6 p-5 rounded-xl bg-slate-900/90 backdrop-blur-md border border-slate-800/80 shadow-xl space-y-2">
                <div className="flex items-center space-x-2 text-cyan-400">
                  <TrendingUp className="w-5 h-5" />
                  <span className="text-xs font-mono font-bold uppercase tracking-wider">Core Philosophy</span>
                </div>
                <p className="text-sm text-slate-300 italic font-sans leading-relaxed">
                  "Code is the engine, but strategic marketing is the fuel. Outstanding software must create measurable business value."
                </p>
              </div>
            </div>
          </motion.div>

          {/* Story Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="space-y-4 text-slate-300 leading-relaxed text-base sm:text-lg">
              <p>
                My journey spans more than <strong className="text-white font-semibold">10 years at the intersection of Software Engineering and Digital Growth</strong>. Unlike traditional developers who stop at clean code, or marketers who rely on surface-level metrics, I operate as a hybrid product builder who bridges both disciplines.
              </p>
              <p>
                I specialize in designing and deploying <strong className="text-white font-semibold">scalable digital applications</strong>—from multi-tenant SaaS platforms and WebRTC video meeting systems to cross-platform mobile apps—while simultaneously running data-driven Meta and Google Ads campaigns that convert cold traffic into loyal brand advocates.
              </p>
              <p>
                Whether helping venture-backed startups launch their MVPs in record time or guiding established brands to scale their annual revenue, my mission remains constant: <strong className="text-cyan-400 font-semibold">building high-impact digital products that solve real business problems and deliver quantifiable financial return</strong>.
              </p>
            </div>

            {/* Key Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
              {[
                '10+ Years Full-Stack Expertise',
                'Scalable Cloud Architecture',
                'High-ROAS Ad Campaigns',
                'Conversion Funnel Engineering',
                'Agile Product Management',
                'Sub-Second Performance Optimization',
              ].map((item, idx) => (
                <div key={idx} className="flex items-center space-x-3 p-3 rounded-xl bg-slate-900/60 border border-slate-800/80">
                  <CheckCircle className="w-5 h-5 text-blue-400 shrink-0" />
                  <span className="text-sm font-semibold text-slate-200">{item}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Animated Statistics Banner */}
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-4 sm:gap-6">
          {STATS.map((stat, idx) => {
            const IconComponent = iconMap[stat.label] || Award;
            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="p-6 rounded-2xl glass-panel glass-panel-hover border border-slate-800/80 text-center flex flex-col items-center justify-center space-y-3 group"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 group-hover:scale-110 group-hover:bg-blue-500/20 transition-all duration-300">
                  <IconComponent className="w-6 h-6" />
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold text-slate-100 font-mono tracking-tight">
                  {stat.prefix}
                  <span>{stat.value}</span>
                  {stat.suffix}
                </div>
                <span className="text-xs sm:text-sm font-medium text-slate-400">{stat.label}</span>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
