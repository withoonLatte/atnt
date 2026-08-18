import React, { useState } from 'react';
import { Phone, Mail, Menu, X, Search, ChevronRight, Zap } from 'lucide-react';
import { companyInfo } from '../data/companyInfo';

export default function Navbar({ activeSection, onNavigate, onOpenQuote }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const navLinks = [
    { id: 'hero', label: 'หน้าแรก' },
    { id: 'services', label: 'บริการและโซลูชัน' },
    { id: 'about', label: 'เกี่ยวกับ ATNT' },
    { id: 'contact', label: 'ติดต่อเรา' },
  ];

  const handleNavClick = (id) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-slate-200/90 shadow-sm">
      {/* Top Accent Gradient Line from Logo Colors */}
      <div className="h-1 w-full bg-gradient-to-r from-blue-600 via-cyan-500 to-emerald-500" />

      {/* 1. Utility Top Bar */}
      <div className="bg-slate-50 border-b border-slate-200/70 px-4 sm:px-8 py-1.5 text-xs text-slate-600 font-medium">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-bold text-blue-900 tracking-tight">
              {companyInfo.nameTh}
            </span>
            <span className="hidden md:inline text-slate-300">|</span>
            <span className="hidden md:inline text-slate-500">
              เลขประจำตัวผู้เสียภาษี: {companyInfo.juristicId}
            </span>
          </div>

          <div className="flex items-center gap-5 text-xs">
            <a 
              href={`tel:${companyInfo.phones.main}`} 
              className="flex items-center gap-1.5 text-blue-700 hover:text-blue-900 font-semibold transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-blue-600" />
              <span>{companyInfo.phones.main}</span>
            </a>
            <a 
              href={`mailto:${companyInfo.emails.sales}`} 
              className="hidden sm:flex items-center gap-1.5 text-emerald-700 hover:text-emerald-900 font-semibold transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-emerald-600" />
              <span>{companyInfo.emails.sales}</span>
            </a>
            <span className="hidden lg:flex items-center gap-1 text-xs font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              24/7 ON-CALL SUPPORT
            </span>
          </div>
        </div>
      </div>

      {/* 2. Main Navigation Bar with Official ATNT Logo */}
      <div className="px-4 sm:px-8 py-3">
        <div className="max-w-[1440px] mx-auto flex items-center justify-between">
          
          {/* Official Logo Brand Display */}
          <button 
            onClick={() => handleNavClick('hero')} 
            className="flex items-center gap-3 text-left focus:outline-none group"
          >
            <div className="h-12 sm:h-14 w-auto flex items-center justify-center p-0.5 rounded-xl bg-white shadow-sm border border-slate-100 group-hover:scale-105 transition-transform duration-200">
              <img 
                src="/images/logo.png" 
                alt="ATNT Technology Official Logo" 
                className="h-full w-auto object-contain"
              />
            </div>
            
            <div className="hidden sm:block">
              <div className="flex items-center gap-1.5">
                <span className="font-display text-2xl tracking-tight bg-gradient-to-r from-blue-700 via-blue-600 to-emerald-600 bg-clip-text text-transparent uppercase leading-none">
                  ATNT TECHNOLOGY
                </span>
              </div>
              <span className="text-[11px] text-slate-500 uppercase tracking-wider font-semibold block">
                Enterprise System Integrator
              </span>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-7">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => handleNavClick(link.id)}
                  className={`text-sm font-semibold transition-all relative py-1 ${
                    isActive
                      ? 'text-blue-700 font-bold'
                      : 'text-slate-700 hover:text-blue-600'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-blue-600 to-emerald-500 rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action Cluster */}
          <div className="hidden sm:flex items-center gap-3.5">
            <div className="relative">
              <input
                type="text"
                placeholder="ค้นหาบริการ..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="brand-search-pill text-xs w-40 md:w-52 pl-9 pr-4"
              />
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            </div>

            <button
              onClick={onOpenQuote}
              className="brand-btn-primary text-xs font-bold uppercase tracking-wider px-6"
            >
              <span>ขอใบเสนอราคา</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="xl:hidden brand-btn-circular"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-blue-700" /> : <Menu className="w-5 h-5 text-blue-700" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-white border-b border-slate-200 px-6 py-6 space-y-4 animate-in slide-in-from-top duration-150 shadow-lg">
          <div className="space-y-1">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNavClick(link.id)}
                className={`w-full text-left py-3 text-base font-semibold flex items-center justify-between border-b border-slate-100 ${
                  activeSection === link.id ? 'text-blue-700 font-bold bg-blue-50/50 px-3 rounded-lg' : 'text-slate-700'
                }`}
              >
                <span>{link.label}</span>
                <ChevronRight className="w-4 h-4 text-slate-400" />
              </button>
            ))}
          </div>

          <div className="pt-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenQuote();
              }}
              className="brand-btn-primary w-full text-sm font-bold uppercase tracking-wider py-3.5"
            >
              ขอใบเสนอราคา / ติดต่อด่วน
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
