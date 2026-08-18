import React, { useState } from 'react';
import { MapPin, Navigation, Copy, Check, Phone, Mail, ExternalLink, Clock } from 'lucide-react';
import { companyInfo } from '../data/companyInfo';

export default function InteractiveMap() {
  const [copied, setCopied] = useState(false);

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(companyInfo.addressTh);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const mapEmbedUrl = `https://maps.google.com/maps?q=${companyInfo.coordinates.lat},${companyInfo.coordinates.lng}&hl=th&z=15&output=embed`;

  return (
    <section id="map-section" className="bg-gradient-to-b from-white via-slate-50/50 to-white py-16">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 pb-4 border-b border-slate-200">
          <div>
            <span className="text-xs font-bold uppercase tracking-widest text-blue-700 block mb-1">
              HEADQUARTERS & SERVICE DISPATCH
            </span>
            <h2 className="font-display text-3xl sm:text-4xl text-slate-900 uppercase tracking-tight">
              แผนที่และที่ตั้งสำนักงานใหญ่
            </h2>
          </div>

          <div className="mt-4 sm:mt-0">
            <a
              href={companyInfo.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="brand-btn-primary text-xs font-bold tracking-wider uppercase px-6 flex items-center gap-2"
            >
              <Navigation className="w-3.5 h-3.5" />
              <span>เปิดใน Google Maps</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* 2-Up Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: Embedded Map Frame (7 Cols) */}
          <div className="lg:col-span-7">
            <div className="w-full h-[400px] sm:h-[460px] bg-slate-100 overflow-hidden rounded-2xl border border-slate-200 shadow-md">
              <iframe
                title="ATNT Technology Headquarters Location Map"
                src={mapEmbedUrl}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="mt-2.5 px-4 py-2 bg-slate-100 rounded-xl flex items-center justify-between text-xs text-slate-600 font-mono">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                GPS: 13.8056° N, 100.3475° E (NONTHABURI, THAILAND)
              </span>
              <span className="text-blue-700 font-bold">STATUS: READY FOR DISPATCH</span>
            </div>
          </div>

          {/* Right: Address & Information Stack (5 Cols) */}
          <div className="lg:col-span-5 space-y-4">
            
            {/* Address Card */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <span className="text-xs font-bold text-blue-700 uppercase tracking-wider block">
                REGISTERED ADDRESS & HEADQUARTERS
              </span>
              
              <div>
                <h4 className="text-base font-bold text-slate-900">
                  {companyInfo.nameTh}
                </h4>
                <p className="text-xs text-slate-500 font-medium mt-0.5">
                  {companyInfo.nameEn} (Tax ID: {companyInfo.juristicId})
                </p>
                <p className="text-sm text-slate-600 leading-relaxed mt-2 bg-slate-50 p-4 rounded-xl border border-slate-100">
                  {companyInfo.addressTh}
                </p>
              </div>

              {/* Copy Address Button */}
              <button
                onClick={handleCopyAddress}
                className="brand-btn-secondary w-full text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-600" />
                    <span className="text-emerald-700 font-bold">คัดลอกที่อยู่เรียบร้อยแล้ว!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4 text-slate-500" />
                    <span>คัดลอกที่อยู่สำหรับเอกสาร / ติดต่อ</span>
                  </>
                )}
              </button>
            </div>

            {/* Working Hours & Hotline */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-3 text-xs">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-slate-900">เวลาทำการสำนักงาน:</p>
                  <p className="text-slate-600 mt-0.5">{companyInfo.workingHours}</p>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 grid grid-cols-2 gap-3">
                <a
                  href={`tel:${companyInfo.phones.main}`}
                  className="bg-blue-50 hover:bg-blue-100 text-blue-700 p-3 rounded-xl text-xs font-bold text-center flex flex-col items-center gap-1 transition-colors"
                >
                  <Phone className="w-4 h-4 text-blue-600" />
                  <span>{companyInfo.phones.main}</span>
                </a>

                <a
                  href={`mailto:${companyInfo.emails.sales}`}
                  className="bg-emerald-50 hover:bg-emerald-100 text-emerald-700 p-3 rounded-xl text-xs font-bold text-center flex flex-col items-center gap-1 transition-colors"
                >
                  <Mail className="w-4 h-4 text-emerald-600" />
                  <span className="truncate max-w-[120px]">{companyInfo.emails.sales}</span>
                </a>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
