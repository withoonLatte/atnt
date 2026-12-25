import React, { useState } from 'react';
import {
  CheckCircle2,
  Phone,
  Mail,
  MapPin,
  ShieldCheck,
  ArrowUpRight,
  Navigation,
  Copy,
  Check,
  Clock,
  ExternalLink,
  Compass,
} from 'lucide-react';
import { companyInfo } from '../data/companyInfo';
import { useReveal } from '../hooks/useEditorialMotion';

export default function ContactSection({ quoteItems = [], onRemoveQuoteItem }) {
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [headerRef, headerVisible] = useReveal();
  const [mapRef, mapVisible] = useReveal({ threshold: 0.1 });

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
      serviceType: 'คอมพิวเตอร์ตั้งโต๊ะ & Workstation (B2B PC)',
      budget: '100,000 - 500,000 บาท',
      message: '',
      needSurvey: true,
    });
  };

  const mapEmbedUrl = `https://maps.google.com/maps?q=${companyInfo.coordinates.lat},${companyInfo.coordinates.lng}&hl=th&z=15&output=embed`;

  const inputClass =
    'w-full bg-[#F8FAFC] text-slate-900 text-sm px-4 py-3 rounded-xl border border-slate-200 focus:bg-white focus:border-slate-900 focus:ring-4 focus:ring-slate-900/5 outline-none transition-all';

  return (
    <section id="contact" className="bg-white py-20 sm:py-28">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div
          ref={headerRef}
          className={`flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12 pb-6 border-b border-slate-200/70 reveal ${
            headerVisible ? 'is-visible' : ''
          }`}
        >
          <div>
            <span className="editorial-eyebrow mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
              Sales, Quotation &amp; Location
            </span>
            <h2 className="text-2xl sm:text-4xl font-medium text-slate-900 leading-tight">
              ติดต่อเรา &amp; ขอใบเสนอราคา
            </h2>
          </div>

          <span className="inline-flex items-center gap-2 text-xs font-medium text-emerald-800 bg-emerald-50 px-3.5 py-1.5 rounded-full border border-emerald-200/70 self-start md:self-auto">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
            ตอบกลับภายใน 2 ชั่วโมงทำการ
          </span>
        </div>

        {/* Contact Info & Quotation Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Direct Channels (5 Cols) */}
          <div className="lg:col-span-5 space-y-5">
            <div className="space-y-2">
              <h3 className="text-2xl font-medium text-slate-900 leading-snug">
                ปรึกษาทีมวิศวกรฝ่ายขาย
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                ติดต่อฝ่ายขาย{' '}
                <span className="text-slate-900 font-medium">{companyInfo.nameTh}</span>{' '}
                เพื่อขอใบเสนอราคา เทียบสเปก TOR หรือนัดหมายสำรวจหน้างานประเมินราคาฟรี
              </p>
            </div>

            <div className="space-y-3">
              <a
                href={`tel:${companyInfo.phones.main}`}
                className="bg-[#F8FAFC] hover:bg-white p-4 rounded-2xl border border-slate-200/70 hover:border-slate-900/20 hover:shadow-modern flex items-center gap-4 transition-all duration-250 group"
              >
                <div className="w-11 h-11 rounded-xl bg-white border border-slate-200/70 flex items-center justify-center text-slate-900 shrink-0 group-hover:bg-slate-900 group-hover:text-white transition-colors">
                  <Phone className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">โทรศัพท์สำนักงานใหญ่</p>
                  <p className="text-base font-medium text-slate-900 tabular-nums mt-0.5">
                    {companyInfo.phones.main}
                  </p>
                </div>
              </a>

              <a
                href={`mailto:${companyInfo.emails.sales}`}
                className="bg-[#F8FAFC] hover:bg-white p-4 rounded-2xl border border-slate-200/70 hover:border-emerald-300/70 hover:shadow-modern flex items-center gap-4 transition-all duration-250 group"
              >
                <div className="w-11 h-11 rounded-xl bg-white border border-slate-200/70 flex items-center justify-center text-slate-900 shrink-0 group-hover:bg-emerald-600 group-hover:text-white group-hover:border-emerald-600 transition-colors">
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs text-slate-500">อีเมลฝ่ายขาย &amp; ขอใบเสนอราคา</p>
                  <p className="text-base font-medium text-slate-900 mt-0.5">
                    {companyInfo.emails.sales}
                  </p>
                </div>
              </a>

              {/* Address Card */}
              <div className="bg-[#F8FAFC] p-5 rounded-2xl border border-slate-200/70 space-y-4">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-white border border-slate-200/70 flex items-center justify-center text-emerald-600 shrink-0 mt-0.5">
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-900">
                      ที่ตั้งสำนักงานใหญ่ (นนทบุรี)
                    </p>
                    <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                      {companyInfo.addressTh}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleCopyAddress}
                  className="brand-btn-secondary w-full text-xs py-2.5 min-h-[40px]"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
                      <span className="text-emerald-700">คัดลอกที่อยู่เรียบร้อยแล้ว</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-slate-500" aria-hidden="true" />
                      <span>คัดลอกที่อยู่สำหรับเอกสาร</span>
                    </>
                  )}
                </button>
              </div>

              {/* Hours */}
              <div className="bg-[#F8FAFC] p-4 rounded-2xl border border-slate-200/70 flex items-center gap-3.5 text-xs">
                <div className="w-9 h-9 rounded-xl bg-white border border-slate-200/70 flex items-center justify-center text-slate-700 shrink-0">
                  <Clock className="w-4 h-4" aria-hidden="true" />
                </div>
                <div>
                  <p className="font-medium text-slate-900">เวลาทำการสำนักงาน</p>
                  <p className="text-slate-600 mt-0.5">{companyInfo.workingHours}</p>
                </div>
              </div>
            </div>

            {/* Guarantees */}
            <div className="bg-emerald-50/60 p-5 rounded-2xl border border-emerald-200/60 space-y-2 text-xs text-slate-700">
              <p className="font-semibold text-emerald-900 flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-emerald-600" aria-hidden="true" />
                <span>การันตีมาตรฐานการให้บริการ</span>
              </p>
              <p>• ออกใบกำกับภาษี e-Tax Invoice ถูกต้องตามกฎหมาย 100%</p>
              <p>• จัดทำเอกสารเสนอราคาและ TOR เทียบสเปกครบชุด</p>
              <p>• สินค้าของแท้รับประกันศูนย์ไทย (Official Warranty)</p>
            </div>
          </div>

          {/* Right Quotation Form (7 Cols) */}
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="bg-emerald-50/60 p-8 sm:p-14 rounded-3xl border border-emerald-200/70 text-center space-y-4 animate-slide-fade">
                <div className="w-14 h-14 bg-emerald-600 text-white rounded-full flex items-center justify-center mx-auto shadow-modern">
                  <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                </div>
                <h3 className="text-2xl sm:text-3xl font-medium text-slate-900">
                  ส่งคำขอใบเสนอราคาเรียบร้อยแล้ว
                </h3>
                <p className="text-slate-600 text-sm max-w-md mx-auto leading-relaxed">
                  ทีมวิศวกรฝ่ายขายจะติดต่อกลับไปยังหมายเลข{' '}
                  <span className="font-medium text-slate-900">{formData.phone}</span>{' '}
                  หรืออีเมล{' '}
                  <span className="font-medium text-emerald-700">{formData.email}</span>{' '}
                  ภายใน 2 ชั่วโมงทำการ
                </p>
                <div className="pt-4">
                  <button onClick={handleReset} className="brand-btn-secondary text-sm px-7">
                    ส่งคำขอรายการอื่นเพิ่มเติม
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-white p-6 sm:p-9 rounded-3xl border border-slate-200/80 shadow-modern space-y-5"
              >
                <div className="pb-4 border-b border-slate-100">
                  <h4 className="text-xl font-medium text-slate-900">
                    แบบฟอร์มขอใบเสนอราคา / นัดสำรวจหน้างาน
                  </h4>
                  <p className="text-xs text-slate-500 mt-1">
                    กรอกรายละเอียดเพื่อให้เจ้าหน้าที่จัดทำใบเสนอราคาได้รวดเร็วที่สุด
                  </p>
                </div>

                {quoteItems.length > 0 && (
                  <div className="bg-emerald-50/70 p-4 rounded-2xl border border-emerald-200/70 space-y-2">
                    <p className="text-[11px] font-semibold text-emerald-900 uppercase tracking-[0.1em]">
                      สินค้าที่เลือกมาจาก Bento Showroom ({quoteItems.length} รายการ)
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {quoteItems.map((item) => (
                        <span
                          key={item.id}
                          className="inline-flex items-center gap-1.5 bg-white text-slate-800 text-xs px-3 py-1.5 rounded-full border border-emerald-200/80"
                        >
                          <span>{item.titleTh}</span>
                          {onRemoveQuoteItem && (
                            <button
                              type="button"
                              onClick={() => onRemoveQuoteItem(item.id)}
                              className="text-slate-400 hover:text-rose-600 ml-0.5"
                              aria-label={`ลบ ${item.titleTh}`}
                            >
                              ×
                            </button>
                          )}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-medium text-slate-700 mb-1.5">
                      ชื่อ-นามสกุล ผู้ติดต่อ *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="เช่น คุณสมชาย ใจดี"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-company" className="block text-xs font-medium text-slate-700 mb-1.5">
                      ชื่อหน่วยงาน / บริษัท
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={formData.company}
                      onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                      placeholder="เช่น บจก. เอบีซี อินดัสทรี"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-medium text-slate-700 mb-1.5">
                      เบอร์โทรศัพท์ติดต่อ *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="08X-XXX-XXXX"
                      className={inputClass}
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-medium text-slate-700 mb-1.5">
                      อีเมลองค์กร *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@company.com"
                      className={inputClass}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="contact-service" className="block text-xs font-medium text-slate-700 mb-1.5">
                      หมวดหมู่สินค้าที่สนใจ *
                    </label>
                    <select
                      id="contact-service"
                      value={formData.serviceType}
                      onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                      className={inputClass}
                    >
                      <option>คอมพิวเตอร์ตั้งโต๊ะ &amp; Workstation (B2B PC)</option>
                      <option>โน้ตบุ๊กสำหรับธุรกิจและองค์กร (Commercial Laptop)</option>
                      <option>อุปกรณ์และวางระบบเครือข่ายองค์กร (Network Switch &amp; Wi-Fi)</option>
                      <option>ซอฟต์แวร์แอนตี้ไวรัสระดับองค์กร (Enterprise Anti-Virus &amp; EDR)</option>
                      <option>จัดซื้อจัดจ้าง IT ครบวงจร &amp; ขอเปิดเครดิตเทอม (B2B Procurement)</option>
                      <option>สัญญาประกัน On-site Service &amp; IT Support</option>
                    </select>
                  </div>
                  <div>
                    <label htmlFor="contact-budget" className="block text-xs font-medium text-slate-700 mb-1.5">
                      งบประมาณโดยประมาณ
                    </label>
                    <select
                      id="contact-budget"
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className={inputClass}
                    >
                      <option>ต่ำกว่า 100,000 บาท</option>
                      <option>100,000 - 500,000 บาท</option>
                      <option>500,000 - 1,000,000 บาท</option>
                      <option>มากกว่า 1,000,000 บาท</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-medium text-slate-700 mb-1.5">
                    รายละเอียดความต้องการเพิ่มเติม
                  </label>
                  <textarea
                    id="contact-message"
                    rows="3"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="ระบุจำนวนเครื่อง รุ่น หรือขอบเขตงานที่ต้องการ..."
                    className={inputClass}
                  />
                </div>

                <label className="flex items-center gap-2.5 cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    checked={formData.needSurvey}
                    onChange={(e) => setFormData({ ...formData, needSurvey: e.target.checked })}
                    className="w-4 h-4 rounded accent-emerald-600"
                  />
                  <span className="text-xs text-slate-600">
                    ต้องการนัดหมายทีมวิศวกรเข้าสำรวจหน้างานประเมินราคาฟรี (On-site Survey)
                  </span>
                </label>

                <div className="pt-2">
                  <button type="submit" className="brand-btn-primary w-full text-sm py-3.5">
                    <span>ส่งคำขอใบเสนอราคา</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>

        {/* Integrated Interactive Map Block */}
        <div
          ref={mapRef}
          className={`mt-20 pt-16 border-t border-slate-200/70 reveal ${
            mapVisible ? 'is-visible' : ''
          }`}
        >
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <span className="editorial-eyebrow mb-2">
                <Compass className="w-3.5 h-3.5" aria-hidden="true" />
                Headquarters Location
              </span>
              <h3 className="text-2xl sm:text-3xl font-medium text-slate-900 leading-tight">
                แผนที่และที่ตั้งสำนักงานใหญ่
              </h3>
              <p className="text-sm text-slate-500 mt-1">
                ศูนย์ปฏิบัติการจังหวัดนนทบุรี รองรับการส่งมอบและดูแลลูกค้าองค์กรทั่วประเทศ
              </p>
            </div>

            <a
              href={companyInfo.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="brand-btn-secondary text-xs px-5 py-2.5 min-h-[42px] self-start sm:self-auto"
            >
              <Navigation className="w-3.5 h-3.5 text-emerald-600" aria-hidden="true" />
              <span>เปิดใน Google Maps</span>
              <ExternalLink className="w-3 h-3 opacity-60" aria-hidden="true" />
            </a>
          </div>

          <div className="bg-[#F8FAFC] p-3 rounded-3xl border border-slate-200/70">
            <div className="w-full h-[360px] sm:h-[420px] bg-slate-100 overflow-hidden rounded-2xl">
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

            <div className="mt-3 px-4 py-2.5 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-slate-500 tabular-nums">
              <span className="inline-flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                GPS: {companyInfo.coordinates.lat.toFixed(4)}° N,{' '}
                {companyInfo.coordinates.lng.toFixed(4)}° E · Nonthaburi, Thailand
              </span>
              <span className="text-emerald-700 font-medium">
                On-site Service: Nationwide
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
