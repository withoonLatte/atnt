import React, { useState } from 'react';
import { 
  Send, 
  CheckCircle, 
  Phone, 
  Mail, 
  MapPin, 
  ShieldCheck, 
  ArrowRight, 
  Navigation, 
  Copy, 
  Check, 
  Clock, 
  ExternalLink,
  Compass
} from 'lucide-react';
import { companyInfo } from '../data/companyInfo';

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
    serviceType: 'คอมพิวเตอร์ตั้งโต๊ะ & Workstation (B2B PC)',
    budget: '100,000 - 500,000 บาท',
    message: '',
    needSurvey: true,
  });

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(companyInfo.addressTh);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setSubmitted(false);
    setFormData({
      name: '',
      company: '',
      phone: '',
      email: '',
      serviceType: 'IT Infrastructure & Server',
      budget: '100,000 - 500,000 บาท',
      message: '',
      needSurvey: true,
    });
  };

  const mapEmbedUrl = `https://maps.google.com/maps?q=${companyInfo.coordinates.lat},${companyInfo.coordinates.lng}&hl=th&z=15&output=embed`;

  return (
    <section id="contact" className="bg-gradient-to-b from-white via-slate-50/50 to-slate-100/60 py-16">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 pb-4 border-b border-slate-200">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 block">
                DIRECT SALES, QUOTATION & LOCATION
              </span>
            </div>
            <h2 className="font-normal text-2xl sm:text-3xl text-slate-900">
              ติดต่อเรา & ขอใบเสนอราคา
            </h2>
          </div>

          <div className="mt-4 sm:mt-0 text-xs font-bold text-emerald-700 flex items-center gap-2 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>ทีมงานพร้อมให้คำปรึกษาตลอดเวลาทำการ</span>
          </div>
        </div>

        {/* 1. Contact Info & Quotation Form (2-Up Layout) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          
          {/* Left Column: Direct Channels (5 Cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            <div>
              <h3 className="font-normal text-2xl sm:text-3xl text-slate-900 leading-tight mb-2">
                ปรึกษาทีมวิศวกรผู้เชี่ยวชาญ
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                ติดต่อฝ่ายขาย <strong className="text-slate-900">{companyInfo.nameTh}</strong> เพื่อขอใบเสนอราคา เทียบสเปก TOR หรือนัดหมายสำรวจหน้างานประเมินราคาฟรี
              </p>
            </div>

            {/* Direct Channel Cards */}
            <div className="space-y-3">
              <a
                href={`tel:${companyInfo.phones.main}`}
                className="bg-white hover:bg-blue-50/60 p-4.5 rounded-2xl border border-slate-200/90 shadow-sm flex items-center gap-4 transition-all block group"
              >
                <div className="w-12 h-12 rounded-xl bg-blue-100/70 flex items-center justify-center text-blue-700 shrink-0 group-hover:scale-105 transition-transform">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">เบอร์โทรศัพท์สำนักงานใหญ่</p>
                  <p className="text-base font-bold text-slate-900 group-hover:text-blue-700 transition-colors mt-0.5">{companyInfo.phones.main}</p>
                </div>
              </a>

              <a
                href={`mailto:${companyInfo.emails.sales}`}
                className="bg-white hover:bg-emerald-50/60 p-4.5 rounded-2xl border border-slate-200/90 shadow-sm flex items-center gap-4 transition-all block group"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-100/70 flex items-center justify-center text-emerald-700 shrink-0 group-hover:scale-105 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium">อีเมลฝ่ายขาย & ขอใบเสนอราคา</p>
                  <p className="text-base font-bold text-slate-900 group-hover:text-emerald-700 transition-colors mt-0.5">{companyInfo.emails.sales}</p>
                </div>
              </a>

              {/* Office Address with Copy Button */}
              <div className="bg-white p-5 rounded-2xl border border-slate-200/90 shadow-sm space-y-3">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-slate-100 flex items-center justify-center text-slate-700 shrink-0 mt-0.5">
                    <MapPin className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 font-bold uppercase tracking-wider">ที่ตั้งสำนักงานใหญ่ (นนทบุรี)</p>
                    <p className="text-xs text-slate-700 mt-1 leading-relaxed">
                      {companyInfo.addressTh}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="brand-btn-secondary w-full text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 py-2.5 min-h-[38px]"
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

              {/* Working Hours */}
              <div className="bg-white p-4.5 rounded-2xl border border-slate-200/90 shadow-sm flex items-start gap-3 text-xs">
                <div className="w-8 h-8 rounded-lg bg-blue-50 border border-blue-100 flex items-center justify-center text-blue-600 shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-slate-900">เวลาทำการสำนักงาน:</p>
                  <p className="text-slate-600 mt-0.5">{companyInfo.workingHours}</p>
                </div>
              </div>
            </div>

            {/* Commercial Guarantees */}
            <div className="bg-blue-50/70 p-5 rounded-2xl border border-blue-200 space-y-2 text-xs text-slate-700 shadow-sm">
              <p className="font-bold text-blue-900 uppercase tracking-wider flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-blue-600" />
                <span>การันตีมาตรฐานและการบริการ</span>
              </p>
              <p>• ออกใบกำกับภาษีถูกต้องตามกฎหมาย 100%</p>
              <p>• บริการจัดทำเอกสารเสนอราคาและ TOR เทียบสเปกครบชุด</p>
              <p>• สินค้าทุกชิ้นของแท้รับประกันศูนย์ไทย (Genuine Warranty)</p>
            </div>

          </div>

          {/* Right Column: Quotation Form (7 Cols) */}
          <div className="lg:col-span-7">
            
            {submitted ? (
              <div className="bg-emerald-50/70 p-8 sm:p-12 rounded-3xl border border-emerald-200 text-center space-y-4 animate-in fade-in duration-200 shadow-lg">
                <div className="w-16 h-16 bg-emerald-600 text-white rounded-full flex items-center justify-center mx-auto shadow-lg shadow-emerald-600/30">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="font-display text-3xl text-slate-900 uppercase">
                  ส่งคำขอใบเสนอราคาเรียบร้อยแล้ว
                </h3>
                <p className="text-slate-600 text-sm max-w-md mx-auto leading-relaxed">
                  ทีมวิศวกรฝ่ายขายของ <strong className="text-slate-900">ATNT Technology</strong> จะติดต่อกลับไปยังหมายเลข 
                  <span className="font-bold text-blue-700"> {formData.phone} </span> 
                  หรืออีเมล <span className="font-bold text-emerald-700"> {formData.email} </span> ภายใน 2 ชั่วโมงทำการ
                </p>
                <div className="pt-4">
                  <button
                    onClick={handleReset}
                    className="brand-btn-secondary text-xs font-bold uppercase tracking-wider px-8"
                  >
                    ส่งคำขอรายการอื่นเพิ่มเติม
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white p-6 sm:p-8 rounded-3xl border border-slate-200 shadow-lg shadow-slate-200/50 space-y-4">
                
                <div className="pb-2 border-b border-slate-200">
                  <h4 className="font-medium text-xl text-slate-900">
                    แบบฟอร์มขอใบเสนอราคา / นัดสำรวจหน้างาน
                  </h4>
                  <p className="text-xs text-slate-500 mt-0.5">
                    กรอกข้อมูลเพื่อให้เจ้าหน้าที่จัดทำใบเสนอราคาอย่างรวดเร็ว
                  </p>
                </div>

                {/* Name & Company */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      ชื่อ-นามสกุล ผู้ติดต่อ *
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="เช่น คุณสมชาย ใจดี"
                      className="w-full bg-slate-50 text-slate-900 text-sm px-4 py-3 rounded-xl border border-slate-200 focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      ชื่อหน่วยงาน / บริษัท
                    </label>
                    <input
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="เช่น บจก. เอบีซี อินดัสทรี"
                      className="w-full bg-slate-50 text-slate-900 text-sm px-4 py-3 rounded-xl border border-slate-200 focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                    />
                  </div>
                </div>

                {/* Phone & Email */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      เบอร์โทรศัพท์ติดต่อ *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="08X-XXX-XXXX"
                      className="w-full bg-slate-50 text-slate-900 text-sm px-4 py-3 rounded-xl border border-slate-200 focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all font-mono"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      อีเมลองค์กร *
                    </label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@company.com"
                      className="w-full bg-slate-50 text-slate-900 text-sm px-4 py-3 rounded-xl border border-slate-200 focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all font-mono"
                    />
                  </div>
                </div>

                {/* Service Type & Budget */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      หมวดหมู่บริการที่สนใจ *
                    </label>
                    <select
                      value={formData.serviceType}
                      onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                      className="w-full bg-slate-50 text-slate-900 text-sm px-4 py-3 rounded-xl border border-slate-200 focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                    >
                      <option>คอมพิวเตอร์ตั้งโต๊ะ & Workstation (B2B PC)</option>
                      <option>โน้ตบุ๊กสำหรับธุรกิจและองค์กร (Commercial Laptop)</option>
                      <option>อุปกรณ์และวางระบบเครือข่ายองค์กร (Network Switch & Wi-Fi)</option>
                      <option>ซอฟต์แวร์แอนตี้ไวรัสระดับองค์กร (Enterprise Anti-Virus & EDR)</option>
                      <option>จัดซื้อจัดจ้าง IT ครบวงจร & ขอเปิดเครดิตเทอม (B2B Procurement)</option>
                      <option>สัญญาประกัน On-site Service & IT Support</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1.5">
                      งบประมาณโดยประมาณ
                    </label>
                    <select
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full bg-slate-50 text-slate-900 text-sm px-4 py-3 rounded-xl border border-slate-200 focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                    >
                      <option>ต่ำกว่า 100,000 บาท</option>
                      <option>100,000 - 500,000 บาท</option>
                      <option>500,000 - 1,000,000 บาท</option>
                      <option>มากกว่า 1,000,000 บาท</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1.5">
                    รายละเอียดความต้องการเพิ่มเติม / ขอบเขตงาน (Scope)
                  </label>
                  <textarea
                    rows="3"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="ระบุจำนวนจุด, สถานที่ติดตั้ง หรือสเปกที่ต้องการ..."
                    className="w-full bg-slate-50 text-slate-900 text-sm px-4 py-3 rounded-xl border border-slate-200 focus:bg-white focus:border-blue-600 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                  />
                </div>

                {/* Checkbox: Survey */}
                <label className="flex items-center gap-2.5 cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={formData.needSurvey}
                    onChange={(e) => setFormData({ ...formData, needSurvey: e.target.checked })}
                    className="w-4 h-4 rounded text-blue-600 focus:ring-blue-500"
                  />
                  <span className="text-xs text-slate-700 font-semibold">
                    ต้องการให้นัดหมายทีมวิศวกรเข้าสำรวจหน้างานประเมินราคาฟรี (On-site Survey)
                  </span>
                </label>

                {/* Submit Button */}
                <div className="pt-2">
                  <button
                    type="submit"
                    className="brand-btn-primary w-full text-sm sm:text-base font-bold uppercase tracking-wider py-4 shadow-xl"
                  >
                    <span>ส่งคำขอใบเสนอราคา & นัดหมายวิศวกร</span>
                    <ArrowRight className="w-4 h-4 ml-2 inline" />
                  </button>
                </div>

              </form>
            )}

          </div>

        </div>

        {/* 2. Unified Interactive Map Block (Integrated into Contact Section) */}
        <div className="mt-14 pt-12 border-t border-slate-200">
          
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-6 pb-2">
            <div>
              <div className="flex items-center gap-2 mb-1 text-blue-700 text-xs font-bold uppercase tracking-wider">
                <Compass className="w-4 h-4" />
                <span>HEADQUARTERS LOCATION & NAVIGATION</span>
              </div>
              <h3 className="font-normal text-2xl sm:text-3xl text-slate-900">
                แผนที่และที่ตั้งสำนักงานใหญ่ ATNT
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                ศูนย์ปฏิบัติการและสำนักงานใหญ่ จังหวัดนนทบุรี พร้อมทีมวิศวกร On-site Support กรุงเทพฯ และปริมณฑล
              </p>
            </div>

            <div className="mt-4 sm:mt-0">
              <a
                href={companyInfo.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="brand-btn-primary text-xs font-bold tracking-wider uppercase px-6 flex items-center gap-2 shadow-md"
              >
                <Navigation className="w-3.5 h-3.5" />
                <span>เปิดนำทางใน Google Maps</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          {/* Embedded Map Display */}
          <div className="bg-white p-3 rounded-3xl border border-slate-200 shadow-lg">
            <div className="w-full h-[380px] sm:h-[440px] bg-slate-100 overflow-hidden rounded-2xl relative">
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
            
            {/* Map Status Bar */}
            <div className="mt-3 px-4 py-2.5 bg-slate-50 rounded-xl flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-600 font-mono">
              <span className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
                GPS: {companyInfo.coordinates.lat.toFixed(4)}° N, {companyInfo.coordinates.lng.toFixed(4)}° E (NONTHABURI, THAILAND)
              </span>
              <span className="text-blue-700 font-bold bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                DISPATCH STATUS: ACTIVE NATIONWIDE
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
