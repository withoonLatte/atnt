import React from 'react';
import { Laptop, Network, ShieldCheck, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { companyInfo } from '../data/companyInfo';
import { useReveal, useAnimatedCounter } from '../hooks/useEditorialMotion';

function MetricItem({ icon: Icon, value, label, sublabel, delay }) {
  const [counterRef, displayValue] = useAnimatedCounter(value, 1100);
  const [revealRef, visible] = useReveal({ threshold: 0.15 });

  const setRefs = (node) => {
    counterRef.current = node;
    revealRef.current = node;
  };

  return (
    <div
      ref={setRefs}
      className={`editorial-card p-6 sm:p-7 flex flex-col justify-between gap-4 reveal ${delay} ${
        visible ? 'is-visible' : ''
      }`}
    >
      <div className="flex items-center justify-between">
        <div className="w-10 h-10 rounded-xl bg-slate-50 border border-slate-200/70 flex items-center justify-center text-slate-800">
          <Icon className="w-5 h-5" aria-hidden="true" />
        </div>
        <span className="w-2 h-2 rounded-full bg-emerald-500/80" aria-hidden="true" />
      </div>
      <div>
        <p className="text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 tabular-nums leading-none">
          {displayValue}
        </p>
        <p className="text-sm font-medium text-slate-900 mt-2">{label}</p>
        <p className="text-xs text-slate-500 mt-0.5 leading-relaxed">{sublabel}</p>
      </div>
    </div>
  );
}

export default function HeroBanner({ onExploreServices, onRequestQuote }) {
  const [copyRef, copyVisible] = useReveal({ threshold: 0.05 });
  const [visualRef, visualVisible] = useReveal({ threshold: 0.05 });

  const highlights = [
    'เครดิตเทอมนิติบุคคล 30–60 วัน',
    'ประกันศูนย์ไทยแท้ (On-site Service)',
    'ออกใบเสนอราคา & e-Tax Invoice รวดเร็ว',
  ];

  return (
    <section className="relative bg-white pt-10 sm:pt-14 pb-14 sm:pb-20 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Editorial Split Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy (6 Cols) */}
          <div
            ref={copyRef}
            className={`lg:col-span-6 space-y-6 reveal ${copyVisible ? 'is-visible' : ''}`}
          >
            <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200/70 text-emerald-800 px-3.5 py-1.5 rounded-full text-xs font-medium">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
              <span>B2B Corporate IT Supplier</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[56px] font-medium text-slate-900 leading-[1.12] tracking-[-0.025em]">
              จัดหาคอมพิวเตอร์ โน้ตบุ๊ก
              <br />
              ระบบ Network &amp; Anti-Virus
              <br />
              <span className="text-emerald-600">สำหรับองค์กรโดยเฉพาะ</span>
            </h1>

            <p className="text-base sm:text-[17px] text-slate-600 leading-[1.7] max-w-xl">
              <span className="text-slate-900 font-medium">{companyInfo.nameTh}</span> ตัวแทนจำหน่ายและจัดหา
              Hardware ธุรกิจ โน้ตบุ๊กองค์กร อุปกรณ์เครือข่าย และซอฟต์แวร์ความปลอดภัย Endpoint
              ครบวงจร พร้อมบริการหลังการขายระดับองค์กร
            </p>

            {/* Primary & Secondary Pill CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                onClick={onRequestQuote}
                className="brand-btn-primary text-sm px-7 py-3.5"
              >
                <span>ขอใบเสนอราคา B2B</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                onClick={onExploreServices}
                className="brand-btn-secondary text-sm px-7 py-3.5"
              >
                <span>ดูสินค้าและโซลูชัน</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Subtle Check Strip */}
            <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-x-6 gap-y-2.5 text-xs text-slate-600">
              {highlights.map((item) => (
                <div key={item} className="inline-flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" aria-hidden="true" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Editorial Photography Stage (6 Cols) */}
          <div
            ref={visualRef}
            className={`lg:col-span-6 reveal reveal-scale reveal-delay-2 ${
              visualVisible ? 'is-visible' : ''
            }`}
          >
            <div className="relative rounded-3xl overflow-hidden bg-slate-100 aspect-[4/3] sm:aspect-[16/11] lg:aspect-[5/4] shadow-editorial group">
              <img
                src="https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=1600&q=85"
                alt="ชุดคอมพิวเตอร์และโน้ตบุ๊กสำหรับองค์กร B2B"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-950/10 to-transparent" />

              {/* Clean Floating Spec Tag (Bottom-Left) */}
              <div className="absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-7 sm:right-auto bg-white/92 backdrop-blur-xl rounded-2xl px-5 py-4 border border-white/60 shadow-modern flex items-center gap-4 max-w-sm">
                <div className="h-10 w-10 rounded-xl bg-slate-900 flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-5 h-5 text-emerald-400" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-900 truncate">
                    Authorized B2B Partner
                  </p>
                  <p className="text-[11px] text-slate-600 truncate">
                    Dell · HP · Lenovo · Cisco · Trend Micro
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3-Up Minimalist Metric Strip */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6 mt-10 sm:mt-14">
          <MetricItem
            icon={Laptop}
            value="15,000+"
            label="เครื่องที่ส่งมอบสู่องค์กร"
            sublabel="คอมพิวเตอร์ PC, Workstation และโน้ตบุ๊กธุรกิจทั่วประเทศ"
            delay="reveal-delay-1"
          />
          <MetricItem
            icon={Network}
            value="99.9%"
            label="เสถียรภาพระบบเครือข่าย"
            sublabel="Managed Switch, Enterprise Wi-Fi 6/7 และ Fiber Optic"
            delay="reveal-delay-2"
          />
          <MetricItem
            icon={ShieldCheck}
            value="100%"
            label="ลิขสิทธิ์แท้ & ประกันศูนย์ไทย"
            sublabel="แอนตี้ไวรัส Endpoint EDR พร้อม Centralized Console"
            delay="reveal-delay-3"
          />
        </div>
      </div>
    </section>
  );
}
