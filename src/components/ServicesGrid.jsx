import React, { useState } from 'react';
import { 
  Monitor, 
  Laptop, 
  Network, 
  ShieldAlert, 
  FileText, 
  Headphones, 
  ArrowRight,
  Briefcase,
  Factory,
  Hotel,
  Building2,
  GraduationCap,
  Check,
  Sparkles,
  Zap
} from 'lucide-react';
import { servicesData, targetSectors } from '../data/servicesData';

export default function ServicesGrid({ onSelectService, onRequestQuote }) {
  const [selectedCategory, setSelectedCategory] = useState('ALL');

  const categories = [
    { id: 'ALL', label: 'สินค้าและโซลูชันทั้งหมด' },
    { id: 'Hardware', label: 'คอมพิวเตอร์ & PC' },
    { id: 'Notebook', label: 'โน้ตบุ๊กธุรกิจ' },
    { id: 'Network', label: 'ระบบ Network' },
    { id: 'Security', label: 'Anti-Virus & EDR' },
    { id: 'B2B Service', label: 'บริการจัดซื้อ & ประกัน' },
  ];

  const filteredServices = selectedCategory === 'ALL'
    ? servicesData
    : servicesData.filter(s => s.category === selectedCategory);

  // Vibrant high-res colorful imagery per B2B product
  const getServicePhoto = (id) => {
    switch (id) {
      case 'hardware-computer':
        return 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=80'; // Commercial PC & Workstation
      case 'business-notebook':
        return 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80'; // Commercial Business Laptop
      case 'enterprise-network':
        return 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80'; // Enterprise Network Switches & AP
      case 'enterprise-antivirus':
        return 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=800&q=80'; // Anti-Virus & Cloud EDR
      case 'b2b-procurement':
        return 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80'; // B2B Purchasing & Document
      case 'it-support-warranty':
        return 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=800&q=80'; // On-site Warranty Support
      default:
        return 'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=800&q=80';
    }
  };

  const getServiceIcon = (iconName) => {
    switch (iconName) {
      case 'Monitor': return <Monitor className="w-5 h-5 text-blue-600" />;
      case 'Laptop': return <Laptop className="w-5 h-5 text-cyan-600" />;
      case 'Network': return <Network className="w-5 h-5 text-emerald-600" />;
      case 'ShieldAlert': return <ShieldAlert className="w-5 h-5 text-purple-600" />;
      case 'FileText': return <FileText className="w-5 h-5 text-blue-600" />;
      case 'Headphones': return <Headphones className="w-5 h-5 text-emerald-600" />;
      default: return <Monitor className="w-5 h-5 text-blue-600" />;
    }
  };

  const getSectorIcon = (name) => {
    switch (name) {
      case 'Briefcase': return <Briefcase className="w-6 h-6 text-blue-600" />;
      case 'Factory': return <Factory className="w-6 h-6 text-cyan-600" />;
      case 'GraduationCap': return <GraduationCap className="w-6 h-6 text-emerald-600" />;
      case 'Hotel': return <Hotel className="w-6 h-6 text-purple-600" />;
      case 'Building2': return <Building2 className="w-6 h-6 text-indigo-600" />;
      default: return <Briefcase className="w-6 h-6 text-blue-600" />;
    }
  };

  return (
    <section id="services" className="bg-gradient-to-b from-white via-slate-50/50 to-white py-16">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-4 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
              <span className="text-xs font-bold uppercase tracking-widest text-blue-700 block">
                B2B PRODUCTS & CORPORATE SOLUTIONS
              </span>
            </div>
            <h2 className="font-normal text-2xl sm:text-3xl text-slate-900">
              สินค้าและบริการด้านไอทีสำหรับองค์กร (B2B)
            </h2>
          </div>

          <div className="mt-4 sm:mt-0">
            <button
              onClick={onRequestQuote}
              className="brand-btn-primary text-xs font-bold tracking-wider uppercase px-6 shadow-md"
            >
              <span>ขอใบเสนอราคาด่วน</span>
            </button>
          </div>
        </div>

        {/* Filter Chip Row */}
        <div className="flex items-center gap-2.5 overflow-x-auto pb-4 mb-8 no-scrollbar">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`brand-filter-chip whitespace-nowrap text-xs ${
                selectedCategory === cat.id ? 'brand-filter-chip-active' : ''
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* 3-Up Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-xl hover:border-blue-300 transition-all duration-300 flex flex-col group"
            >
              {/* Vibrant Photo Stage */}
              <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-slate-900">
                <img
                  src={getServicePhoto(service.id)}
                  alt={service.titleTh}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                
                {/* Category Pill Tag */}
                <div className="absolute top-4 left-4">
                  <span className="bg-white/95 backdrop-blur-md text-blue-900 text-xs font-bold px-3 py-1 rounded-full shadow-md uppercase tracking-wider">
                    {service.category}
                  </span>
                </div>

                {/* Service Icon Badge */}
                <div className="absolute bottom-3 left-4 w-9 h-9 rounded-xl bg-white/95 backdrop-blur-md flex items-center justify-center shadow-md">
                  {getServiceIcon(service.icon)}
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-7 flex-grow flex flex-col justify-between space-y-4">
                <div className="space-y-2">
                  <h3 className="font-normal text-xl text-slate-900 group-hover:text-blue-700 transition-colors leading-snug">
                    {service.titleTh}
                  </h3>
                  <p className="text-xs text-slate-500 font-sans font-medium line-clamp-1">
                    {service.titleEn}
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed line-clamp-3 pt-1">
                    {service.shortDesc}
                  </p>
                </div>

                {/* Key Bullet Highlights */}
                <div className="space-y-1.5 pt-2 border-t border-slate-100 text-xs text-slate-700">
                  {service.features.slice(0, 3).map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0 mt-1.5" />
                      <span className="truncate">{feat}</span>
                    </div>
                  ))}
                </div>

                {/* Footer Action */}
                <div className="pt-3 flex items-center justify-between border-t border-slate-100">
                  <button
                    onClick={() => onSelectService(service)}
                    className="text-xs font-bold text-blue-700 hover:text-blue-900 flex items-center gap-1 group/btn"
                  >
                    <span>ดูสเปกและรายละเอียด</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                  </button>

                  <button
                    onClick={onRequestQuote}
                    className="brand-btn-primary text-xs px-4 py-2 min-h-[36px] shadow-sm"
                  >
                    ขอใบเสนอราคา
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

        {/* Target Sectors Grid */}
        <div className="mt-16 pt-12 border-t border-slate-200">
          <div className="mb-8">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 block mb-1">
              B2B CLIENT PORTFOLIO & SECTORS
            </span>
            <h3 className="font-normal text-2xl sm:text-3xl text-slate-900">
              กลุ่มลูกค้าธุรกิจที่ไว้วางใจจัดซื้ออุปกรณ์ไอทีกับ ATNT
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {targetSectors.map((sector, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-emerald-300 transition-all flex flex-col justify-between h-full"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-center mb-4 shadow-sm">
                    {getSectorIcon(sector.icon)}
                  </div>
                  <h4 className="text-sm font-bold text-slate-900 leading-snug mb-1">
                    {sector.title}
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    {sector.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
