import React, { useState, useEffect } from 'react';
import { Phone, Mail, Menu, X, ChevronRight, ArrowUpRight, ClipboardList } from 'lucide-react';
import { companyInfo } from '../data/companyInfo';
import { useScrollProgress } from '../hooks/useEditorialMotion';

export default function Navbar({
  activeSection,
  onNavigate,
  onOpenQuote,
  quoteCount = 0,
  onOpenCart,
}) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const progress = useScrollProgress();

  const navLinks = [
    { id: 'hero', label: 'หน้าแรก' },
    { id: 'services', label: 'สินค้าและโซลูชัน' },
    { id: 'about', label: 'เกี่ยวกับ ATNT' },
    { id: 'contact', label: 'ติดต่อเรา' },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (id) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-xl border-b border-slate-200/80 shadow-[0_4px_24px_-12px_rgba(15,23,42,0.08)]'
          : 'bg-white/95 backdrop-blur-md border-b border-slate-100'
      }`}
    >
      {/* Top Scroll Progress Bar */}
      <div className="h-[2px] w-full bg-slate-100 relative overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-emerald-600 to-teal-500 transition-[width] duration-75 ease-out"
          style={{ width: `${progress}%` }}
          aria-hidden="true"
        />
      </div>

      {/* Subtle Utility Strip (collapses slightly on scroll) */}
      <div
        className={`hidden md:block bg-[#F8FAFC] border-b border-slate-200/60 px-6 lg:px-10 text-[11px] text-slate-500 transition-all duration-300 overflow-hidden ${
          scrolled ? 'max-h-0 py-0 opacity-0 border-b-0' : 'max-h-10 py-1.5 opacity-100'
        }`}
      >
        <div className="max-w-[1440px] mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-medium text-slate-800">{companyInfo.nameTh}</span>
            <span className="text-slate-300">·</span>
            <span>Tax ID: {companyInfo.juristicId}</span>
          </div>

          <div className="flex items-center gap-5">
            <a
              href={`tel:${companyInfo.phones.main}`}
              className="flex items-center gap-1.5 hover:text-slate-900 transition-colors"
            >
              <Phone className="w-3 h-3 text-emerald-600" aria-hidden="true" />
              <span>{companyInfo.phones.main}</span>
            </a>
            <a
              href={`mailto:${companyInfo.emails.sales}`}
              className="flex items-center gap-1.5 hover:text-slate-900 transition-colors"
            >
              <Mail className="w-3 h-3 text-emerald-600" aria-hidden="true" />
              <span>{companyInfo.emails.sales}</span>
            </a>
            <span className="inline-flex items-center gap-1.5 text-emerald-700 font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
              B2B Corporate Support
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="px-4 sm:px-6 lg:px-10 py-3">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between gap-4">
          {/* Official Brand Logo */}
          <button
            onClick={() => handleNavClick('hero')}
            className="flex items-center gap-3 text-left group shrink-0"
            aria-label="กลับไปยังหน้าแรก ATNT Technology"
          >
            <div className="h-10 sm:h-11 w-auto flex items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-[1.03]">
              <img
                src="/images/logo.png"
                alt="ATNT Technology"
                className="h-full w-auto object-contain"
              />
            </div>
            <div className="hidden sm:block leading-tight">
              <span className="block text-[15px] font-semibold tracking-tight text-slate-900">
                ATNT Technology
              </span>
              <span className="block text-[10px] text-slate-500 uppercase tracking-[0.12em]">
                Enterprise B2B IT
              </span>
            </div>
          </button>

          {/* Desktop Navigation — Floating Pill Segment */}
          <nav
            aria-label="เมนูหลัก"
            className="hidden lg:flex items-center gap-1 bg-slate-100/80 p-1 rounded-full border border-slate-200/70"
          >
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`px-4 py-1.5 rounded-full text-[13px] font-medium transition-all duration-250 ${
                    isActive
                      ? 'bg-white text-slate-900 shadow-sm'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {link.label}
                </button>
              );
            })}
          </nav>

          {/* Right CTA */}
          <div className="hidden sm:flex items-center gap-2.5 shrink-0">
            <button
              onClick={onOpenCart}
              className="relative inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#F8FAFC] hover:bg-slate-100 border border-slate-200/80 text-[13px] font-medium text-slate-800 transition-colors"
              aria-label={`เปิดรายการขอใบเสนอราคา (${quoteCount} รายการ)`}
            >
              <ClipboardList className="w-4 h-4 text-emerald-600" aria-hidden="true" />
              <span className="hidden md:inline">รายการ</span>
              <span
                className={`inline-flex items-center justify-center min-w-[20px] h-[20px] px-1.5 rounded-full text-[11px] font-semibold tabular-nums transition-colors ${
                  quoteCount > 0 ? 'bg-emerald-600 text-white' : 'bg-slate-200 text-slate-700'
                }`}
              >
                {quoteCount}
              </span>
            </button>

            <button
              onClick={onOpenQuote}
              className="brand-btn-primary text-[13px] px-5 py-2.5 min-h-[40px]"
            >
              <span>ขอใบเสนอราคา</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden brand-btn-circular"
            aria-label={mobileMenuOpen ? 'ปิดเมนู' : 'เปิดเมนู'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Menu className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-t border-slate-100 px-5 py-5 space-y-4 animate-slide-fade shadow-modern">
          <nav aria-label="เมนูมือถือ" className="space-y-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`w-full text-left px-4 py-3 rounded-2xl text-sm font-medium flex items-center justify-between transition-colors ${
                    isActive
                      ? 'bg-emerald-50 text-emerald-800'
                      : 'text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  <span>{link.label}</span>
                  <ChevronRight className="w-4 h-4 opacity-50" aria-hidden="true" />
                </button>
              );
            })}
          </nav>

          <div className="pt-3 border-t border-slate-100 space-y-3">
            <a
              href={`tel:${companyInfo.phones.main}`}
              className="flex items-center justify-center gap-2 text-xs font-medium text-slate-600 py-1"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
              <span>{companyInfo.phones.main}</span>
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuote();
              }}
              className="brand-btn-primary w-full text-sm py-3.5"
            >
              <span>ขอใบเสนอราคา / ติดต่อด่วน</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
