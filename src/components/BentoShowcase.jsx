import React from 'react';
import {
  Monitor,
  Laptop,
  Network,
  ShieldAlert,
  FileText,
  Headphones,
  Plus,
  Check,
  ArrowUpRight,
} from 'lucide-react';
import { servicesData } from '../data/servicesData';
import { useReveal } from '../hooks/useEditorialMotion';

const photoMap = {
  'hardware-computer':
    'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=1400&q=85',
  'business-notebook':
    'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1000&q=85',
  'enterprise-network':
    'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1000&q=85',
  'enterprise-antivirus':
    'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1000&q=85',
  'b2b-procurement':
    'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1000&q=85',
  'it-support-warranty':
    'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=1400&q=85',
};

const iconMap = {
  Monitor,
  Laptop,
  Network,
  ShieldAlert,
  FileText,
  Headphones,
};

function CartButton({ inCart, onClick, light = false }) {
  return (
    <button
      onClick={(e) => {
        e.stopPropagation();
        onClick();
      }}
      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium transition-all duration-200 ${
        inCart
          ? 'bg-emerald-600 text-white shadow-sm'
          : light
          ? 'bg-white/95 hover:bg-emerald-600 text-slate-900 hover:text-white'
          : 'bg-slate-900 hover:bg-emerald-600 text-white'
      }`}
    >
      {inCart ? (
        <>
          <Check className="w-3.5 h-3.5" aria-hidden="true" />
          <span>อยู่ในรายการแล้ว</span>
        </>
      ) : (
        <>
          <Plus className="w-3.5 h-3.5" aria-hidden="true" />
          <span>เพิ่มลงรายการ</span>
        </>
      )}
    </button>
  );
}

export default function BentoShowcase({
  quoteItems = [],
  onToggleQuoteItem,
  onSelectService,
  onOpenCart,
}) {
  const [headerRef, headerVisible] = useReveal();
  const [gridRef, gridVisible] = useReveal({ threshold: 0.06 });

  const byId = Object.fromEntries(servicesData.map((s) => [s.id, s]));
  const pc = byId['hardware-computer'];
  const notebook = byId['business-notebook'];
  const network = byId['enterprise-network'];
  const antivirus = byId['enterprise-antivirus'];
  const procurement = byId['b2b-procurement'];
  const support = byId['it-support-warranty'];

  const isInCart = (id) => quoteItems.some((item) => item.id === id);

  return (
    <section id="services" className="bg-white py-20 sm:py-28">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div
          ref={headerRef}
          className={`flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 reveal ${
            headerVisible ? 'is-visible' : ''
          }`}
        >
          <div className="max-w-2xl">
            <span className="editorial-eyebrow mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
              Bento Showroom
            </span>
            <h2 className="text-3xl sm:text-5xl font-medium text-slate-900 leading-[1.14] tracking-[-0.025em]">
              ครบทุกกลุ่มอุปกรณ์ไอที
              <br />
              จัดวางเพื่อการตัดสินใจที่รวดเร็ว
            </h2>
          </div>

          <button onClick={onOpenCart} className="brand-btn-secondary text-sm self-start md:self-auto">
            <span>ดูรายการขอราคา</span>
            <span className="ml-1 inline-flex items-center justify-center min-w-[22px] h-[22px] px-1.5 rounded-full bg-slate-900 text-white text-[11px] tabular-nums">
              {quoteItems.length}
            </span>
          </button>
        </div>

        {/* Asymmetric Bento Grid */}
        <div
          ref={gridRef}
          className={`grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 reveal ${
            gridVisible ? 'is-visible' : ''
          }`}
        >
          {/* TILE 1 — Oversized Hero Bento (8 Cols) */}
          {pc && (
            <article
              onClick={() => onSelectService(pc)}
              className="lg:col-span-8 relative rounded-[28px] overflow-hidden bg-slate-950 min-h-[420px] sm:min-h-[460px] flex flex-col justify-end p-7 sm:p-10 cursor-pointer group shadow-editorial"
            >
              <img
                src={photoMap[pc.id]}
                alt={pc.titleTh}
                className="absolute inset-0 w-full h-full object-cover opacity-80 transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/92 via-slate-950/35 to-transparent" />

              <div className="absolute top-6 left-6 sm:top-8 sm:left-8 flex items-center gap-2">
                <span className="bg-white/95 backdrop-blur-md text-slate-900 text-[11px] font-semibold px-3 py-1 rounded-full uppercase tracking-[0.1em]">
                  Featured · {pc.category}
                </span>
              </div>

              <div className="relative z-10 max-w-xl space-y-3">
                <h3 className="text-2xl sm:text-4xl font-medium text-white leading-tight">
                  {pc.titleTh}
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed line-clamp-2">
                  {pc.shortDesc}
                </p>
                <div className="pt-2 flex flex-wrap items-center gap-3">
                  <CartButton
                    inCart={isInCart(pc.id)}
                    onClick={() => onToggleQuoteItem(pc)}
                    light
                  />
                  <span className="inline-flex items-center gap-1 text-xs font-medium text-white/90 group-hover:text-emerald-300 transition-colors">
                    <span>ดูรายละเอียดสเปก</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
            </article>
          )}

          {/* TILE 2 — Tall Vertical Bento (4 Cols) */}
          {notebook && (
            <article
              onClick={() => onSelectService(notebook)}
              className="lg:col-span-4 rounded-[28px] bg-[#F8FAFC] border border-slate-200/80 hover:border-emerald-300/70 overflow-hidden flex flex-col cursor-pointer group transition-all duration-300 hover:shadow-modern-hover"
            >
              <div className="relative h-56 sm:h-64 overflow-hidden bg-slate-200">
                <img
                  src={photoMap[notebook.id]}
                  alt={notebook.titleTh}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
                />
                <span className="absolute top-4 left-4 bg-white/95 text-slate-900 text-[11px] font-medium px-3 py-1 rounded-full">
                  {notebook.category}
                </span>
              </div>
              <div className="p-6 sm:p-7 flex-grow flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <h3 className="text-xl sm:text-2xl font-medium text-slate-900 leading-snug group-hover:text-emerald-700 transition-colors">
                    {notebook.titleTh}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                    {notebook.shortDesc}
                  </p>
                </div>
                <div className="flex items-center justify-between pt-3 border-t border-slate-200/60">
                  <CartButton
                    inCart={isInCart(notebook.id)}
                    onClick={() => onToggleQuoteItem(notebook)}
                  />
                  <ArrowUpRight
                    className="w-4 h-4 text-slate-400 group-hover:text-emerald-600 transition-colors"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </article>
          )}

          {/* TILE 3 — Clean Light Card (4 Cols) */}
          {network && (
            <article
              onClick={() => onSelectService(network)}
              className="lg:col-span-4 rounded-[28px] bg-white border border-slate-200/80 hover:border-slate-900/30 p-7 flex flex-col justify-between gap-6 cursor-pointer group transition-all duration-300 hover:shadow-modern-hover"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-900 group-hover:bg-slate-900 group-hover:text-white transition-colors">
                    <Network className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="text-[11px] font-medium text-slate-500 uppercase tracking-[0.1em]">
                    {network.category}
                  </span>
                </div>
                <h3 className="text-xl font-medium text-slate-900 leading-snug">
                  {network.titleTh}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                  {network.shortDesc}
                </p>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-slate-100">
                <CartButton
                  inCart={isInCart(network.id)}
                  onClick={() => onToggleQuoteItem(network)}
                />
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-slate-900" aria-hidden="true" />
              </div>
            </article>
          )}

          {/* TILE 4 — Emerald Accent Bento (4 Cols) */}
          {antivirus && (
            <article
              onClick={() => onSelectService(antivirus)}
              className="lg:col-span-4 rounded-[28px] bg-[#064E3B] text-white p-7 flex flex-col justify-between gap-6 cursor-pointer group transition-all duration-300 hover:shadow-editorial hover:-translate-y-1"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-2xl bg-emerald-400/20 border border-emerald-300/30 flex items-center justify-center text-emerald-200">
                    <ShieldAlert className="w-5 h-5" aria-hidden="true" />
                  </div>
                  <span className="text-[11px] font-medium text-emerald-200 uppercase tracking-[0.1em]">
                    {antivirus.category}
                  </span>
                </div>
                <h3 className="text-xl font-medium text-white leading-snug">
                  {antivirus.titleTh}
                </h3>
                <p className="text-sm text-emerald-100/85 leading-relaxed line-clamp-3">
                  {antivirus.shortDesc}
                </p>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-emerald-700/70">
                <CartButton
                  inCart={isInCart(antivirus.id)}
                  onClick={() => onToggleQuoteItem(antivirus)}
                  light
                />
                <ArrowUpRight className="w-4 h-4 text-emerald-200" aria-hidden="true" />
              </div>
            </article>
          )}

          {/* TILE 5 — Soft Minimalist Card (4 Cols) */}
          {procurement && (
            <article
              onClick={() => onSelectService(procurement)}
              className="lg:col-span-4 rounded-[28px] bg-[#F8FAFC] border border-slate-200/80 hover:border-emerald-300/70 p-7 flex flex-col justify-between gap-6 cursor-pointer group transition-all duration-300 hover:shadow-modern-hover"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-11 h-11 rounded-2xl bg-white border border-slate-200/70 flex items-center justify-center text-slate-900">
                    <FileText className="w-5 h-5 text-emerald-600" aria-hidden="true" />
                  </div>
                  <span className="text-[11px] font-medium text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full">
                    Credit Term 30–60d
                  </span>
                </div>
                <h3 className="text-xl font-medium text-slate-900 leading-snug">
                  {procurement.titleTh}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">
                  {procurement.shortDesc}
                </p>
              </div>
              <div className="flex items-center justify-between pt-4 border-t border-slate-200/60">
                <CartButton
                  inCart={isInCart(procurement.id)}
                  onClick={() => onToggleQuoteItem(procurement)}
                />
                <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-600" aria-hidden="true" />
              </div>
            </article>
          )}

          {/* TILE 6 — Full-Width Split Panoramic Strip (12 Cols) */}
          {support && (
            <article
              onClick={() => onSelectService(support)}
              className="lg:col-span-12 rounded-[28px] bg-white border border-slate-200/80 hover:border-emerald-300/70 overflow-hidden grid grid-cols-1 md:grid-cols-12 cursor-pointer group transition-all duration-300 hover:shadow-modern-hover"
            >
              <div className="md:col-span-7 p-7 sm:p-10 flex flex-col justify-between gap-5">
                <div className="space-y-3">
                  <span className="editorial-eyebrow">
                    <Headphones className="w-3.5 h-3.5" aria-hidden="true" />
                    {support.category} · Official On-site Warranty
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-medium text-slate-900 leading-snug">
                    {support.titleTh}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                    {support.shortDesc}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <CartButton
                    inCart={isInCart(support.id)}
                    onClick={() => onToggleQuoteItem(support)}
                  />
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-700 group-hover:text-emerald-700 transition-colors">
                    <span>ดูเงื่อนไขการรับประกัน</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </div>
              </div>
              <div className="md:col-span-5 relative min-h-[220px] bg-slate-100 overflow-hidden">
                <img
                  src={photoMap[support.id]}
                  alt={support.titleTh}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>
            </article>
          )}
        </div>
      </div>
    </section>
  );
}
