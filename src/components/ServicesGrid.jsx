import React, { useState } from 'react';
import {
  Monitor,
  Laptop,
  Network,
  ShieldAlert,
  FileText,
  Headphones,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Factory,
  Hotel,
  Building2,
  GraduationCap,
} from 'lucide-react';
import { servicesData, targetSectors } from '../data/servicesData';
import { useReveal } from '../hooks/useEditorialMotion';

export default function ServicesGrid({ onSelectService, onRequestQuote }) {
  const [selectedCategory, setSelectedCategory] = useState('ALL');
  const [headerRef, headerVisible] = useReveal();
  const [sectorsRef, sectorsVisible] = useReveal();

  const categories = [
    { id: 'ALL', label: 'ทั้งหมด' },
    { id: 'Hardware', label: 'คอมพิวเตอร์ & PC' },
    { id: 'Notebook', label: 'โน้ตบุ๊กธุรกิจ' },
    { id: 'Network', label: 'ระบบ Network' },
    { id: 'Security', label: 'Anti-Virus & EDR' },
    { id: 'B2B Service', label: 'บริการจัดซื้อ & ประกัน' },
  ];

  const filteredServices =
    selectedCategory === 'ALL'
      ? servicesData
      : servicesData.filter((s) => s.category === selectedCategory);

  const getServicePhoto = (id) => {
    switch (id) {
      case 'hardware-computer':
        return 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=900&q=85';
      case 'business-notebook':
        return 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=900&q=85';
      case 'enterprise-network':
        return 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=900&q=85';
      case 'enterprise-antivirus':
        return 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=900&q=85';
      case 'b2b-procurement':
        return 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=85';
      case 'it-support-warranty':
        return 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=900&q=85';
      default:
        return 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=900&q=85';
    }
  };

  const getServiceIcon = (iconName) => {
    const cls = 'w-4 h-4 text-slate-800';
    switch (iconName) {
      case 'Monitor':
        return <Monitor className={cls} aria-hidden="true" />;
      case 'Laptop':
        return <Laptop className={cls} aria-hidden="true" />;
      case 'Network':
        return <Network className={cls} aria-hidden="true" />;
      case 'ShieldAlert':
        return <ShieldAlert className={cls} aria-hidden="true" />;
      case 'FileText':
        return <FileText className={cls} aria-hidden="true" />;
      case 'Headphones':
        return <Headphones className={cls} aria-hidden="true" />;
      default:
        return <Monitor className={cls} aria-hidden="true" />;
    }
  };

  const getSectorIcon = (name) => {
    const cls = 'w-5 h-5 text-slate-800';
    switch (name) {
      case 'Briefcase':
        return <Briefcase className={cls} aria-hidden="true" />;
      case 'Factory':
        return <Factory className={cls} aria-hidden="true" />;
      case 'GraduationCap':
        return <GraduationCap className={cls} aria-hidden="true" />;
      case 'Hotel':
        return <Hotel className={cls} aria-hidden="true" />;
      case 'Building2':
        return <Building2 className={cls} aria-hidden="true" />;
      default:
        return <Briefcase className={cls} aria-hidden="true" />;
    }
  };

  return (
    <section id="services" className="bg-white py-20 sm:py-28">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div
          ref={headerRef}
          className={`flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-slate-200/70 reveal ${
            headerVisible ? 'is-visible' : ''
          }`}
        >
          <div>
            <span className="editorial-eyebrow mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
              Products &amp; Solutions
            </span>
            <h2 className="text-2xl sm:text-4xl font-medium text-slate-900 leading-tight">
              สินค้าและบริการด้านไอทีสำหรับองค์กร
            </h2>
          </div>

          <button
            onClick={onRequestQuote}
            className="brand-btn-secondary text-sm self-start md:self-auto"
          >
            <span>ขอใบเสนอราคา</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Clean Pill Filter Row */}
        <div
          className="flex items-center gap-2 overflow-x-auto pb-3 mb-10 no-scrollbar"
          role="tablist"
          aria-label="กรองหมวดหมู่สินค้าและบริการ"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat.id)}
                className={`brand-filter-chip whitespace-nowrap ${
                  active ? 'brand-filter-chip-active' : ''
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* 3-Up Editorial Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredServices.map((service, idx) => (
            <article
              key={`${selectedCategory}-${service.id}`}
              style={{ animationDelay: `${idx * 60}ms` }}
              className="editorial-card overflow-hidden flex flex-col group animate-slide-fade"
            >
              {/* Clean Photo Stage */}
              <div className="relative h-52 w-full overflow-hidden bg-slate-100">
                <img
                  src={getServicePhoto(service.id)}
                  alt={service.titleTh}
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />

                {/* Minimal Category Chip */}
                <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-md text-slate-900 text-[11px] font-medium px-3 py-1 rounded-full border border-white/60">
                  {service.category}
                </span>

                {/* Icon Tile */}
                <div className="absolute bottom-4 left-4 w-9 h-9 rounded-xl bg-white/95 backdrop-blur-md flex items-center justify-center shadow-sm">
                  {getServiceIcon(service.icon)}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex-grow flex flex-col justify-between gap-5">
                <div className="space-y-2">
                  <h3 className="text-lg sm:text-xl font-medium text-slate-900 group-hover:text-emerald-700 transition-colors leading-snug">
                    {service.titleTh}
                  </h3>
                  <p className="text-xs text-slate-500 font-medium line-clamp-1">
                    {service.titleEn}
                  </p>
                  <p className="text-sm text-slate-600 leading-relaxed line-clamp-3 pt-1">
                    {service.shortDesc}
                  </p>
                </div>

                {/* Key Highlights */}
                <div className="space-y-2 pt-4 border-t border-slate-100 text-xs text-slate-700">
                  {service.features.slice(0, 3).map((feat, i) => (
                    <div key={i} className="flex items-start gap-2.5">
                      <span
                        className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 mt-1.5"
                        aria-hidden="true"
                      />
                      <span className="leading-snug">{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Card Actions */}
                <div className="pt-4 flex items-center justify-between border-t border-slate-100">
                  <button
                    onClick={() => onSelectService(service)}
                    className="text-xs font-medium text-slate-900 hover:text-emerald-700 inline-flex items-center gap-1.5 group/btn transition-colors"
                  >
                    <span>ดูรายละเอียดสเปก</span>
                    <ArrowRight
                      className="w-3.5 h-3.5 transition-transform group-hover/btn:translate-x-1"
                      aria-hidden="true"
                    />
                  </button>

                  <button
                    onClick={onRequestQuote}
                    className="text-xs font-medium text-emerald-700 hover:text-white bg-emerald-50 hover:bg-emerald-600 px-3.5 py-2 rounded-full transition-colors"
                  >
                    ขอใบเสนอราคา
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Target Sectors Strip */}
        <div
          ref={sectorsRef}
          className={`mt-20 pt-16 border-t border-slate-200/70 reveal ${
            sectorsVisible ? 'is-visible' : ''
          }`}
        >
          <div className="mb-10 max-w-2xl">
            <span className="editorial-eyebrow mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
              Industries We Serve
            </span>
            <h3 className="text-2xl sm:text-3xl font-medium text-slate-900 leading-tight">
              กลุ่มลูกค้าองค์กรที่ไว้วางใจจัดซื้อกับ ATNT
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {targetSectors.map((sector, idx) => (
              <div
                key={idx}
                className="bg-[#F8FAFC] hover:bg-white p-6 rounded-2xl border border-slate-200/70 hover:border-emerald-300/60 hover:shadow-modern transition-all duration-300 flex flex-col gap-4"
              >
                <div className="w-10 h-10 rounded-xl bg-white border border-slate-200/70 flex items-center justify-center">
                  {getSectorIcon(sector.icon)}
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-slate-900 leading-snug mb-1">
                    {sector.title}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{sector.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
