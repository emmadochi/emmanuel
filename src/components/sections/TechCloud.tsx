'use client';

import React from 'react';
import { TECHNOLOGIES_LOGOS } from '@/data/portfolioData';

export default function TechCloud() {
  const marqueeItems = [...TECHNOLOGIES_LOGOS, ...TECHNOLOGIES_LOGOS];

  return (
    <section className="py-16 bg-slate-950/90 border-y border-slate-800/60 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 text-center">
        <span className="text-xs font-mono text-slate-400 uppercase tracking-widest">
          Technologies & Ecosystems I Master
        </span>
      </div>

      {/* Marquee Container */}
      <div className="relative w-full overflow-hidden mask-horizontal">
        <div className="flex animate-marquee space-x-6 sm:space-x-8">
          {marqueeItems.map((tech, idx) => (
            <div
              key={`${tech.name}-${idx}`}
              className="flex items-center space-x-3 px-5 py-3 rounded-2xl bg-slate-900/60 border border-slate-800/80 backdrop-blur-md shadow-sm shrink-0 hover:border-blue-500/40 hover:bg-slate-800/80 transition-all duration-300 group cursor-default"
            >
              <div className="w-2.5 h-2.5 rounded-full bg-blue-500 group-hover:scale-125 transition-transform" />
              <span className="text-sm font-bold text-slate-200 group-hover:text-cyan-400 transition-colors">
                {tech.name}
              </span>
              <span className="text-[10px] font-mono text-slate-500 uppercase px-2 py-0.5 rounded bg-slate-950">
                {tech.category}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
