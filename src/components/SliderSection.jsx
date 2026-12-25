import React, { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Play, Pause, ArrowRight } from 'lucide-react';
import { heroSlides } from '../data/slidesData';
import { useReveal } from '../hooks/useEditorialMotion';

export default function SliderSection({ onSelectSlideCta }) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isPausedByHover, setIsPausedByHover] = useState(false);
  const [headerRef, headerVisible] = useReveal();
  const [stageRef, stageVisible] = useReveal({ threshold: 0.1 });
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  const slide = heroSlides[currentSlide];

  const slideImages = [
    'https://images.unsplash.com/photo-1593642632823-8f785ba67e45?auto=format&fit=crop&w=1800&q=85',
    'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=1800&q=85',
    'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1800&q=85',
    'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1800&q=85',
  ];

  useEffect(() => {
    if (!isPlaying || isPausedByHover) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPlaying, isPausedByHover]);

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev === 0 ? heroSlides.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const handleTouchStart = (e) => {
    touchStartX.current = e.targetTouches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.targetTouches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current) return;
    const distance = touchStartX.current - touchEndX.current;
    if (distance > 50) handleNext();
    if (distance < -50) handlePrev();
    touchStartX.current = 0;
    touchEndX.current = 0;
  };

  return (
    <section id="solutions-slider" className="bg-[#F8FAFC] py-16 sm:py-24 border-y border-slate-200/60">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div
          ref={headerRef}
          className={`flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 reveal ${
            headerVisible ? 'is-visible' : ''
          }`}
        >
          <div>
            <span className="editorial-eyebrow mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
              Featured Highlights
            </span>
            <h2 className="text-2xl sm:text-4xl font-medium text-slate-900 leading-tight">
              ไฮไลท์สินค้าและโซลูชันสำหรับองค์กร
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-slate-500 tabular-nums mr-2">
              0{currentSlide + 1} / 0{heroSlides.length}
            </span>
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="brand-btn-circular"
              aria-label={isPlaying ? 'หยุดเล่นสไลด์อัตโนมัติ' : 'เล่นสไลด์อัตโนมัติ'}
              title={isPlaying ? 'Pause' : 'Play'}
            >
              {isPlaying ? (
                <Pause className="w-3.5 h-3.5" aria-hidden="true" />
              ) : (
                <Play className="w-3.5 h-3.5" aria-hidden="true" />
              )}
            </button>
            <button
              onClick={handlePrev}
              className="brand-btn-circular"
              aria-label="สไลด์ก่อนหน้า"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              onClick={handleNext}
              className="brand-btn-circular"
              aria-label="สไลด์ถัดไป"
            >
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Clean Editorial Carousel Card */}
        <div
          ref={stageRef}
          onMouseEnter={() => setIsPausedByHover(true)}
          onMouseLeave={() => setIsPausedByHover(false)}
          onFocus={() => setIsPausedByHover(true)}
          onBlur={() => setIsPausedByHover(false)}
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={handleTouchEnd}
          className={`relative rounded-3xl overflow-hidden bg-slate-900 min-h-[440px] sm:min-h-[500px] lg:min-h-[520px] flex flex-col justify-end p-6 sm:p-12 lg:p-16 shadow-editorial reveal reveal-scale ${
            stageVisible ? 'is-visible' : ''
          }`}
        >
          {/* Full-Bleed Photography with Subtle Cross-fade */}
          {slideImages.map((imgSrc, idx) => (
            <img
              key={imgSrc}
              src={imgSrc}
              alt=""
              aria-hidden="true"
              className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out ${
                currentSlide === idx ? 'opacity-100 scale-100' : 'opacity-0 scale-105'
              }`}
            />
          ))}

          {/* Neutral Editorial Scrim for Crisp Legibility */}
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/45 to-slate-950/15" />

          {/* Top Tag */}
          <div className="absolute top-6 left-6 sm:top-10 sm:left-12 z-10">
            <span className="inline-flex items-center gap-2 bg-white/95 backdrop-blur-md text-slate-900 text-[11px] font-semibold px-3.5 py-1.5 rounded-full uppercase tracking-[0.1em]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
              {slide.tag}
            </span>
          </div>

          {/* Slide Copy Stack (key forces smooth entrance on change) */}
          <div key={currentSlide} className="relative z-10 max-w-2xl space-y-4 animate-slide-fade">
            <h3 className="text-2xl sm:text-4xl lg:text-[42px] font-medium text-white leading-[1.18] tracking-[-0.02em]">
              {slide.title}
            </h3>

            <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-xl">
              {slide.description}
            </p>

            <div className="pt-2">
              <button
                onClick={() => onSelectSlideCta(slide.targetSection)}
                className="brand-btn-on-image text-sm px-6 py-3"
              >
                <span>{slide.ctaPrimary}</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Bottom Progress Dots */}
          <div className="absolute bottom-6 right-6 sm:bottom-10 sm:right-12 z-10 flex items-center gap-2">
            {heroSlides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentSlide(idx)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  currentSlide === idx
                    ? 'w-8 bg-emerald-400'
                    : 'w-2 bg-white/40 hover:bg-white/75'
                }`}
                aria-label={`ไปยังสไลด์ ${idx + 1}`}
                aria-current={currentSlide === idx ? 'true' : undefined}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
