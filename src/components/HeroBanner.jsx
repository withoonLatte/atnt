import React from 'react';
import { ShieldCheck, Monitor, Laptop, Network, ShieldAlert, ArrowRight, Zap, CheckCircle2 } from 'lucide-react';
import { companyInfo } from '../data/companyInfo';

export default function HeroBanner({ onExploreServices, onRequestQuote }) {
  return (
    <section className="relative bg-gradient-to-b from-blue-50/60 via-white to-slate-50 pt-4 pb-12 overflow-hidden">
      {/* Background Colorful Ambient Glows */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[350px] bg-blue-400/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-10 left-10 w-[500px] h-[300px] bg-emerald-400/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-40 right-10 w-[400px] h-[250px] bg-cyan-400/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 relative z-10">
        
        {/* Main Vibrant Hero Banner Stage (Rich High-Tech Colors) */}
        <div className="relative w-full min-h-[500px] sm:min-h-[580px] lg:min-h-[620px] rounded-3xl overflow-hidden shadow-2xl border border-blue-100 flex flex-col justify-end p-6 sm:p-12 lg:p-16 bg-gradient-to-r from-blue-900 via-blue-950 to-emerald-950">
          
          {/* Background Vibrant High-Tech Photography */}
          <div 
            className="absolute inset-0 bg-cover bg-center opacity-70 mix-blend-screen scale-105 transition-transform duration-1000"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=2000&q=80')`
            }}
          />

          {/* Glowing Colorful Gradient Overlay (Electric Blue, Cyan & Emerald Green) */}
          <div className="absolute inset-0 bg-gradient-to-t from-blue-950/95 via-blue-900/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-950/90 via-transparent to-emerald-950/80" />

          {/* Top Logo & Metric Badges */}
          <div className="absolute top-6 left-6 sm:top-10 sm:left-12 flex flex-wrap items-center gap-3 z-10">
            <div className="bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full flex items-center gap-2 shadow-md border border-white/50">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
              <span className="text-xs font-bold bg-gradient-to-r from-blue-700 to-emerald-600 bg-clip-text text-transparent uppercase tracking-wider">
                B2B CORPORATE IT SUPPLIER
              </span>
            </div>
            
            <span className="bg-emerald-500/90 backdrop-blur-sm text-white text-xs font-bold px-3.5 py-1.5 rounded-full shadow-md flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-yellow-300" />
              เครดิตเทอม 30-60 วัน & ประกันศูนย์ไทยแท้
            </span>
          </div>

          {/* Hero Content Stack */}
          <div className="relative z-10 max-w-4xl space-y-4 sm:space-y-6">
            
            {/* Headline with clean Kanit regular font */}
            <h1 className="font-normal text-4xl sm:text-6xl lg:text-7xl text-white leading-tight drop-shadow-md">
              จัดหาคอมพิวเตอร์ โน้ตบุ๊ก <br />
              <span className="bg-gradient-to-r from-cyan-300 via-emerald-300 to-teal-200 bg-clip-text text-transparent font-normal">
                ระบบ Network & Anti-Virus องค์กร (B2B)
              </span>
            </h1>

            {/* Editorial Subtitle */}
            <p className="text-base sm:text-xl text-blue-100/95 font-sans max-w-2xl font-normal leading-relaxed">
              <strong className="text-white font-semibold">{companyInfo.nameTh}</strong> — ตัวแทนจำหน่ายและจัดหา 
              <span className="text-cyan-300 font-semibold"> Hardware คอมพิวเตอร์, โน้ตบุ๊กธุรกิจ</span>, 
              <span className="text-emerald-300 font-semibold"> วางระบบเครือข่าย Switch / Wi-Fi</span> และ 
              <span className="text-purple-300 font-semibold"> ซอฟต์แวร์แอนตี้ไวรัสระดับองค์กร</span> พร้อมออกใบกำกับภาษีถูกต้อง 100%
            </p>

            {/* Action Pill Pair */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={onRequestQuote}
                className="brand-btn-primary text-sm sm:text-base font-bold tracking-wide uppercase px-8 py-4 shadow-xl"
              >
                <span>ขอใบเสนอราคาด่วน / สั่งซื้อ B2B</span>
                <ArrowRight className="w-4 h-4 ml-2 inline" />
              </button>

              <button
                onClick={onExploreServices}
                className="bg-white/15 hover:bg-white/25 text-white border border-white/40 backdrop-blur-md text-sm sm:text-base font-bold tracking-wide uppercase px-8 py-4 rounded-full transition-all duration-200"
              >
                <span>ดูรายการสินค้าและโซลูชัน</span>
              </button>
            </div>

          </div>

        </div>

        {/* 3-Up Bright Metric Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
          
          <div className="bg-white p-6 rounded-2xl border border-blue-100 shadow-lg shadow-blue-500/5 flex items-start gap-4 hover:shadow-xl hover:border-blue-300 transition-all">
            <div className="w-12 h-12 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-blue-600 shrink-0">
              <Laptop className="w-6 h-6" />
            </div>
            <div>
              <p className="font-display text-2xl text-blue-900 uppercase">15,000+ UNITS DELIVERED</p>
              <p className="text-xs text-slate-600 mt-0.5">คอมพิวเตอร์ PC & โน้ตบุ๊กจัดส่งสู่องค์กรทั่วประเทศ</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-emerald-100 shadow-lg shadow-emerald-500/5 flex items-start gap-4 hover:shadow-xl hover:border-emerald-300 transition-all">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 shrink-0">
              <Network className="w-6 h-6" />
            </div>
            <div>
              <p className="font-display text-2xl text-emerald-900 uppercase">ENTERPRISE B2B NETWORK</p>
              <p className="text-xs text-slate-600 mt-0.5">ระบบ Switch, Wi-Fi 6/7 และเดินสาย LAN/Fiber Optic</p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-purple-100 shadow-lg shadow-purple-500/5 flex items-start gap-4 hover:shadow-xl hover:border-purple-300 transition-all">
            <div className="w-12 h-12 rounded-xl bg-purple-50 border border-purple-200 flex items-center justify-center text-purple-600 shrink-0">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <div>
              <p className="font-display text-2xl text-purple-900 uppercase">RANSOMWARE DEFENSE</p>
              <p className="text-xs text-slate-600 mt-0.5">แอนตี้ไวรัสลิขสิทธิ์แท้พร้อม Cloud Centralized Console</p>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
