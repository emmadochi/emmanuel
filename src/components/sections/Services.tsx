'use client';

import React from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  Smartphone,
  Layers,
  Palette,
  Cpu,
  Sparkles,
  TrendingUp,
  Search,
  Target,
  Compass,
  Zap,
  ArrowRight,
  Check,
} from 'lucide-react';
import { SERVICES, Service } from '@/data/portfolioData';

interface ServicesProps {
  onSelectService: (serviceName: string) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  const iconMap: Record<string, React.ElementType> = {
    Code2,
    Smartphone,
    Layers,
    Palette,
    Cpu,
    Sparkles,
    TrendingUp,
    Search,
    Target,
    Compass,
    Zap,
  };

  return (
    <section id="services" className="relative py-24 bg-[#030712] overflow-hidden">
      {/* Ambient Lighting */}
      <div className="absolute top-1/2 right-10 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-400 text-xs font-mono uppercase tracking-widest">
            <span>High-Impact Solutions</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-100 tracking-tight">
            Specialized <span className="text-gradient-electric">Services & Advisory</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-400">
            Tailored engineering development, full-funnel digital marketing, and product growth strategies engineered for maximum revenue impact.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {SERVICES.map((service, idx) => {
            const IconComponent = iconMap[service.icon] || Code2;
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="group p-8 rounded-3xl glass-panel glass-panel-hover border border-slate-800/80 flex flex-col justify-between space-y-6 relative overflow-hidden"
              >
                {/* Top Badge */}
                {service.badge && (
                  <div className="absolute top-6 right-6">
                    <span className="text-[10px] font-mono font-bold uppercase px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20">
                      {service.badge}
                    </span>
                  </div>
                )}

                <div className="space-y-4">
                  {/* Icon Box */}
                  <div className="w-14 h-14 rounded-2xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-400 group-hover:scale-110 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300 shadow-lg shadow-blue-500/10">
                    <IconComponent className="w-7 h-7" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="text-xl font-bold text-slate-100 group-hover:text-cyan-400 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-slate-400 leading-relaxed">{service.shortDesc}</p>
                  </div>

                  {/* Feature Bullets */}
                  <div className="space-y-2 pt-2 border-t border-slate-800/60">
                    {service.features.map((feat, fIdx) => (
                      <div key={fIdx} className="flex items-center space-x-2 text-xs text-slate-300">
                        <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom CTA Button */}
                <button
                  onClick={() => onSelectService(service.title)}
                  className="w-full inline-flex items-center justify-center space-x-2 py-3 rounded-xl bg-slate-900 hover:bg-blue-600 border border-slate-800 hover:border-blue-500 text-xs font-bold text-slate-300 hover:text-white transition-all shadow-md group/btn"
                >
                  <span>Inquire This Service</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
