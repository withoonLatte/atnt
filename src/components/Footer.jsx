import React from 'react';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { companyInfo } from '../data/companyInfo';

export default function Footer({ onNavigate }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0F172A] text-slate-300 pt-16 pb-10">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          {/* Col 1: Brand (4 Cols) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="h-11 w-auto bg-white p-1 rounded-xl flex items-center justify-center">
                <img
                  src="/images/logo.png"
                  alt="ATNT Technology"
                  className="h-full w-auto object-contain"
                />
              </div>
              <div>
                <span className="text-base font-semibold text-white tracking-tight block leading-none">
                  ATNT Technology
                </span>
                <span className="text-[10px] text-emerald-400 uppercase tracking-[0.12em] block mt-1">
                  Enterprise B2B IT
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              <span className="text-white font-medium">{companyInfo.nameTh}</span> ตัวแทนจำหน่ายและจัดหา
              Hardware คอมพิวเตอร์ตั้งโต๊ะ โน้ตบุ๊กธุรกิจ ระบบเครือข่าย Network และซอฟต์แวร์
              Anti-Virus ระดับองค์กร พร้อมเครดิตเทอมและประกันศูนย์ไทย
            </p>

            <p className="text-[11px] text-slate-500">
              เลขทะเบียนนิติบุคคล (Tax ID): {companyInfo.juristicId}
            </p>
          </div>

          {/* Col 2: Solutions (3 Cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-[11px] font-semibold text-white uppercase tracking-[0.14em]">
              Products &amp; Solutions
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              {[
                'คอมพิวเตอร์ตั้งโต๊ะ & Workstation',
                'โน้ตบุ๊กสำหรับธุรกิจ & ผู้บริหาร',
                'ระบบเครือข่าย Switch & Wi-Fi 6/7',
                'ซอฟต์แวร์แอนตี้ไวรัส & Cloud EDR',
                'บริการจัดซื้อ B2B & เครดิตเทอม',
                'รับประกันศูนย์ไทย On-site Service',
              ].map((item) => (
                <li key={item}>
                  <button
                    onClick={() => onNavigate('services')}
                    className="hover:text-emerald-400 transition-colors text-left"
                  >
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Navigation (2 Cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-[11px] font-semibold text-white uppercase tracking-[0.14em]">
              Company
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-400">
              {[
                { id: 'hero', label: 'หน้าแรก' },
                { id: 'services', label: 'สินค้าและโซลูชัน' },
                { id: 'about', label: 'เกี่ยวกับ ATNT' },
                { id: 'contact', label: 'ติดต่อเรา & แผนที่' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => onNavigate(link.id)}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact (3 Cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-[11px] font-semibold text-white uppercase tracking-[0.14em]">
              Contact
            </h4>
            <div className="space-y-2.5 text-xs text-slate-400">
              <p className="leading-relaxed">{companyInfo.addressTh}</p>
              <p>
                <a
                  href={`tel:${companyInfo.phones.main}`}
                  className="text-white hover:text-emerald-400 transition-colors font-medium"
                >
                  {companyInfo.phones.main}
                </a>
              </p>
              <p>
                <a
                  href={`mailto:${companyInfo.emails.sales}`}
                  className="text-emerald-400 hover:text-emerald-300 transition-colors font-medium"
                >
                  {companyInfo.emails.sales}
                </a>
              </p>
              <div className="pt-2">
                <button
                  onClick={() => onNavigate('contact')}
                  className="brand-btn-accent text-xs px-5 py-2.5 min-h-[40px]"
                >
                  <span>ขอใบเสนอราคา</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Strip */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-500">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3">
            <span>© {new Date().getFullYear()} {companyInfo.nameEn}</span>
            <span>·</span>
            <span>All Rights Reserved</span>
          </div>

          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-1.5 text-xs text-slate-400 hover:text-white transition-colors"
            aria-label="กลับขึ้นด้านบน"
          >
            <span>กลับด้านบน</span>
            <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </footer>
  );
}
