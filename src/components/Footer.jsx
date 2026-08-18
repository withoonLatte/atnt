import React from 'react';
import { ArrowUp, MapPin, Phone, Mail, ShieldCheck } from 'lucide-react';
import { companyInfo } from '../data/companyInfo';

export default function Footer({ onNavigate }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t-4 border-blue-600">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        
        {/* 4 Clean Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-12 border-b border-slate-800">
          
          {/* Col 1: Brand & Juristic Info (4 Cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-14 w-auto bg-white p-1 rounded-xl flex items-center justify-center shadow-sm">
                <img 
                  src="/images/logo.png" 
                  alt="ATNT Technology Official Logo" 
                  className="h-full w-auto object-contain"
                />
              </div>
              <div>
                <span className="font-display text-2xl text-white tracking-tight block leading-none">
                  ATNT TECHNOLOGY
                </span>
                <span className="text-xs text-emerald-400 font-semibold uppercase">
                  Enterprise System Integrator
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              <strong className="text-white">{companyInfo.nameTh}</strong> — ตัวแทนจำหน่ายและจัดหา Hardware คอมพิวเตอร์ตั้งโต๊ะ, โน้ตบุ๊กธุรกิจ, อุปกรณ์เครือข่าย Network Switch / Wi-Fi และซอฟต์แวร์ Anti-Virus ระดับองค์กร (B2B) พร้อมเครดิตเทอมและประกันศูนย์ไทย
            </p>

            <div className="bg-slate-800/80 p-3.5 rounded-xl text-xs text-slate-300 space-y-1 border border-slate-700">
              <p className="font-semibold text-blue-400">เลขทะเบียนนิติบุคคล (Tax ID): {companyInfo.juristicId}</p>
              <p className="text-slate-500 text-[11px]">จดทะเบียน ณ กรมพัฒนาธุรกิจการค้า กระทรวงพาณิชย์</p>
            </div>
          </div>

          {/* Col 2: Services Quick Links (3 Cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider">
              B2B PRODUCTS & SOLUTIONS
            </h4>
            <ul className="space-y-2 text-xs text-slate-400 font-medium">
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-cyan-400 transition-colors">
                  • คอมพิวเตอร์ตั้งโต๊ะ & Workstation
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-cyan-400 transition-colors">
                  • โน้ตบุ๊กสำหรับธุรกิจ & ผู้บริหาร
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-cyan-400 transition-colors">
                  • ระบบเครือข่าย Switch & Wi-Fi 6/7
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-cyan-400 transition-colors">
                  • ซอฟต์แวร์แอนตี้ไวรัส & Cloud EDR
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-cyan-400 transition-colors">
                  • บริการจัดซื้อ B2B & เครดิตเทอม
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-cyan-400 transition-colors">
                  • รับประกันศูนย์ไทย On-site Service
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Company & Quick Nav (2 Cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-bold text-blue-400 uppercase tracking-wider">
              COMPANY
            </h4>
            <ul className="space-y-2 text-xs text-slate-400 font-medium">
              <li>
                <button onClick={() => onNavigate('hero')} className="hover:text-white transition-colors">
                  หน้าแรก
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('services')} className="hover:text-white transition-colors">
                  บริการและโซลูชัน
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-white transition-colors">
                  เกี่ยวกับ ATNT
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors">
                  ติดต่อฝ่ายขาย & แผนที่
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Contact Hotline (3 Cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-bold text-cyan-400 uppercase tracking-wider">
              HEADQUARTERS CONTACT
            </h4>
            <div className="space-y-2 text-xs text-slate-400">
              <p className="text-slate-300 leading-relaxed text-[11px]">
                {companyInfo.addressTh}
              </p>
              <p>
                <strong className="text-white">Tel:</strong>{' '}
                <a href={`tel:${companyInfo.phones.main}`} className="hover:text-cyan-400 text-blue-300 font-bold">
                  {companyInfo.phones.main}
                </a>
              </p>
              <p>
                <strong className="text-white">Email:</strong>{' '}
                <a href={`mailto:${companyInfo.emails.sales}`} className="hover:text-emerald-400 text-emerald-300 font-bold">
                  {companyInfo.emails.sales}
                </a>
              </p>
              <div className="pt-2">
                <button
                  onClick={() => onNavigate('contact')}
                  className="brand-btn-primary text-xs px-5 py-2.5 shadow-md"
                >
                  ขอใบเสนอราคาด่วน
                </button>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Strip */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div className="flex flex-wrap items-center gap-4 text-center sm:text-left">
            <span>© {new Date().getFullYear()} {companyInfo.nameEn}. All Rights Reserved.</span>
            <span>·</span>
            <span className="text-blue-400">Hosted on Cloudflare Pages</span>
            <span>·</span>
            <span>Privacy Policy</span>
          </div>

          <div>
            <button
              onClick={scrollToTop}
              className="w-10 h-10 rounded-full bg-slate-800 hover:bg-blue-600 text-slate-300 hover:text-white flex items-center justify-center transition-colors shadow-md"
              title="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
