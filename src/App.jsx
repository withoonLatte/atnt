import React, { useState, useEffect, useMemo } from 'react';
import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import BrandMarquee from './components/BrandMarquee';
import BentoShowcase from './components/BentoShowcase';
import StickyStorySection from './components/StickyStorySection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import QuoteCartDrawer from './components/QuoteCartDrawer';
import { X, ArrowUpRight, ArrowUp, CheckCircle2, Plus, Check } from 'lucide-react';
import { useScrollSpy } from './hooks/useEditorialMotion';

export default function App() {
  const sectionIds = useMemo(() => ['hero', 'services', 'about', 'contact'], []);
  const spySection = useScrollSpy(sectionIds, 160);
  const [selectedService, setSelectedService] = useState(null);
  const [quoteItems, setQuoteItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 480);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!selectedService) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedService(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedService]);

  const handleNavigate = (sectionId) => {
    if (sectionId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const element = document.getElementById(sectionId);
    if (element) {
      const offset = 80;
      const top = element.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const handleToggleQuoteItem = (service) => {
    setQuoteItems((prev) => {
      const exists = prev.some((i) => i.id === service.id);
      if (exists) return prev.filter((i) => i.id !== service.id);
      return [...prev, service];
    });
  };

  const handleRemoveQuoteItem = (id) => {
    setQuoteItems((prev) => prev.filter((i) => i.id !== id));
  };

  const handleProceedToForm = () => {
    setIsCartOpen(false);
    handleNavigate('contact');
  };

  const isSelectedInCart =
    selectedService && quoteItems.some((item) => item.id === selectedService.id);

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 selection:bg-emerald-600 selection:text-white">
      <Navbar
        activeSection={spySection}
        onNavigate={handleNavigate}
        onOpenQuote={() => handleNavigate('contact')}
        quoteCount={quoteItems.length}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-grow">
        <section id="hero">
          <HeroBanner
            onExploreServices={() => handleNavigate('services')}
            onRequestQuote={() => handleNavigate('contact')}
          />
        </section>

        <BrandMarquee />

        <BentoShowcase
          quoteItems={quoteItems}
          onToggleQuoteItem={handleToggleQuoteItem}
          onSelectService={(svc) => setSelectedService(svc)}
          onOpenCart={() => setIsCartOpen(true)}
        />

        <StickyStorySection onRequestQuote={() => handleNavigate('contact')} />

        <ContactSection
          quoteItems={quoteItems}
          onRemoveQuoteItem={handleRemoveQuoteItem}
        />
      </main>

      <Footer onNavigate={handleNavigate} />

      {/* Slide-over Quote Cart Drawer */}
      <QuoteCartDrawer
        isOpen={isCartOpen}
        items={quoteItems}
        onClose={() => setIsCartOpen(false)}
        onRemoveItem={handleRemoveQuoteItem}
        onClear={() => setQuoteItems([])}
        onProceedToForm={handleProceedToForm}
      />

      {/* Floating Back-to-Top Pill */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="กลับขึ้นด้านบน"
        className={`fixed bottom-6 right-6 z-40 h-11 px-4 rounded-full bg-slate-900/90 hover:bg-emerald-600 text-white backdrop-blur-md shadow-editorial border border-white/10 inline-flex items-center gap-1.5 text-xs font-medium transition-all duration-300 ${
          showBackToTop
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
        <span className="hidden sm:inline">ขึ้นบน</span>
      </button>

      {/* Service Detail Modal */}
      {selectedService && (
        <div
          className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/55 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          onClick={() => setSelectedService(null)}
        >
          <div
            className="bg-white max-w-2xl w-full p-6 sm:p-9 rounded-3xl border border-slate-200 shadow-editorial my-auto space-y-6 animate-modal-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-slate-100">
              <span className="inline-flex items-center gap-2 text-[11px] font-semibold text-emerald-800 bg-emerald-50 px-3 py-1 rounded-full uppercase tracking-[0.1em] border border-emerald-200/60">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                {selectedService.category}
              </span>
              <button
                onClick={() => setSelectedService(null)}
                className="brand-btn-circular"
                aria-label="ปิดหน้าต่าง"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div>
              <h3
                id="service-modal-title"
                className="text-2xl sm:text-3xl font-medium text-slate-900 leading-tight mb-1"
              >
                {selectedService.titleTh}
              </h3>
              <p className="text-xs font-medium text-slate-500">{selectedService.titleEn}</p>
            </div>

            <p className="text-sm text-slate-600 leading-relaxed bg-[#F8FAFC] p-5 rounded-2xl border border-slate-200/60">
              {selectedService.shortDesc}
            </p>

            <div className="space-y-3">
              <h4 className="text-xs font-semibold text-slate-900 uppercase tracking-[0.1em]">
                ขอบเขตและคุณสมบัติเด่น
              </h4>
              <div className="space-y-2.5">
                {selectedService.features.map((feat, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2
                      className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{feat}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-5 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
              <button
                onClick={() => handleToggleQuoteItem(selectedService)}
                className={
                  isSelectedInCart
                    ? 'brand-btn-accent text-sm'
                    : 'brand-btn-secondary text-sm'
                }
              >
                {isSelectedInCart ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    <span>อยู่ในรายการแล้ว</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-4 h-4" aria-hidden="true" />
                    <span>เพิ่มลงรายการขอราคา</span>
                  </>
                )}
              </button>

              <button
                onClick={() => {
                  if (!isSelectedInCart) handleToggleQuoteItem(selectedService);
                  setSelectedService(null);
                  handleNavigate('contact');
                }}
                className="brand-btn-primary text-sm"
              >
                <span>ขอใบเสนอราคาทันที</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
