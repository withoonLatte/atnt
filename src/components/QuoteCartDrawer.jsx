import React, { useEffect } from 'react';
import { X, Trash2, ArrowUpRight, ClipboardList } from 'lucide-react';

export default function QuoteCartDrawer({
  isOpen,
  items,
  onClose,
  onRemoveItem,
  onClear,
  onProceedToForm,
}) {
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/45 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="รายการขอใบเสนอราคา"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white h-full shadow-editorial flex flex-col animate-drawer-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-slate-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ClipboardList className="w-5 h-5 text-emerald-600" aria-hidden="true" />
            <div>
              <h3 className="text-base font-semibold text-slate-900">รายการขอใบเสนอราคา</h3>
              <p className="text-[11px] text-slate-500">เลือกไว้ {items.length} รายการ</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="brand-btn-circular"
            aria-label="ปิดรายการ"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-grow overflow-y-auto p-6 space-y-3">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400">
                <ClipboardList className="w-6 h-6" aria-hidden="true" />
              </div>
              <p className="text-sm font-medium text-slate-900">ยังไม่มีรายการสินค้าที่เลือก</p>
              <p className="text-xs text-slate-500 max-w-xs leading-relaxed">
                กดปุ่ม “+ เพิ่มลงรายการ” บนการ์ดสินค้าในหน้า Bento Showroom เพื่อรวบรวมขอใบเสนอราคาพร้อมกัน
              </p>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="bg-[#F8FAFC] p-4 rounded-2xl border border-slate-200/70 flex items-start justify-between gap-3"
              >
                <div className="min-w-0">
                  <span className="inline-block text-[10px] font-semibold text-emerald-700 uppercase tracking-[0.1em] mb-1">
                    {item.category}
                  </span>
                  <p className="text-sm font-medium text-slate-900 leading-snug">
                    {item.titleTh}
                  </p>
                  <p className="text-[11px] text-slate-500 truncate mt-0.5">{item.titleEn}</p>
                </div>
                <button
                  onClick={() => onRemoveItem(item.id)}
                  className="p-2 rounded-xl text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors shrink-0"
                  aria-label={`ลบ ${item.titleTh}`}
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-slate-100 space-y-3 bg-[#F8FAFC]">
          <button
            onClick={onProceedToForm}
            className="brand-btn-primary w-full text-sm py-3.5"
          >
            <span>ส่งขอใบเสนอราคา{items.length > 0 ? ` (${items.length} รายการ)` : ''}</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>
          {items.length > 0 && (
            <button
              onClick={onClear}
              className="w-full text-xs text-slate-500 hover:text-slate-900 py-1.5 transition-colors"
            >
              ล้างรายการทั้งหมด
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
