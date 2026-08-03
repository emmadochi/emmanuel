'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Send,
  Mail,
  MessageSquare,
  Calendar,
  Sparkles,
  CheckCircle2,
  PhoneCall,
  DollarSign,
  Briefcase,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { PERSONAL_INFO } from '@/data/portfolioData';
import { IconGithub, IconLinkedin, IconTwitter, IconWhatsapp } from '@/components/ui/Icons';

interface ContactProps {
  onOpenCalendly: () => void;
  selectedServicePreset?: string;
}

export default function Contact({ onOpenCalendly, selectedServicePreset }: ContactProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    budget: '$10k - $25k',
    projectType: selectedServicePreset || 'Full Stack Web Development',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const budgets = ['$5k - $10k', '$10k - $25k', '$25k - $50k', '$50k+'];
  const projectTypes = [
    'Full Stack Web Development',
    'Mobile App Development',
    'SaaS Development',
    'Digital Marketing & Paid Ads',
    'UI/UX & Brand Strategy',
    'Product Management / Advisory',
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
      });
    }, 1000);
  };

  return (
    <section id="contact" className="relative py-24 bg-slate-950/90 border-t border-slate-800/60 overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-blue-600/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono uppercase tracking-widest">
            <span>Let's Build Something Exceptional</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-slate-100 tracking-tight">
            Start Your <span className="text-gradient-electric">Project Inquiry</span>
          </h2>
          <p className="text-base sm:text-lg text-slate-400">
            Have a project in mind, need technical leadership, or want to scale your marketing ROI? Send a message or schedule a call.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Info & Social Channels */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-8"
          >
            <div className="p-8 rounded-3xl glass-panel border border-slate-800/80 space-y-6">
              <h3 className="text-2xl font-bold text-slate-100">Direct Contact</h3>
              <p className="text-sm text-slate-400 leading-relaxed">
                I operate globally with rapid turnarounds. Reach out through any of these direct channels for instant responses.
              </p>

              {/* Direct Info List */}
              <div className="space-y-4 pt-2">
                <a
                  href={PERSONAL_INFO.socials.email}
                  className="flex items-center space-x-3.5 p-3.5 rounded-2xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 group-hover:scale-110 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-slate-500 uppercase">Email Address</span>
                    <p className="text-sm font-semibold truncate">{PERSONAL_INFO.email}</p>
                  </div>
                </a>

                <a
                  href={PERSONAL_INFO.socials.whatsapp}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center space-x-3.5 p-3.5 rounded-2xl bg-slate-900/80 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400 group-hover:scale-110 transition-transform">
                    <IconWhatsapp className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-slate-500 uppercase">WhatsApp Instant</span>
                    <p className="text-sm font-semibold">{PERSONAL_INFO.whatsapp}</p>
                  </div>
                </a>
              </div>

              {/* Booking Button Card */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-blue-950/40 to-purple-950/40 border border-blue-500/30 space-y-3">
                <div className="flex items-center space-x-2 text-cyan-400 font-bold text-sm">
                  <Calendar className="w-4 h-4" />
                  <span>Prefer an Instant Video Call?</span>
                </div>
                <p className="text-xs text-slate-300">
                  Select a convenient slot on my calendar for a 1-on-1 strategy call.
                </p>
                <a
                  href={PERSONAL_INFO.whatsappLinks.bookCall}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-500/25 transition-all flex items-center justify-center space-x-2"
                >
                  <span>Book Strategy Call</span>
                  <Sparkles className="w-4 h-4 text-cyan-300" />
                </a>
              </div>

              {/* Social Icons Bar */}
              <div className="pt-2">
                <span className="text-xs font-mono text-slate-500 uppercase block mb-3">Connect On Social</span>
                <div className="flex items-center gap-3">
                  {[
                    { icon: IconGithub, href: PERSONAL_INFO.socials.github, label: 'GitHub' },
                    { icon: IconLinkedin, href: PERSONAL_INFO.socials.linkedin, label: 'LinkedIn' },
                    { icon: IconTwitter, href: PERSONAL_INFO.socials.twitter, label: 'Twitter' },
                    { icon: IconWhatsapp, href: PERSONAL_INFO.socials.whatsapp, label: 'WhatsApp' },
                  ].map((s, idx) => {
                    const IconComp = s.icon;
                    return (
                      <a
                        key={idx}
                        href={s.href}
                        target="_blank"
                        rel="noreferrer"
                        className="p-3 rounded-xl bg-slate-900 hover:bg-blue-600 border border-slate-800 hover:border-blue-500 text-slate-400 hover:text-white transition-all hover:scale-110"
                        title={s.label}
                      >
                        <IconComp className="w-5 h-5" />
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Premium Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <div className="p-8 sm:p-10 rounded-3xl glass-panel border border-slate-800/80 shadow-2xl">
              {submitted ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-100">Inquiry Received Successfully!</h3>
                  <p className="text-slate-400 text-sm max-w-md mx-auto">
                    Thank you for reaching out. I have received your project details and will reply within 2-4 business hours.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-6 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Name & Email Row */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="text-xs font-mono text-slate-300 uppercase">Your Name *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="e.g. Sarah Jenkins"
                        className="w-full px-4 py-3.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-600"
                      />
                    </div>

                    <div className="space-y-2">
                      <label className="text-xs font-mono text-slate-300 uppercase">Email Address *</label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="sarah@company.com"
                        className="w-full px-4 py-3.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-600"
                      />
                    </div>
                  </div>

                  {/* Company */}
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-slate-300 uppercase">Company / Organization</label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="e.g. Apex FinTech Solutions"
                      className="w-full px-4 py-3.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-600"
                    />
                  </div>

                  {/* Project Type Selector */}
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-slate-300 uppercase flex items-center space-x-1">
                      <Briefcase className="w-3.5 h-3.5 text-blue-400" />
                      <span>Project Category</span>
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {projectTypes.map((pt) => (
                        <button
                          key={pt}
                          type="button"
                          onClick={() => setFormData({ ...formData, projectType: pt })}
                          className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold text-left transition-all border ${
                            formData.projectType === pt
                              ? 'bg-blue-600/20 text-cyan-300 border-blue-500/50'
                              : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200'
                          }`}
                        >
                          {pt}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Budget Selector */}
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-slate-300 uppercase flex items-center space-x-1">
                      <DollarSign className="w-3.5 h-3.5 text-emerald-400" />
                      <span>Estimated Budget Range</span>
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {budgets.map((b) => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => setFormData({ ...formData, budget: b })}
                          className={`py-2.5 rounded-xl text-xs font-semibold text-center transition-all border ${
                            formData.budget === b
                              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                              : 'bg-slate-950 text-slate-400 border-slate-800 hover:text-slate-200'
                          }`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-2">
                    <label className="text-xs font-mono text-slate-300 uppercase">Project Brief & Details *</label>
                    <textarea
                      required
                      rows={4}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Describe your project goals, timelines, target outcome..."
                      className="w-full px-4 py-3.5 rounded-xl bg-slate-950 border border-slate-800 text-slate-100 text-sm focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all placeholder:text-slate-600 resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 rounded-xl bg-gradient-to-r from-blue-600 via-blue-500 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-bold text-sm shadow-xl shadow-blue-500/25 transition-all flex items-center justify-center space-x-2 disabled:opacity-50"
                  >
                    {loading ? (
                      <span>Sending Inquiry...</span>
                    ) : (
                      <>
                        <span>Submit Project Inquiry</span>
                        <Send className="w-4 h-4" />
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
