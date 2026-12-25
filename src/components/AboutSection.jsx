import React from 'react';
import { Award, ShieldCheck, ArrowUpRight, Check } from 'lucide-react';
import { companyInfo } from '../data/companyInfo';
import { useReveal, useAnimatedCounter } from '../hooks/useEditorialMotion';

function StatTile({ value, label }) {
  const [ref, displayValue] = useAnimatedCounter(value, 1100);
  return (
    <div
      ref={ref}
      className="bg-white p-5 rounded-2xl border border-slate-200/70 shadow-[0_2px_12px_-4px_rgba(15,23,42,0.04)]"
    >
      <p className="text-2xl sm:text-3xl font-medium tracking-tight text-slate-900 tabular-nums leading-none">
        {displayValue}
      </p>
      <p className="text-xs text-slate-500 mt-1.5 leading-snug">{label}</p>
    </div>
  );
}

export default function AboutSection({ onRequestQuote }) {
  const [headerRef, headerVisible] = useReveal();
  const [leftRef, leftVisible] = useReveal({ threshold: 0.1 });
  const [rightRef, rightVisible] = useReveal({ threshold: 0.1 });

  const partners = [
    { name: 'Dell Technologies', desc: 'OptiPlex, Latitude & Workstation' },
    { name: 'HP Enterprise & Inc.', desc: 'ProDesk, EliteBook & ProBook' },
    { name: 'Lenovo Commercial', desc: 'ThinkCentre & ThinkPad' },
    { name: 'ASUS Commercial', desc: 'ExpertCenter & ExpertBook' },
    { name: 'Cisco & Meraki', desc: 'Enterprise Switch & Wireless' },
    { name: 'Aruba & Ruijie', desc: 'Access Point & Cloud Network' },
    { name: 'Trend Micro', desc: 'Apex One & Cloud One Security' },
    { name: 'Bitdefender', desc: 'GravityZone Endpoint EDR' },
  ];

  return (
    <section
      id="about"
      className="bg-[#F8FAFC] py-20 sm:py-28 border-y border-slate-200/60"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div
          ref={headerRef}
          className={`mb-12 pb-6 border-b border-slate-200/70 reveal ${
            headerVisible ? 'is-visible' : ''
          }`}
        >
          <span className="editorial-eyebrow mb-2">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
            Company Profile
          </span>
          <h2 className="text-2xl sm:text-4xl font-medium text-slate-900 leading-tight">
            เกี่ยวกับ ATNT Technology
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Narrative & Stats (7 Cols) */}
          <div
            ref={leftRef}
            className={`lg:col-span-7 space-y-7 reveal ${leftVisible ? 'is-visible' : ''}`}
          >
            {/* Brand Identity Card */}
            <div className="inline-flex items-center gap-4 bg-white px-5 py-3.5 rounded-2xl border border-slate-200/70 shadow-sm">
              <img
                src="/images/logo.png"
                alt="ATNT Technology Logo"
                className="h-12 w-auto object-contain rounded-lg"
              />
              <div>
                <h3 className="text-sm sm:text-base font-semibold text-slate-900 leading-snug">
                  {companyInfo.nameTh}
                </h3>
                <p className="text-[11px] text-slate-500">
                  {companyInfo.nameEn} · Tax ID {companyInfo.juristicId}
                </p>
              </div>
            </div>

            <h3 className="text-3xl sm:text-[40px] font-medium text-slate-900 leading-[1.2] tracking-[-0.02em]">
              พันธมิตรจัดหาฮาร์ดแวร์และระบบไอที
              <br />
              <span className="text-emerald-600">ที่องค์กร B2B ไว้วางใจ</span>
            </h3>

            <p className="text-base text-slate-600 leading-[1.75] max-w-2xl">
              <span className="text-slate-900 font-medium">{companyInfo.nameTh}</span>{' '}
              จดทะเบียนนิติบุคคลเลขที่{' '}
              <span className="text-slate-900 font-medium tabular-nums">
                {companyInfo.juristicId}
              </span>{' '}
              ดำเนินธุรกิจเป็นตัวแทนจัดหาและจัดจำหน่าย Hardware คอมพิวเตอร์ PC, โน้ตบุ๊กธุรกิจ,
              ระบบเครือข่าย Network และซอฟต์แวร์ Anti-Virus ระดับองค์กร (B2B)
              พร้อมเอกสารจัดซื้อจัดจ้าง เงื่อนไขเครดิตเทอม และการรับประกันศูนย์ไทย On-site Service
              แท้ 100%
            </p>

            {/* Animated 4-Up Stats */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 pt-2">
              {companyInfo.stats.map((stat, idx) => (
                <StatTile key={idx} value={stat.value} label={stat.label} />
              ))}
            </div>

            {/* Commitment Card */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200/70 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 uppercase tracking-[0.1em]">
                <ShieldCheck className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                <span>B2B Commercial Commitments</span>
              </div>
              <div className="space-y-2 text-sm text-slate-600">
                <p className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    สินค้าทุกชิ้นเป็นของแท้ 100% นำเข้าผ่านช่องทางทางการ พร้อมประกันศูนย์ในไทย (Official Warranty)
                  </span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    ออกใบเสนอราคา (Quotation) รวดเร็ว รองรับ e-Tax Invoice และเงื่อนไขเครดิตเทอมสำหรับนิติบุคคล
                  </span>
                </p>
              </div>
            </div>

            <div className="pt-1">
              <button onClick={onRequestQuote} className="brand-btn-primary text-sm">
                <span>ติดต่อฝ่ายขายองค์กร</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right Column: Standards & Authorized Brands (5 Cols) */}
          <div
            ref={rightRef}
            className={`lg:col-span-5 space-y-6 reveal reveal-delay-2 ${
              rightVisible ? 'is-visible' : ''
            }`}
          >
            {/* Standards */}
            <div className="bg-white p-6 sm:p-7 rounded-3xl border border-slate-200/70 shadow-modern space-y-4">
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-900 uppercase tracking-[0.1em]">
                <Award className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                <span>Partnership &amp; Standards</span>
              </div>

              <div className="space-y-2.5">
                {companyInfo.certifications.map((cert, idx) => (
                  <div
                    key={idx}
                    className="bg-[#F8FAFC] px-4 py-3 rounded-xl border border-slate-200/60 flex items-center gap-3 text-xs sm:text-[13px] text-slate-800 font-medium"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-emerald-500 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{cert}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Authorized Brands */}
            <div className="bg-white p-6 sm:p-7 rounded-3xl border border-slate-200/70 shadow-modern space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-semibold text-slate-900 uppercase tracking-[0.1em]">
                  Authorized Brands
                </span>
                <span className="text-[10px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200/70 uppercase tracking-wider">
                  Genuine
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {partners.map((p, idx) => (
                  <div
                    key={idx}
                    className="bg-[#F8FAFC] hover:bg-emerald-50/40 p-3.5 rounded-xl border border-slate-200/60 hover:border-emerald-200 transition-colors"
                  >
                    <p className="text-xs font-semibold text-slate-900">{p.name}</p>
                    <p className="text-[11px] text-slate-500 truncate mt-0.5">{p.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
