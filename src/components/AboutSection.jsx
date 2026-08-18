import React from 'react';
import { Award, ShieldCheck, Check, ArrowRight, Sparkles } from 'lucide-react';
import { companyInfo } from '../data/companyInfo';

export default function AboutSection({ onRequestQuote }) {
  const partners = [
    { name: "Dell Technologies", desc: "OptiPlex, Latitude & Workstation" },
    { name: "HP Enterprise & Inc.", desc: "ProDesk, EliteBook & ProBook" },
    { name: "Lenovo Commercial", desc: "ThinkCentre & ThinkPad" },
    { name: "ASUS Commercial", desc: "ExpertCenter & ExpertBook" },
    { name: "Cisco & Meraki", desc: "Enterprise Switch & Wireless" },
    { name: "Aruba & Ruijie", desc: "Access Point & Cloud Network" },
    { name: "Trend Micro", desc: "Apex One & Cloud One Security" },
    { name: "Bitdefender", desc: "GravityZone Endpoint EDR" },
  ];

  return (
    <section id="about" className="bg-white py-16">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="mb-8 pb-4 border-b border-slate-200">
          <span className="text-xs font-bold uppercase tracking-widest text-blue-700 block mb-1">
            COMPANY PROFILE & OFFICIAL CREDENTIALS
          </span>
          <h2 className="font-normal text-2xl sm:text-3xl text-slate-900">
            เกี่ยวกับ ATNT TECHNOLOGY
          </h2>
        </div>

        {/* 2-Up Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Narrative & Stats (7 Cols) */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-gradient-to-r from-blue-50 to-emerald-50 border border-blue-100 shadow-sm">
              <img 
                src="/images/logo.png" 
                alt="ATNT Technology Logo" 
                className="h-20 w-auto object-contain rounded-xl"
              />
              <div>
                <h3 className="font-medium text-lg text-slate-900 leading-tight">
                  {companyInfo.nameTh}
                </h3>
                <p className="text-xs text-slate-500 font-medium">
                  {companyInfo.nameEn} (Tax ID: {companyInfo.juristicId})
                </p>
              </div>
            </div>

            <h3 className="font-normal text-3xl sm:text-4xl text-slate-900 leading-tight">
              พันธมิตรจัดหาฮาร์ดแวร์และระบบไอที <br />
              <span className="bg-gradient-to-r from-blue-600 to-emerald-600 bg-clip-text text-transparent font-normal">
                ที่องค์กรธุรกิจ B2B ไว้วางใจ
              </span>
            </h3>

            <p className="text-base text-slate-600 font-sans leading-relaxed">
              <strong className="text-slate-900 font-semibold">{companyInfo.nameTh}</strong> จดทะเบียนนิติบุคคลเลขที่ <span className="font-mono text-blue-700 font-bold">{companyInfo.juristicId}</span> ดำเนินธุรกิจเป็นตัวแทนจัดหาและจัดจำหน่าย 
              <span className="text-blue-900 font-semibold"> Hardware คอมพิวเตอร์ PC, โน้ตบุ๊กธุรกิจ, ระบบเครือข่าย Network และซอฟต์แวร์ Anti-Virus ระดับองค์กร (B2B)</span> พร้อมบริการจัดทำเอกสารจัดซื้อจัดจ้าง เครดิตเทอม และการรับประกันศูนย์ On-site Service แท้ 100%
            </p>

            {/* 4-Up Metric Counters */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
              {companyInfo.stats.map((stat, idx) => (
                <div key={idx} className="bg-slate-50 p-4 rounded-xl border border-slate-200 text-left">
                  <p className="font-display text-3xl text-blue-700 leading-none">{stat.value}</p>
                  <p className="text-xs text-slate-600 font-sans mt-1">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Commitment Box */}
            <div className="bg-emerald-50/60 p-6 rounded-2xl border border-emerald-200 space-y-2">
              <div className="flex items-center gap-2 text-emerald-900 font-bold text-xs uppercase tracking-wider">
                <ShieldCheck className="w-4 h-4 text-emerald-600" />
                <span>ATNT B2B COMMERCIAL COMMITMENTS</span>
              </div>
              <p className="text-xs text-slate-700 leading-relaxed">
                • สินค้าทุกชิ้นเป็นของแท้ 100% นำเข้าผ่านช่องทางตัวแทนจำหน่ายทางการ มีประกันศูนย์บริการในไทย (Thailand Official Warranty)
              </p>
              <p className="text-xs text-slate-700 leading-relaxed">
                • ออกใบเสนอราคา (Quotation) รวดเร็ว พร้อมเอกสารประกอบการจัดซื้อ e-Tax Invoice และเงื่อนไขเครดิตเทอมสำหรับนิติบุคคล
              </p>
            </div>

          </div>

          {/* Right Column: Certifications & Partners (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Certifications */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-blue-900 uppercase tracking-wider">
                <Award className="w-4 h-4 text-blue-600" />
                <span>B2B PARTNERSHIP & STANDARDS</span>
              </div>

              <div className="space-y-2">
                {companyInfo.certifications.map((cert, idx) => (
                  <div key={idx} className="bg-white p-3 rounded-xl border border-slate-100 shadow-sm flex items-center gap-2.5 text-xs text-slate-800 font-semibold">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" />
                    <span>{cert}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Technology Partners Grid */}
            <div className="bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-slate-900 uppercase tracking-wider">
                <span>AUTHORIZED HARDWARE & SOFTWARE BRANDS</span>
                <span className="text-emerald-700 text-[10px] bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                  GENUINE
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {partners.map((p, idx) => (
                  <div key={idx} className="bg-white p-3 rounded-xl border border-slate-100 shadow-sm">
                    <p className="text-xs font-bold text-slate-900">{p.name}</p>
                    <p className="text-[10px] text-slate-500 truncate">{p.desc}</p>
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
