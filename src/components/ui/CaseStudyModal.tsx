'use client';

import React from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, CheckCircle2, TrendingUp, Cpu, Layers } from 'lucide-react';
import { Project } from '@/data/portfolioData';
import { IconGithub } from '@/components/ui/Icons';

interface CaseStudyModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function CaseStudyModal({ project, onClose }: CaseStudyModalProps) {
  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="relative w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl overflow-hidden z-10 my-8"
        >
          {/* Header Bar */}
          <div className="flex items-center justify-between p-6 border-b border-slate-800 bg-slate-950/50">
            <div className="space-y-1">
              <span className="text-xs font-mono text-cyan-400 uppercase tracking-widest">
                Case Study Breakdown
              </span>
              <h3 className="text-2xl font-bold text-slate-100">{project.title}</h3>
            </div>
            <button
              onClick={onClose}
              className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="p-6 sm:p-8 space-y-8 max-h-[80vh] overflow-y-auto">
            {/* Project Image Banner */}
            <div className="relative w-full h-64 sm:h-72 rounded-2xl overflow-hidden border border-slate-800">
              <Image
                src={project.image}
                alt={project.title}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent" />
              {project.metrics && (
                <div className="absolute bottom-4 left-4 inline-flex items-center space-x-2 px-4 py-2 rounded-xl bg-slate-950/90 border border-blue-500/30 text-blue-400 text-xs font-mono font-bold backdrop-blur-md">
                  <TrendingUp className="w-4 h-4" />
                  <span>{project.metrics}</span>
                </div>
              )}
            </div>

            {/* Description */}
            <div className="space-y-3">
              <h4 className="text-sm font-mono text-slate-400 uppercase tracking-wider">Executive Overview</h4>
              <p className="text-slate-300 text-base leading-relaxed">{project.fullDesc}</p>
            </div>

            {/* Tech Stack */}
            <div className="space-y-3">
              <h4 className="text-sm font-mono text-slate-400 uppercase tracking-wider">Technology Stack</h4>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 border border-slate-700/80 text-xs font-semibold"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Challenge & Solution Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="p-5 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2">
                <div className="flex items-center space-x-2 text-red-400 font-bold text-sm">
                  <Layers className="w-4 h-4" />
                  <span>The Challenge</span>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">{project.caseStudy.challenge}</p>
              </div>

              <div className="p-5 rounded-2xl bg-slate-950/70 border border-slate-800 space-y-2">
                <div className="flex items-center space-x-2 text-cyan-400 font-bold text-sm">
                  <Cpu className="w-4 h-4" />
                  <span>The Solution</span>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">{project.caseStudy.solution}</p>
              </div>
            </div>

            {/* Key Results */}
            <div className="p-6 rounded-2xl bg-gradient-to-r from-blue-950/30 to-purple-950/30 border border-blue-500/30 space-y-4">
              <h4 className="text-sm font-mono text-cyan-400 uppercase tracking-wider font-bold">
                Quantifiable Impact & Results
              </h4>
              <div className="space-y-2">
                {project.caseStudy.results.map((res, idx) => (
                  <div key={idx} className="flex items-start space-x-3 text-slate-200 text-sm">
                    <CheckCircle2 className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{res}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Footer Links */}
            <div className="flex items-center justify-end space-x-4 pt-4 border-t border-slate-800">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs font-semibold transition-colors"
                >
                  <IconGithub className="w-4 h-4" />
                  <span>GitHub Repository</span>
                </a>
              )}
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-lg shadow-blue-500/25 transition-all"
                >
                  <span>Launch Live Demo</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
