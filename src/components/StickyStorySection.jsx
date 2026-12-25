import React from 'react';
import { ShieldCheck, Clock, FileCheck2, Truck, ArrowUpRight } from 'lucide-react';
import { companyInfo } from '../data/companyInfo';
import { targetSectors } from '../data/servicesData';
import { useReveal, useAnimatedCounter } from '../hooks/useEditorialMotion';

function MiniStat({ value, label }) {
  const [ref, display] = useAnimatedCounter(value, 1000);
  return (
    <div ref={ref} className="pt-4 border-t border-slate-200">
      <p className="text-2xl sm:text-3xl font-medium text-slate-900 tabular-nums leading-none">
        {display}
      </p>
      <p className="text-xs text-slate-500 mt-1.5">{label}</p>
    </div>
  );
}

const pillars = [
  {
    num: '01',
    icon: ShieldCheck,
    title: 'ของแท้ 100% ประกันศูนย์ไทยทางการ',
    desc: 'สินค้าทุกชิ้นนำเข้าผ่านตัวแทนจำหน่ายทางการ (Authorized Distributor) พร้อมสิทธิ์ On-site Service และดูแลเคลมโดยทีมศูนย์บริการในประเทศไทย',
    tag: 'Official Warranty',
  },
  {
    num: '02',
    icon: Clock,
    title: 'ออกใบเสนอราคา & เทียบสเปกภายใน 2 ชม.',
    desc: 'ฝ่ายขายและวิศวกรช่วยคัดเลือกรุ่นที่คุ้มค่างบประมาณ จัดทำเอกสาร Quotation และตารางเทียบสเปก TOR ครบชุดสำหรับฝ่ายจัดซื้อและกรรมการตรวจรับ',
    tag: 'Fast Turnaround',
  },
  {
    num: '03',
    icon: FileCheck2,
    title: 'รองรับเครดิตเทอมนิติบุคคล 30–60 วัน',
    desc: 'เปิดหน้าบัญชีและเครดิตเทอมสำหรับบริษัทเอกชน โรงงาน โรงพยาบาล และหน่วยงานภาครัฐ พร้อมออกใบกำกับภาษี e-Tax Invoice ถูกต้องตามกฎหมาย',
    tag: 'Corporate Terms',
  },
  {
    num: '04',
    icon: Truck,
    title: 'จัดส่งล็อตใหญ่และติดตั้งทั่วประเทศ',
    desc: 'มีคลังจัดสรรและพันธมิตรขนส่งพร้อมส่งมอบคอมพิวเตอร์ โน้ตบุ๊ก และอุปกรณ์เครือข่ายทั้งกรุงเทพฯ ปริมณฑล และต่างจังหวัดอย่างปลอดภัยตรงเวลา',
    tag: 'Nationwide Delivery',
  },
];

export default function StickyStorySection({ onRequestQuote }) {
  const [pillarsRef, pillarsVisible] = useReveal({ threshold: 0.08 });

  return (
    <section
      id="about"
      className="bg-[#F8FAFC] py-20 sm:py-28 border-y border-slate-200/70"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* LEFT — Sticky Editorial Rail */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-6">
            <div className="inline-flex items-center gap-3 bg-white px-4 py-2 rounded-2xl border border-slate-200/70 shadow-sm">
              <img
                src="/images/logo.png"
                alt="ATNT Technology"
                className="h-9 w-auto object-contain rounded-lg"
              />
              <div className="text-left leading-tight">
                <p className="text-xs font-semibold text-slate-900">{companyInfo.nameTh}</p>
                <p className="text-[10px] text-slate-500">Tax ID {companyInfo.juristicId}</p>
              </div>
            </div>

            <h2 className="text-3xl sm:text-5xl font-medium text-slate-900 leading-[1.14] tracking-[-0.025em]">
              ทำไมฝ่ายจัดซื้อองค์กร
              <br />
              จึงเลือก <span className="text-emerald-600">ATNT</span>
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-[1.7] max-w-md">
              เราเข้าใจกระบวนการจัดซื้อ B2B ตั้งแต่การเทียบสเปก TOR การเปิดเครดิตเทอม
              ไปจนถึงการส่งมอบและดูแลประกันหลังการขายระยะยาว
            </p>

            {/* Compact KPI Pair */}
            <div className="grid grid-cols-2 gap-6 pt-2 max-w-md">
              {companyInfo.stats.slice(0, 4).map((s, idx) => (
                <MiniStat key={idx} value={s.value} label={s.label} />
              ))}
            </div>

            <div className="pt-2">
              <button onClick={onRequestQuote} className="brand-btn-primary text-sm">
                <span>ปรึกษาฝ่ายขายองค์กร</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* RIGHT — Scrolling Editorial Story Cards */}
          <div ref={pillarsRef} className="lg:col-span-7 space-y-5">
            {pillars.map((pillar, idx) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.num}
                  style={{ transitionDelay: `${idx * 80}ms` }}
                  className={`bg-white rounded-[28px] p-7 sm:p-9 border border-slate-200/80 shadow-modern hover:shadow-modern-hover hover:border-emerald-300/60 transition-all duration-300 reveal ${
                    pillarsVisible ? 'is-visible' : ''
                  }`}
                >
                  <div className="flex items-start justify-between gap-4 mb-5">
                    <div className="w-12 h-12 rounded-2xl bg-slate-900 text-white flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-emerald-400" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-semibold text-slate-400 tabular-nums">
                      {pillar.num}
                    </span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-medium text-slate-900 mb-2 leading-snug">
                    {pillar.title}
                  </h3>
                  <p className="text-sm sm:text-base text-slate-600 leading-[1.7]">
                    {pillar.desc}
                  </p>
                  <div className="mt-5 pt-4 border-t border-slate-100">
                    <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                      {pillar.tag}
                    </span>
                  </div>
                </div>
              );
            })}

            {/* Sectors Pill Cloud */}
            <div className="bg-slate-900 text-white rounded-[28px] p-7 sm:p-9 space-y-4">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-emerald-400">
                Trusted By Sectors
              </p>
              <div className="flex flex-wrap gap-2">
                {targetSectors.map((sector, idx) => (
                  <span
                    key={idx}
                    className="bg-white/10 border border-white/15 text-white/95 text-xs px-3.5 py-2 rounded-full"
                  >
                    {sector.title}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
