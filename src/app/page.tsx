'use client';

import React, { useState } from 'react';
import Navbar from '@/components/layout/Navbar';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import Projects from '@/components/sections/Projects';
import Services from '@/components/sections/Services';
import Process from '@/components/sections/Process';
import Testimonials from '@/components/sections/Testimonials';
import TechCloud from '@/components/sections/TechCloud';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/layout/Footer';
import ParticleBackground from '@/components/ui/ParticleBackground';
import MouseSpotlight from '@/components/ui/MouseSpotlight';
import CalendlyModal from '@/components/ui/CalendlyModal';

export default function Home() {
  const [calendlyOpen, setCalendlyOpen] = useState(false);
  const [presetService, setPresetService] = useState('');

  const handleSelectService = (serviceTitle: string) => {
    setPresetService(serviceTitle);
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main className="relative min-h-screen bg-[#030712] text-slate-100 selection:bg-blue-600 selection:text-white overflow-hidden">
      {/* Interactive Backgrounds */}
      <ParticleBackground />
      <MouseSpotlight />

      {/* Sticky Header Navigation */}
      <Navbar onOpenCalendly={() => setCalendlyOpen(true)} />

      {/* Page Sections */}
      <Hero onOpenCalendly={() => setCalendlyOpen(true)} />
      <About />
      <Skills />
      <Projects />
      <Services onSelectService={handleSelectService} />
      <Process />
      <Testimonials />
      <TechCloud />
      <Contact
        onOpenCalendly={() => setCalendlyOpen(true)}
        selectedServicePreset={presetService}
      />

      {/* Footer */}
      <Footer />

      {/* Booking Modal */}
      <CalendlyModal
        isOpen={calendlyOpen}
        onClose={() => setCalendlyOpen(false)}
      />
    </main>
  );
}
