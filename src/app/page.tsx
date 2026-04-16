'use client';

import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Expertise from './components/Expertise';
import ProjectSection from './components/ProjectSection';
import ClientFeedback from './components/ClientFeedback';
import Footer from './components/Footer';

export default function Home() {
  useEffect(() => {
    const slideElements = document.querySelectorAll('.slide-element');
    slideElements.forEach(el => {
      el.classList.remove('opacity-0', 'translate-y-8');
      el.classList.add('opacity-100', 'translate-y-0');
    });
  }, []);

  return (
    <>
      <Navbar />

      <main className="relative pt-24">
        {/* Grid Overlay */}
        <div className="fixed inset-0 grid-overlay pointer-events-none z-0"></div>
        
        <Hero />
        <Services />
        <Expertise />
        <ProjectSection />
        <ClientFeedback />

      </main>
      
      <Footer />
    </>
  );
}
