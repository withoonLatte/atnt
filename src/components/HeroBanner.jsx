import React from 'react';
import { ArrowUpRight, ArrowDownRight, Laptop, Monitor, Network, ShieldCheck } from 'lucide-react';
import { useReveal } from '../hooks/useEditorialMotion';

export default function HeroBanner({ onExploreServices, onRequestQuote }) {
  const [heroRef, heroVisible] = useReveal({ threshold: 0.05 });
  const [stageRef, stageVisible] = useReveal({ threshold: 0.05 });

  const quickPills = [
    { icon: Monitor, label: 'Desktop & Workstation' },
    { icon: Laptop, label: 'Business Laptops' },
    { icon: Network, label: 'Enterprise Network' },
    { icon: ShieldCheck, label: 'Anti-Virus & EDR' },
  ];

  return (
    <section className="relative bg-white pt-14 sm:pt-20 pb-12 sm:pb-16 overflow-hidden">
      {/* Subtle Radial Studio Backdrop */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[560px] bg-[radial-gradient(ellipse_60%_45%_at_50%_0%,rgba(5,150,105,0.07),transparent_70%)]"
        aria-hidden="true"
      />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10 relative">
        {/* Centered Monumental Editorial Header */}
        <div
          ref={heroRef}
          className={`max-w-4xl mx-auto text-center space-y-6 reveal ${
            heroVisible ? 'is-visible' : ''
          }`}
        >
          <div className="inline-flex items-center gap-2 bg-[#F8FAFC] border border-slate-200/80 text-slate-700 px-4 py-1.5 rounded-full text-xs font-medium">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
            <span>ATNT Technology · B2B Corporate IT Procurement</span>
          </div>

          <h1 className="text-4xl sm:text-6xl lg:text-[68px] font-medium text-slate-900 leading-[1.08] tracking-[-0.03em]">
            ฮาร์ดแวร์และโครงสร้างไอที
            <br />
            <span className="text-slate-400">ที่ออกแบบเพื่อ</span>{' '}
            <span className="text-emerald-600">องค์กรยุคใหม่</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto leading-[1.7]">
            จัดหาคอมพิวเตอร์ โน้ตบุ๊กธุรกิจ ระบบเครือข่าย Network และซอฟต์แวร์ Anti-Virus
            ลิขสิทธิ์แท้ พร้อมเครดิตเทอมนิติบุคคล 30–60 วัน และประกันศูนย์ไทยทั่วประเทศ
          </p>

          {/* Action Pair */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button onClick={onExploreServices} className="brand-btn-primary text-sm px-7 py-3.5">
              <span>เลือกชมสินค้าใน Bento Showroom</span>
              <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button onClick={onRequestQuote} className="brand-btn-secondary text-sm px-7 py-3.5">
              <span>ขอใบเสนอราคาด่วน</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          {/* Quick Category Pills */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-3">
            {quickPills.map(({ icon: Icon, label }) => (
              <button
                key={label}
                onClick={onExploreServices}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F8FAFC] hover:bg-white border border-slate-200/70 hover:border-slate-900/25 text-xs text-slate-600 hover:text-slate-900 transition-colors"
              >
                <Icon className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                <span>{label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Wide Panoramic Showroom Stage */}
        <div
          ref={stageRef}
          className={`mt-12 sm:mt-16 reveal reveal-scale reveal-delay-2 ${
            stageVisible ? 'is-visible' : ''
          }`}
        >
          <div className="relative rounded-[28px] sm:rounded-[36px] overflow-hidden bg-slate-950 aspect-[16/9] sm:aspect-[21/9] shadow-editorial group">
            <img
              src="https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=2000&q=85"
              alt="ATNT Enterprise Hardware & Corporate Workstations"
              className="w-full h-full object-cover opacity-90 transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent" />

            {/* Floating Bottom Bar inside Panoramic Frame */}
            <div className="absolute bottom-4 left-4 right-4 sm:bottom-8 sm:left-8 sm:right-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div className="bg-white/92 backdrop-blur-xl px-5 py-3.5 rounded-2xl border border-white/60 inline-flex items-center gap-4 self-start">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.14em] text-slate-500 font-semibold">
                    Delivered Nationwide
                  </p>
                  <p className="text-xl sm:text-2xl font-medium text-slate-900 tabular-nums leading-tight">
                    15,000+ <span className="text-xs font-normal text-slate-500">units</span>
                  </p>
                </div>
                <div className="h-8 w-px bg-slate-200" aria-hidden="true" />
                <div>
                  <p className="text-[10px] uppercase tracking-[0.14em] text-slate-500 font-semibold">
                    Credit Terms
                  </p>
                  <p className="text-xl sm:text-2xl font-medium text-emerald-700 tabular-nums leading-tight">
                    30–60 <span className="text-xs font-normal text-slate-500">days</span>
                  </p>
                </div>
              </div>

              <p className="hidden md:block text-xs text-white/85 max-w-xs text-right leading-relaxed">
                คลิกปุ่ม <span className="text-emerald-300 font-medium">+ เพิ่มลงรายการ</span>{' '}
                บนการ์ดสินค้าเพื่อรวบรวมหลายรายการแล้วส่งขอใบเสนอราคาในครั้งเดียว
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
