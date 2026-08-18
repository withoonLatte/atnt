import React, { useState } from 'react';
import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import SliderSection from './components/SliderSection';
import ServicesGrid from './components/ServicesGrid';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import { X, ArrowRight, CheckCircle2 } from 'lucide-react';

export default function App() {
  const [activeSection, setActiveSection] = useState('hero');
  const [selectedService, setSelectedService] = useState(null);

  const handleNavigate = (sectionId) => {
    setActiveSection(sectionId);
    if (sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleScrollToContact = () => {
    handleNavigate('contact');
  };

  const handleScrollToServices = () => {
    handleNavigate('services');
  };

  const handleSlideCta = (target) => {
    if (target === 'services' || target === 'network' || target === 'cctv') {
      handleNavigate('services');
    } else {
      handleNavigate('contact');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-blue-600 selection:text-white">
      {/* Brand Navbar with Official Logo */}
      <Navbar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenQuote={handleScrollToContact}
      />

      {/* Main Content Sections */}
      <main className="flex-grow">
        {/* 1. Vibrant Hero Banner */}
        <section id="hero">
          <HeroBanner
            onExploreServices={handleScrollToServices}
            onRequestQuote={handleScrollToContact}
          />
        </section>

        {/* 2. Vibrant Highlights Slider */}
        <SliderSection onSelectSlideCta={handleSlideCta} />

        {/* 3. Services Grid & Customer Sectors */}
        <ServicesGrid
          onSelectService={(svc) => setSelectedService(svc)}
          onRequestQuote={handleScrollToContact}
        />

        {/* 4. About ATNT & Official Credentials */}
        <AboutSection onRequestQuote={handleScrollToContact} />

        {/* 5. Contact, Quotation & Integrated Location Map */}
        <ContactSection />
      </main>

      {/* Brand Footer */}
      <Footer onNavigate={handleNavigate} />

      {/* Service Detail Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-white max-w-2xl w-full p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-2xl my-auto space-y-6 animate-in fade-in duration-150">
            <div className="flex items-center justify-between pb-3 border-b border-slate-100">
              <span className="text-xs font-bold text-blue-700 bg-blue-50 px-3 py-1 rounded-full uppercase tracking-wider">
                SOLUTION SPECIFICATION // {selectedService.category}
              </span>
              <button
                onClick={() => setSelectedService(null)}
                className="brand-btn-circular"
              >
                <X className="w-5 h-5 text-slate-700" />
              </button>
            </div>

            <div>
              <h3 className="font-display text-3xl text-slate-900 uppercase leading-none mb-1">
                {selectedService.titleTh}
              </h3>
              <p className="text-xs font-semibold text-slate-500 font-sans">
                {selectedService.titleEn}
              </p>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed bg-slate-50 p-5 rounded-2xl border border-slate-100">
              {selectedService.shortDesc}
            </p>

            <div className="space-y-3">
              <h4 className="text-xs font-bold text-emerald-800 uppercase tracking-wider">
                ขอบเขตและคุณสมบัติเด่นของโซลูชัน:
              </h4>
              <div className="space-y-2">
                {selectedService.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-700 font-medium">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
              <button
                onClick={() => setSelectedService(null)}
                className="brand-btn-secondary text-xs font-bold uppercase tracking-wider"
              >
                ปิดหน้าต่าง
              </button>
              <button
                onClick={() => {
                  setSelectedService(null);
                  handleScrollToContact();
                }}
                className="brand-btn-primary text-xs font-bold uppercase tracking-wider px-6 flex items-center gap-1.5 shadow-md"
              >
                <span>ขอใบเสนอราคาโซลูชันนี้</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
