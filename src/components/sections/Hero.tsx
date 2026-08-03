'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Sparkles,
  Code,
  Smartphone,
  Server,
  Layers,
  Share2,
  CheckCircle2,
  Calendar,
  Terminal,
} from 'lucide-react';
import { PERSONAL_INFO } from '@/data/portfolioData';

interface HeroProps {
  onOpenCalendly: () => void;
}

export default function Hero({ onOpenCalendly }: HeroProps) {
  const [roleIndex, setRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(120);

  const roles = PERSONAL_INFO.heroRoles;

  useEffect(() => {
    const handleType = () => {
      const fullText = roles[roleIndex];

      if (!isDeleting) {
        setCurrentText(fullText.substring(0, currentText.length + 1));
        setTypingSpeed(100);

        if (currentText === fullText) {
          setTimeout(() => setIsDeleting(true), 1800);
        }
      } else {
        setCurrentText(fullText.substring(0, currentText.length - 1));
        setTypingSpeed(50);

        if (currentText === '') {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
        }
      }
    };

    const timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, roleIndex, roles, typingSpeed]);

  const floatingBadges = [
    { name: 'React', icon: Code, color: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30', pos: 'top-4 -left-4 sm:-left-8' },
    { name: 'Flutter', icon: Smartphone, color: 'text-blue-400 bg-blue-500/10 border-blue-500/30', pos: 'top-1/3 -right-4 sm:-right-8' },
    { name: 'Laravel', icon: Server, color: 'text-red-400 bg-red-500/10 border-red-500/30', pos: 'bottom-20 -left-6 sm:-left-10' },
    { name: 'Meta Ads', icon: Share2, color: 'text-purple-400 bg-purple-500/10 border-purple-500/30', pos: 'bottom-4 -right-4 sm:-right-6' },
  ];

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden">
      {/* Animated Glowing Blobs */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/15 rounded-full blur-[140px] pointer-events-none animate-pulse-glow" />
      <div className="absolute bottom-10 left-10 w-[350px] h-[350px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-20 right-10 w-[300px] h-[300px] bg-cyan-500/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="lg:col-span-7 flex flex-col items-start space-y-6 text-left"
          >
            {/* Main Greeting Heading */}
            <div className="space-y-2">
              <h2 className="text-xl sm:text-2xl font-mono text-cyan-400 font-semibold tracking-wide flex items-center gap-2">
                <span>Hello, I'm</span>
                <span className="text-slate-100 font-sans font-bold">{PERSONAL_INFO.name}</span>
              </h2>

              <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-slate-100 leading-[1.1]">
                Software Engineer <br />
                <span className="text-gradient-electric">& Digital Marketer</span>
              </h1>
            </div>

            {/* Animated Typing Effect */}
            <div className="h-12 flex items-center space-x-3 bg-slate-900/40 px-4 py-2 rounded-xl border border-slate-800/60 font-mono text-sm sm:text-lg">
              <Terminal className="w-5 h-5 text-blue-400 shrink-0" />
              <span className="text-slate-400">Specializing in:</span>
              <span className="font-bold text-cyan-400 border-r-2 border-cyan-400 pr-1 animate-pulse">
                {currentText}
              </span>
            </div>

            {/* Display Badges */}
            <div className="flex flex-wrap gap-2 pt-1">
              {PERSONAL_INFO.displayBadges.map((badge, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-md text-xs font-medium bg-slate-900/90 text-slate-300 border border-slate-800"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                  <span>{badge}</span>
                </span>
              ))}
            </div>

            {/* Sub-headline description */}
            <p className="text-base sm:text-lg text-slate-400 max-w-2xl font-normal leading-relaxed">
              With over <span className="text-slate-200 font-semibold">10+ years of experience</span>, I bridge the gap between engineering scalable digital applications and executing data-driven digital growth strategies that generate millions in business revenue.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4 w-full sm:w-auto">
              <a
                href="#projects"
                className="group relative inline-flex items-center justify-center px-7 py-4 text-sm font-bold text-white bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 rounded-xl shadow-xl shadow-blue-500/25 hover:shadow-blue-500/40 hover:scale-[1.02] transition-all duration-300 overflow-hidden"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                <span className="relative flex items-center space-x-2">
                  <span>View My Work</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </a>

              <a
                href={PERSONAL_INFO.whatsappLinks.letsBuild}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-7 py-4 text-sm font-bold text-slate-200 hover:text-white bg-slate-900/90 hover:bg-slate-800 border border-slate-700/80 rounded-xl transition-all shadow-md hover:scale-[1.02] space-x-2"
              >
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>Let's Build Something</span>
              </a>

              <a
                href={PERSONAL_INFO.whatsappLinks.bookCall}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-5 py-4 text-sm font-medium text-slate-400 hover:text-slate-200 bg-transparent hover:bg-slate-900/60 rounded-xl transition-all border border-slate-800/40 space-x-2"
              >
                <Calendar className="w-4 h-4 text-purple-400" />
                <span>Book 15-min Call</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column Portrait Frame with Floating Tech Icons */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5 relative flex items-center justify-center"
          >
            <div className="relative w-full max-w-[380px] sm:max-w-[420px] aspect-[4/5] rounded-3xl p-1 bg-gradient-to-tr from-blue-600 via-cyan-500 to-purple-600 shadow-2xl shadow-blue-500/20 group">
              {/* Card Container */}
              <div className="relative w-full h-full rounded-[23px] overflow-hidden bg-slate-950 flex items-center justify-center">
                {/* Background Grid inside frame */}
                <div className="absolute inset-0 bg-grid-pattern opacity-30" />

                {/* Profile Image using workspace user image */}
                <Image
                  src="/images/imageEdited.png"
                  alt={PERSONAL_INFO.name}
                  fill
                  className="object-cover object-top hover:scale-105 transition-transform duration-700"
                  priority
                />

                {/* Overlay Soft Gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/20 to-transparent" />

                {/* Bottom Card Title Banner */}
                <div className="absolute bottom-4 inset-x-4 p-4 rounded-2xl glass-panel border border-slate-800/80 backdrop-blur-xl space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-white">{PERSONAL_INFO.name}</span>
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/20 text-blue-400 border border-blue-500/30">
                      10+ YRS EXP
                    </span>
                  </div>
                  <p className="text-xs text-slate-400">Software Architect & Growth Strategist</p>
                </div>
              </div>

              {/* Floating Tech Badges around portrait */}
              {floatingBadges.map((badge, idx) => {
                const IconComp = badge.icon;
                return (
                  <motion.div
                    key={badge.name}
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 4 + idx, repeat: Infinity, ease: 'easeInOut' }}
                    className={`absolute ${badge.pos} z-30 inline-flex items-center space-x-2 px-3 py-2 rounded-xl backdrop-blur-xl border ${badge.color} shadow-xl`}
                  >
                    <IconComp className="w-4 h-4" />
                    <span className="text-xs font-bold text-slate-200">{badge.name}</span>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
