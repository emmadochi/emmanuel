'use client';

import React from 'react';
import { ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '@/data/portfolioData';
import { IconGithub, IconLinkedin, IconTwitter, IconWhatsapp } from '@/components/ui/Icons';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-slate-950 border-t border-slate-800/80 pt-16 pb-12 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-12 border-b border-slate-800/60">
          {/* Brand Col */}
          <div className="md:col-span-5 space-y-4">
            <a href="#hero" className="flex items-center space-x-3 text-slate-100 font-bold text-xl">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 to-cyan-500 p-[1px]">
                <div className="w-full h-full bg-slate-950 rounded-[11px] flex items-center justify-center font-extrabold text-cyan-400">
                  AV
                </div>
              </div>
              <span className="font-bold text-slate-100">{PERSONAL_INFO.name}</span>
            </a>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Senior Software Engineer & Digital Marketing Strategist with 10+ years of experience engineering scalable products and growing online businesses.
            </p>
          </div>

          {/* Nav Links */}
          <div className="md:col-span-4 space-y-3">
            <span className="text-xs font-mono text-slate-500 uppercase tracking-widest block">Navigation</span>
            <div className="grid grid-cols-2 gap-2 text-sm text-slate-400">
              <a href="#about" className="hover:text-cyan-400 transition-colors">About</a>
              <a href="#skills" className="hover:text-cyan-400 transition-colors">Skills Matrix</a>
              <a href="#projects" className="hover:text-cyan-400 transition-colors">Featured Projects</a>
              <a href="#services" className="hover:text-cyan-400 transition-colors">Services & Advisory</a>
              <a href="#process" className="hover:text-cyan-400 transition-colors">My Process</a>
              <a href="#contact" className="hover:text-cyan-400 transition-colors">Contact</a>
            </div>
          </div>

          {/* Socials */}
          <div className="md:col-span-3 space-y-3">
            <span className="text-xs font-mono text-slate-500 uppercase tracking-widest block">Connect</span>
            <div className="flex items-center space-x-3">
              {[
                { icon: IconGithub, href: PERSONAL_INFO.socials.github, title: 'GitHub' },
                { icon: IconLinkedin, href: PERSONAL_INFO.socials.linkedin, title: 'LinkedIn' },
                { icon: IconTwitter, href: PERSONAL_INFO.socials.twitter, title: 'Twitter' },
                { icon: IconWhatsapp, href: PERSONAL_INFO.socials.whatsapp, title: 'WhatsApp' },
              ].map((s, idx) => {
                const Icon = s.icon;
                return (
                  <a
                    key={idx}
                    href={s.href}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2.5 rounded-xl bg-slate-900 hover:bg-blue-600 border border-slate-800 text-slate-400 hover:text-white transition-all"
                    title={s.title}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p className="flex items-center space-x-1">
            <span>© {currentYear} {PERSONAL_INFO.name}. All Rights Reserved.</span>
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition-colors"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
