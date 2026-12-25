import React from 'react';

const brands = [
  'DELL TECHNOLOGIES',
  'HP ENTERPRISE',
  'LENOVO COMMERCIAL',
  'ASUS COMMERCIAL',
  'CISCO SYSTEMS',
  'ARUBA NETWORKS',
  'RUIJIE REYEE',
  'TREND MICRO',
  'BITDEFENDER',
  'SOPHOS',
];

export default function BrandMarquee() {
  const track = [...brands, ...brands];

  return (
    <div
      className="marquee-wrapper border-y border-slate-200/70 bg-[#F8FAFC] py-5 overflow-hidden select-none"
      aria-label="แบรนด์พันธมิตรทางการของ ATNT Technology"
    >
      <div className="marquee-track items-center gap-12 pr-12">
        {track.map((name, idx) => (
          <span
            key={`${name}-${idx}`}
            className="text-xs sm:text-sm font-semibold tracking-[0.18em] text-slate-400 hover:text-slate-900 transition-colors whitespace-nowrap flex items-center gap-12"
          >
            <span>{name}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/60" aria-hidden="true" />
          </span>
        ))}
      </div>
    </div>
  );
}
